# /// script
# requires-python = ">=3.10"
# dependencies = []
# ///
"""
Dynamic Hardware Detection & Hybrid Render Orchestrator (Local GPU / CPU / GitHub Actions).

Subcommands:
  detect           Probe CPU, RAM, NVIDIA/Apple GPU, and GitHub CLI connection status.
  render           Automatically choose GPU acceleration when available, or recommend /
                   dispatch GitHub Actions cloud rendering on low-spec devices.
  dispatch-github  Validate GitHub auth + remote connection (failing loudly with setup steps
                   if unconnected), trigger render-motion-video.yml, wait, and download MP4.
  cleanup          Reclaim disk space from stale Remotion outputs, caches, scratch dirs,
                   unused public WAVs, OS temp profiles, and opt-in browser cache.
"""

from __future__ import annotations

import argparse
import ctypes
import json
import os
import platform
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path
from typing import Any

REMOTION_TEMP_PREFIXES = (
    "remotion-",
    "react-motion-render-",
    "puppeteer_dev_chrome_profile-",
    "playwright_chromiumdev_profile-",
    "playwright-artifacts-",
    "cinematic_motion_gemini_tts.",
)


def _path_size_bytes(p: Path) -> int:
    try:
        if not p.exists():
            return 0
        if p.is_file() or p.is_symlink():
            return p.stat().st_size
        total = 0
        for root, _, files in os.walk(p):
            for fname in files:
                try:
                    total += (Path(root) / fname).stat().st_size
                except OSError:
                    pass
        return total
    except OSError:
        return 0


def _delete_path(p: Path, dry_run: bool = False) -> int:
    size = _path_size_bytes(p)
    if dry_run or not p.exists():
        return size
    try:
        if p.is_dir() and not p.is_symlink():
            try:
                shutil.rmtree(p, ignore_errors=False)
            except OSError:
                time.sleep(0.25)
                shutil.rmtree(p, ignore_errors=True)
        else:
            p.unlink(missing_ok=True)
    except OSError as exc:
        print(f"WARN: Could not delete {p}: {exc}", file=sys.stderr)
        return 0
    return size


def _list_remotion_temp_entries() -> list[Path]:
    tmp_root = Path(tempfile.gettempdir())
    if not tmp_root.exists():
        return []
    matches: list[Path] = []
    try:
        for entry in tmp_root.iterdir():
            if any(entry.name.startswith(prefix) for prefix in REMOTION_TEMP_PREFIXES):
                matches.append(entry)
    except OSError:
        return []
    return matches


def purge_remotion_temp_dirs(
    dry_run: bool = False, only_names: set[str] | None = None
) -> tuple[int, list[str]]:
    freed = 0
    removed: list[str] = []
    for entry in _list_remotion_temp_entries():
        if only_names is not None and entry.name not in only_names:
            continue
        b = _delete_path(entry, dry_run=dry_run)
        if b > 0 or not entry.exists():
            freed += b
            removed.append(str(entry))
    return freed, removed


def probe_windows_gpus() -> list[dict[str, str]]:
    if platform.system() != "Windows":
        return []
    ps_cmd = (
        "Get-CimInstance Win32_VideoController | "
        "Select-Object Name,AdapterCompatibility | ConvertTo-Json -Compress"
    )
    res = subprocess.run(
        ["powershell", "-NoProfile", "-Command", ps_cmd],
        capture_output=True,
        text=True,
        check=False,
    )
    if res.returncode != 0 or not res.stdout.strip():
        return []
    try:
        parsed = json.loads(res.stdout.strip())
    except json.JSONDecodeError:
        return []
    items = parsed if isinstance(parsed, list) else [parsed]
    gpus: list[dict[str, str]] = []
    for item in items:
        if isinstance(item, dict) and item.get("Name"):
            gpus.append(
                {
                    "name": str(item.get("Name", "")),
                    "vendor": str(item.get("AdapterCompatibility", "")),
                }
            )
    return gpus


def get_windows_gpu_pref(exe_path: Path) -> str | None:
    if os.name != "nt":
        return None
    import winreg

    subkey = r"Software\Microsoft\DirectX\UserGpuPreferences"
    key_name = str(exe_path.resolve())
    try:
        with winreg.OpenKey(winreg.HKEY_CURRENT_USER, subkey, 0, winreg.KEY_READ) as key:
            val, _ = winreg.QueryValueEx(key, key_name)
            return str(val)
    except OSError:
        return None


def ensure_windows_high_perf_gpu(exe_path: Path) -> bool:
    if os.name != "nt" or not exe_path.exists():
        return False
    import winreg

    subkey = r"Software\Microsoft\DirectX\UserGpuPreferences"
    key_name = str(exe_path.resolve())
    desired = "GpuPreference=2;"
    current = get_windows_gpu_pref(exe_path)
    if current == desired:
        return True
    try:
        with winreg.CreateKeyEx(
            winreg.HKEY_CURRENT_USER, subkey, 0, winreg.KEY_SET_VALUE | winreg.KEY_READ
        ) as key:
            winreg.SetValueEx(key, key_name, 0, winreg.REG_SZ, desired)
        return True
    except OSError as exc:
        print(f"WARN: Could not write HKCU UserGpuPreferences for {key_name}: {exc}", file=sys.stderr)
        return False


def find_remotion_browser_exe(project_dir: Path) -> Path | None:
    remotion_dir = project_dir / "node_modules" / ".remotion"
    if not remotion_dir.exists():
        return None
    target_name = "chrome-headless-shell.exe" if os.name == "nt" else "chrome-headless-shell"
    fast_win = (
        remotion_dir / "chrome-headless-shell" / "win64" / "chrome-headless-shell-win64" / "chrome-headless-shell.exe"
    )
    if fast_win.exists():
        return fast_win
    for match in remotion_dir.rglob(target_name):
        if match.is_file():
            return match
    return None


def find_remotion_ffmpeg_exe(project_dir: Path) -> Path | None:
    at_remotion = project_dir / "node_modules" / "@remotion"
    if not at_remotion.exists():
        return None
    exe_name = "ffmpeg.exe" if os.name == "nt" else "ffmpeg"
    for comp_dir in at_remotion.glob("compositor-*"):
        candidate = comp_dir / exe_name
        if candidate.is_file():
            return candidate
    return None


def supports_chromium_flags(project_dir: Path) -> bool:
    return (
        project_dir / "node_modules" / "@remotion" / "renderer" / "dist" / "options" / "chromium-flags.js"
    ).exists()


def _iter_candidate_dirs(root: Path, max_depth: int = 2) -> list[Path]:
    skip = {"node_modules", ".git", ".next", "dist", "build", "out", ".venv", "__pycache__"}
    results: list[Path] = []
    if not root.exists() or not root.is_dir():
        return results
    results.append(root)
    if max_depth < 1:
        return results
    try:
        level1 = [d for d in root.iterdir() if d.is_dir() and d.name not in skip]
    except OSError:
        return results
    for d1 in level1:
        results.append(d1)
        if max_depth >= 2:
            try:
                for d2 in d1.iterdir():
                    if d2.is_dir() and d2.name not in skip:
                        results.append(d2)
            except OSError:
                pass
    return results


def discover_remotion_projects(repo_dir: Path | None) -> list[dict[str, Any]]:
    if repo_dir is None:
        return []
    base = repo_dir.resolve()
    search_roots = [base]
    # When invoked from inside a subdir like video-marketing/, also check parent once
    if base.parent != base and (base / "package.json").exists():
        try:
            pkg = json.loads((base / "package.json").read_text(encoding="utf-8", errors="ignore"))
            deps = {**pkg.get("dependencies", {}), **pkg.get("devDependencies", {})}
            if "remotion" not in deps and "@remotion/cli" not in deps and (base.parent / "package.json").exists():
                search_roots.append(base.parent)
        except OSError:
            pass

    seen: set[Path] = set()
    projects: list[dict[str, Any]] = []
    for root in search_roots:
        for cand in _iter_candidate_dirs(root, max_depth=2):
            resolved = cand.resolve()
            if resolved in seen:
                continue
            seen.add(resolved)
            pkg_file = resolved / "package.json"
            if not pkg_file.is_file():
                continue
            try:
                pkg = json.loads(pkg_file.read_text(encoding="utf-8", errors="ignore"))
            except (OSError, json.JSONDecodeError):
                continue
            deps = {**pkg.get("dependencies", {}), **pkg.get("devDependencies", {})}
            if "remotion" not in deps and "@remotion/cli" not in deps:
                continue

            has_node_modules = (resolved / "node_modules" / "remotion").is_dir()
            installed_ver = str(deps.get("remotion") or deps.get("@remotion/cli") or "")
            installed_pkg = resolved / "node_modules" / "remotion" / "package.json"
            if installed_pkg.is_file():
                try:
                    installed_ver = str(json.loads(installed_pkg.read_text(encoding="utf-8")).get("version", installed_ver))
                except (OSError, json.JSONDecodeError):
                    pass

            browser_exe = find_remotion_browser_exe(resolved)
            projects.append(
                {
                    "projectDir": str(resolved),
                    "remotionVersion": installed_ver,
                    "hasNodeModules": has_node_modules,
                    "browserExecutable": str(browser_exe) if browser_exe else "",
                    "supportsChromiumFlags": supports_chromium_flags(resolved),
                    "windowsGpuPreference": get_windows_gpu_pref(browser_exe) if browser_exe else None,
                }
            )
    projects.sort(key=lambda item: (0 if item["hasNodeModules"] else 1, 0 if item["browserExecutable"] else 1, len(item["projectDir"])))
    return projects


def get_total_ram_gb() -> float:
    sys_name = platform.system()
    if sys_name == "Windows":
        class MEMORYSTATUSEX(ctypes.Structure):
            _fields_ = [
                ("dwLength", ctypes.c_ulong),
                ("dwMemoryLoad", ctypes.c_ulong),
                ("ullTotalPhys", ctypes.c_ulonglong),
                ("ullAvailPhys", ctypes.c_ulonglong),
                ("ullTotalPageFile", ctypes.c_ulonglong),
                ("ullAvailPageFile", ctypes.c_ulonglong),
                ("ullTotalVirtual", ctypes.c_ulonglong),
                ("ullAvailVirtual", ctypes.c_ulonglong),
                ("ullAvailExtendedVirtual", ctypes.c_ulonglong),
            ]

        mem = MEMORYSTATUSEX()
        mem.dwLength = ctypes.sizeof(MEMORYSTATUSEX)
        if ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(mem)):
            return round(mem.ullTotalPhys / (1024**3), 2)
    elif sys_name == "Linux":
        meminfo = Path("/proc/meminfo")
        if meminfo.exists():
            for line in meminfo.read_text(encoding="utf-8", errors="ignore").splitlines():
                if line.startswith("MemTotal:"):
                    kb = int(line.split()[1])
                    return round(kb / (1024**2), 2)
    elif sys_name == "Darwin":
        res = subprocess.run(["sysctl", "-n", "hw.memsize"], capture_output=True, text=True, check=False)
        if res.returncode == 0 and res.stdout.strip().isdigit():
            return round(int(res.stdout.strip()) / (1024**3), 2)
    return 8.0


def probe_nvidia_gpu() -> dict[str, Any] | None:
    nvsmi = shutil.which("nvidia-smi")
    if not nvsmi:
        return None
    res = subprocess.run(
        [nvsmi, "--query-gpu=name,memory.total", "--format=csv,noheader"],
        capture_output=True,
        text=True,
        check=False,
    )
    if res.returncode != 0 or not res.stdout.strip():
        return None
    first = res.stdout.strip().splitlines()[0]
    parts = [p.strip() for p in first.split(",")]
    name = parts[0] if parts else "NVIDIA GPU"
    vram_mb = 0
    if len(parts) > 1:
        digits = "".join(ch for ch in parts[1] if ch.isdigit())
        vram_mb = int(digits) if digits else 0
    return {"vendor": "nvidia", "name": name, "vramMb": vram_mb}


def probe_github_connection(repo_dir: Path | None = None) -> dict[str, Any]:
    gh_bin = shutil.which("gh")
    git_bin = shutil.which("git")
    info: dict[str, Any] = {
        "ghInstalled": bool(gh_bin),
        "ghAuthenticated": False,
        "remoteConfigured": False,
        "remoteUrl": "",
        "readyForCloudRender": False,
    }
    if gh_bin:
        auth = subprocess.run([gh_bin, "auth", "status"], capture_output=True, text=True, check=False)
        info["ghAuthenticated"] = auth.returncode == 0

    if git_bin:
        cwd = str(repo_dir) if repo_dir else os.getcwd()
        rem = subprocess.run([git_bin, "remote", "get-url", "origin"], cwd=cwd, capture_output=True, text=True, check=False)
        if rem.returncode == 0 and rem.stdout.strip():
            info["remoteConfigured"] = True
            info["remoteUrl"] = rem.stdout.strip()

    info["readyForCloudRender"] = bool(info["ghAuthenticated"] and info["remoteConfigured"])
    return info


def detect_profile(repo_dir: Path | None = None) -> dict[str, Any]:
    os_name = platform.system()
    arch = platform.machine().lower()
    cpu_threads = os.cpu_count() or 4
    ram_gb = get_total_ram_gb()
    nvidia = probe_nvidia_gpu()
    win_gpus = probe_windows_gpus() if os_name == "Windows" else []
    is_hybrid_gpu = os_name == "Windows" and bool(nvidia) and len(win_gpus) > 1
    apple_silicon = os_name == "Darwin" and ("arm64" in arch or "aarch64" in arch)

    has_gpu = bool(nvidia or apple_silicon)
    is_low_spec = (not has_gpu) and (ram_gb < 12.0 or cpu_threads < 6)

    if nvidia:
        concurrency = 4 if ram_gb >= 24 else 3 if ram_gb >= 12 else 2
        if nvidia["vramMb"] and nvidia["vramMb"] <= 2500:
            concurrency = min(concurrency, 2)
        hw_accel = "if-possible"
        gl_backend = "angle"
        rec = "local-gpu-nvidia"
    elif apple_silicon:
        concurrency = 4 if ram_gb >= 24 else 3 if ram_gb >= 16 else 2
        hw_accel = "if-possible"
        gl_backend = "angle"
        rec = "local-gpu-apple"
    elif is_low_spec:
        concurrency = max(1, min(2, cpu_threads // 2))
        hw_accel = "disable"
        gl_backend = "swangle"
        rec = "local-cpu-low-spec"
    else:
        concurrency = max(2, min(4, cpu_threads // 2))
        hw_accel = "if-possible"
        gl_backend = "swangle"
        rec = "local-cpu"

    chromium_flags: dict[str, Any] = {}
    if os_name == "Windows" and nvidia:
        chromium_flags["force_high_performance_gpu"] = True

    existing_projects = discover_remotion_projects(repo_dir)
    recommended_project = existing_projects[0]["projectDir"] if existing_projects else ""

    return {
        "os": os_name,
        "arch": arch,
        "cpuThreads": cpu_threads,
        "ramGb": ram_gb,
        "gpu": nvidia or ({"vendor": "apple", "name": "Apple Silicon GPU", "vramMb": 0} if apple_silicon else None),
        "windowsAdapters": win_gpus,
        "isHybridGpu": is_hybrid_gpu,
        "isLowSpec": is_low_spec,
        "recommendedTarget": rec,
        "existingRemotionProjects": existing_projects,
        "recommendedProjectDir": recommended_project,
        "cloudRenderPolicy": "opt-in-only-requires-explicit-user-tos-consent",
        "remotionFlags": {
            "hardwareAcceleration": hw_accel,
            "gl": gl_backend,
            "concurrency": concurrency,
            "videoBitrate": "5M",
            "audioBitrate": "192k",
            "chromiumFlags": chromium_flags,
        },
        "github": probe_github_connection(repo_dir),
    }


def require_github_ready(repo_dir: Path) -> str:
    gh_bin = shutil.which("gh")
    if not gh_bin:
        raise RuntimeError(
            "GitHub CLI (gh) is not installed. Ask the user to install GitHub CLI and connect their account ('gh auth login')."
        )
    status = subprocess.run([gh_bin, "auth", "status"], capture_output=True, text=True, check=False)
    if status.returncode != 0:
        raise RuntimeError(
            "GitHub account is NOT connected. Ask the user to run 'gh auth login' (with 'repo' and 'workflow' scopes) before rendering via GitHub Actions."
        )
    rem = subprocess.run(["git", "remote", "get-url", "origin"], cwd=str(repo_dir), capture_output=True, text=True, check=False)
    if rem.returncode != 0 or not rem.stdout.strip():
        raise RuntimeError(
            "This project has no git 'origin' remote linked to GitHub. Ask the user to push/connect the repository to GitHub first."
        )
    return gh_bin


def _resolve_browser_exe_for_project(
    proj: Path, profile: dict[str, Any], explicit_browser: str = ""
) -> Path | None:
    if explicit_browser.strip():
        cand = Path(explicit_browser.strip()).resolve()
        return cand if cand.exists() else None
    local_exe = find_remotion_browser_exe(proj)
    if local_exe:
        return local_exe
    for item in profile.get("existingRemotionProjects", []):
        b = item.get("browserExecutable", "")
        if b and Path(b).exists():
            return Path(b).resolve()
    return None


def cmd_set_gpu_pref(args: argparse.Namespace) -> None:
    if os.name != "nt":
        print("UserGpuPreferences is Windows-only; no registry changes required on this OS.")
        return
    proj = Path(args.project_dir).resolve()
    if not proj.exists():
        raise FileNotFoundError(f"Remotion project directory not found: {proj}")
    profile = detect_profile(proj)
    browser_exe = _resolve_browser_exe_for_project(proj, profile, getattr(args, "browser_executable", ""))
    updated: list[str] = []
    if browser_exe and ensure_windows_high_perf_gpu(browser_exe):
        updated.append(f"{browser_exe} -> GpuPreference=2;")
    ffmpeg_exe = find_remotion_ffmpeg_exe(proj)
    if ffmpeg_exe and ensure_windows_high_perf_gpu(ffmpeg_exe):
        updated.append(f"{ffmpeg_exe} -> GpuPreference=2;")
    if not updated:
        print(f"No chrome-headless-shell.exe or Remotion ffmpeg.exe found under: {proj}")
        return
    print("Success! Registered High-Performance NVIDIA GPU preference in HKCU UserGpuPreferences:")
    for line in updated:
        print(f"  - {line}")


def cmd_check_gpu(args: argparse.Namespace) -> None:
    proj = Path(args.project_dir).resolve()
    if not proj.exists():
        raise FileNotFoundError(f"Remotion project directory not found: {proj}")
    get_browser_js = proj / "node_modules" / "@remotion" / "renderer" / "dist" / "get-browser-instance.js"
    if not get_browser_js.exists():
        raise RuntimeError(f"Remotion renderer modules not found in: {proj}")

    profile = detect_profile(proj)
    gl_val = args.gl or profile["remotionFlags"]["gl"] or "angle"
    browser_exe = _resolve_browser_exe_for_project(proj, profile, getattr(args, "browser_executable", ""))
    flags: dict[str, Any] = {}
    is_win_nvidia = os.name == "nt" and profile.get("gpu") and profile["gpu"].get("vendor") == "nvidia"
    if is_win_nvidia and gl_val != "swangle" and supports_chromium_flags(proj):
        flags["force_high_performance_gpu"] = True

    node_script = """
const { getPageAndCleanupFn } = require("./node_modules/@remotion/renderer/dist/get-browser-instance");
const { puppeteerEvaluateWithCatch } = require("./node_modules/@remotion/renderer/dist/puppeteer-evaluate");
const { defaultBrowserDownloadProgress } = require("./node_modules/@remotion/renderer/dist/browser/browser-download-progress-bar");
const gl = process.env.C2M_GL || "angle";
const flags = JSON.parse(process.env.C2M_FLAGS || "{}");
const exe = process.env.C2M_EXE || null;
(async () => {
  let cleanup;
  try {
    const chromiumOptions = Object.keys(flags).length ? { gl, flags } : { gl };
    const res = await getPageAndCleanupFn({
      passedInInstance: undefined,
      browserExecutable: exe,
      chromiumOptions,
      forceDeviceScaleFactor: undefined,
      indent: false,
      logLevel: "error",
      onBrowserDownload: defaultBrowserDownloadProgress({ indent: false, logLevel: "error", api: "check-gpu" }),
      chromeMode: "headless-shell",
      pageIndex: 0,
      onBrowserLog: null,
      onLog: null,
    });
    cleanup = res.cleanupPage;
    await res.page.goto({ url: "about:blank", timeout: 10000 });
    const ev = await puppeteerEvaluateWithCatch({
      pageFunction: () => {
        const readCtx = (opts) => {
          const c = document.createElement("canvas");
          const ctx = c.getContext("webgl2", opts) || c.getContext("webgl", opts);
          if (!ctx) return "NO_WEBGL";
          const ext = ctx.getExtension("WEBGL_debug_renderer_info");
          return ext ? (ctx.getParameter(ext.UNMASKED_VENDOR_WEBGL) + " | " + ctx.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : ctx.getParameter(ctx.RENDERER);
        };
        return { defaultContext: readCtx(undefined), highPerformanceContext: readCtx({ powerPreference: "high-performance" }) };
      },
      frame: null,
      args: [],
      page: res.page,
      timeoutInMilliseconds: 10000,
    });
    console.log(JSON.stringify(ev.value));
  } finally {
    if (cleanup) await cleanup();
  }
})().catch((e) => { console.error(e && e.message ? e.message : String(e)); process.exit(1); });
"""
    env = os.environ.copy()
    env["C2M_GL"] = gl_val
    env["C2M_FLAGS"] = json.dumps(flags, separators=(",", ":"))
    env["C2M_EXE"] = str(browser_exe) if browser_exe else ""

    node_bin = shutil.which("node")
    if not node_bin:
        raise RuntimeError("Could not find 'node' on PATH.")
    res = subprocess.run([node_bin, "-e", node_script], cwd=str(proj), env=env, capture_output=True, text=True, check=False)
    if res.returncode != 0:
        raise RuntimeError(f"check-gpu probe failed (exit {res.returncode}): {res.stderr or res.stdout}")
    last_line = [ln.strip() for ln in res.stdout.splitlines() if ln.strip()][-1]
    parsed = json.loads(last_line)
    win_pref = get_windows_gpu_pref(browser_exe) if browser_exe else None
    print(f"browserExecutable={browser_exe or 'auto'}")
    print(f"windowsGpuPreference={win_pref or 'unset'}")
    print(f"chromiumFlags={env['C2M_FLAGS']}")
    print(f"defaultContext={parsed.get('defaultContext')}")
    print(f"highPerformanceContext={parsed.get('highPerformanceContext')}")


def run_local_render(args: argparse.Namespace, profile: dict[str, Any]) -> None:
    proj = Path(args.project_dir).resolve()
    if not proj.exists():
        raise FileNotFoundError(f"Remotion project directory not found: {proj}")

    out_path = Path(args.output).resolve()
    out_path.parent.mkdir(parents=True, exist_ok=True)
    flags = profile["remotionFlags"]
    concurrency = int(args.concurrency or flags["concurrency"])
    gl_val = args.gl or flags["gl"]
    hw_val = args.hardware_acceleration or flags["hardwareAcceleration"]

    if args.mode == "cpu":
        gl_val = "swangle"
        hw_val = "disable"

    npx_bin = shutil.which("npx.cmd" if os.name == "nt" else "npx")
    if not npx_bin:
        raise RuntimeError("Could not find npx on PATH. Install Node.js 20+ first.")

    explicit_browser = getattr(args, "browser_executable", "")
    browser_exe = _resolve_browser_exe_for_project(proj, profile, explicit_browser)
    chromium_flags: dict[str, Any] = {}
    is_win_nvidia = os.name == "nt" and profile.get("gpu") and profile["gpu"].get("vendor") == "nvidia"

    if is_win_nvidia and args.mode != "cpu" and gl_val != "swangle":
        if gl_val == "vulkan":
            print(
                "NOTE: Switching --gl=vulkan -> --gl=angle for Windows hybrid NVIDIA reliability.",
                file=sys.stderr,
            )
            gl_val = "angle"
        if not getattr(args, "no_windows_gpu_pref", False) and browser_exe:
            ensure_windows_high_perf_gpu(browser_exe)
            ffmpeg_exe = find_remotion_ffmpeg_exe(proj)
            if ffmpeg_exe:
                ensure_windows_high_perf_gpu(ffmpeg_exe)
        if supports_chromium_flags(proj):
            chromium_flags["force_high_performance_gpu"] = True

    cmd = [
        npx_bin,
        "remotion",
        "render",
        args.entry or "src/index.ts",
        args.composition,
        str(out_path),
        f"--hardware-acceleration={hw_val}",
        f"--gl={gl_val}",
        f"--concurrency={concurrency}",
        f"--video-bitrate={flags['videoBitrate']}",
        f"--audio-bitrate={flags['audioBitrate']}",
    ]
    if browser_exe and not (proj / "node_modules" / ".remotion").exists():
        cmd.append(f"--browser-executable={browser_exe}")
    if explicit_browser.strip() and browser_exe:
        cmd.append(f"--browser-executable={browser_exe}")
    if chromium_flags:
        cmd.append(f"--chromium-flags={json.dumps(chromium_flags, separators=(',', ':'))}")

    print(
        f"Running local Remotion render [{profile['recommendedTarget']}] "
        f"(GPU={profile['gpu']['name'] if profile['gpu'] else 'None'}, "
        f"RAM={profile['ramGb']}GB, gl={gl_val}, hwAccel={hw_val}, concurrency={concurrency}, "
        f"chromiumFlags={chromium_flags or '{}'})..."
    )
    pre_existing_temp = {p.name for p in _list_remotion_temp_entries()}
    t0 = time.monotonic()
    try:
        res = subprocess.run(cmd, cwd=str(proj), check=False)
        elapsed = time.monotonic() - t0
        if res.returncode != 0:
            raise RuntimeError(f"Remotion render failed with exit code {res.returncode}")
        resolved_out = out_path if out_path.is_absolute() else (proj / out_path)
        print(f"Success! Local render completed in {elapsed:.1f}s -> {resolved_out}")
    finally:
        if not getattr(args, "no_auto_cleanup", False):
            new_temp_names = {
                p.name for p in _list_remotion_temp_entries() if p.name not in pre_existing_temp
            }
            freed = 0
            freed += purge_remotion_temp_dirs(only_names=new_temp_names)[0] if new_temp_names else 0
            for cache_sub in ("build", ".remotion"):
                freed += _delete_path(proj / cache_sub)
            if freed > 0:
                print(f"Auto-cleanup reclaimed {freed / (1024 ** 2):.2f} MB of Remotion temp/build cache.")


def _parse_csv_items(raw: str) -> list[str]:
    return [item.strip() for item in (raw or "").split(",") if item.strip()]


def cmd_cleanup(args: argparse.Namespace) -> None:
    proj = Path(args.project_dir).resolve()
    if not proj.exists():
        raise FileNotFoundError(f"Remotion project directory not found: {proj}")

    dry_run = bool(args.dry_run)
    freed_by_cat: dict[str, int] = {
        "outputs_and_reports": 0,
        "build_and_bundler_cache": 0,
        "public_wavs": 0,
        "scratch": 0,
        "os_temp": 0,
        "extra_paths": 0,
        "browser_cache": 0,
    }
    deleted_count = 0

    def remove_entry(p: Path, category: str) -> None:
        nonlocal deleted_count
        if not p.exists():
            return
        b = _delete_path(p, dry_run=dry_run)
        if b > 0 or not dry_run:
            freed_by_cat[category] += b
            deleted_count += 1

    # 1. Project build/bundler caches and stray script WAVs
    for cache_dir_name in ("build", ".remotion"):
        remove_entry(proj / cache_dir_name, "build_and_bundler_cache")
    scripts_dir = proj / "scripts"
    if scripts_dir.exists():
        for wav in scripts_dir.rglob("*.wav"):
            remove_entry(wav, "scratch")
        for sub in sorted([d for d in scripts_dir.rglob("*") if d.is_dir()], key=lambda d: len(d.parts), reverse=True):
            if not dry_run and not any(sub.iterdir()):
                sub.rmdir()

    # 2. Stale artifacts under out/
    out_dir = proj / "out"
    if out_dir.exists():
        for stale_dir in ("archive", "ci-artifacts", "proof_frames"):
            remove_entry(out_dir / stale_dir, "outputs_and_reports")
        for probe_json in out_dir.glob("*.json"):
            remove_entry(probe_json, "outputs_and_reports")

        keep_set = {item.replace("\\", "/").lstrip("./") for item in _parse_csv_items(args.keep_outputs)}
        keep_names = {Path(k).name for k in keep_set}
        if keep_set:
            media_exts = {".mp4", ".webm", ".mov", ".png", ".jpg", ".jpeg"}
            for f in list(out_dir.rglob("*")):
                if not f.is_file():
                    continue
                rel = f.relative_to(out_dir).as_posix()
                if f.suffix.lower() in media_exts and rel not in keep_set and f.name not in keep_names:
                    remove_entry(f, "outputs_and_reports")

    # 3. Unused public/*.wav master tracks
    if args.purge_unused_public_wavs:
        pub_dir = proj / "public"
        keep_wavs = set(_parse_csv_items(args.keep_public_wavs))
        if pub_dir.exists():
            for wav in pub_dir.rglob("*.wav"):
                rel = wav.relative_to(pub_dir).as_posix()
                if wav.name not in keep_wavs and rel not in keep_wavs:
                    remove_entry(wav, "public_wavs")

    # 4. Scratch directory (auditions, raw TTS clips, proof frame folders)
    if args.scratch_dir:
        s_dir = Path(args.scratch_dir).resolve()
        keep_scratch = set(_parse_csv_items(args.keep_scratch))
        if s_dir.exists():
            for child in list(s_dir.iterdir()):
                if child.name not in keep_scratch:
                    remove_entry(child, "scratch")

    # 5. Extra explicit paths or dir/glob targets
    for raw_target in _parse_csv_items(args.extra_paths):
        if any(ch in raw_target for ch in "*?[]"):
            tp = Path(raw_target)
            parent = tp.parent
            if parent.exists():
                for matched in parent.glob(tp.name):
                    remove_entry(matched, "extra_paths")
        else:
            remove_entry(Path(raw_target), "extra_paths")

    # 6. OS temp leftovers from Remotion / Chromium / Playwright
    if not args.no_purge_temp:
        t_bytes, t_removed = purge_remotion_temp_dirs(dry_run=dry_run)
        freed_by_cat["os_temp"] += t_bytes
        deleted_count += len(t_removed)

    # 7. Opt-in browser cache reclamation (~303 MB chrome-headless-shell)
    if args.purge_browser_cache:
        remove_entry(proj / "node_modules" / ".remotion" / "chrome-headless-shell", "browser_cache")
        rem_dir = proj / "node_modules" / ".remotion"
        if rem_dir.exists() and not dry_run and not any(rem_dir.iterdir()):
            rem_dir.rmdir()

    total_freed = sum(freed_by_cat.values())
    prefix = "[DRY-RUN] Would free" if dry_run else "Freed"
    print(f"{prefix} {total_freed / (1024 ** 2):.2f} MB across {deleted_count} items:")
    for cat, val in freed_by_cat.items():
        if val > 0:
            print(f"  - {cat}: {val / (1024 ** 2):.2f} MB")


def run_github_render(args: argparse.Namespace) -> None:
    if not getattr(args, "confirm_github_tos", False):
        raise RuntimeError(
            "GitHub Actions cloud render is strictly OPT-IN and disabled by default to prevent ToS abuse. "
            "WARNING: GitHub Acceptable Use Policies prohibit placing disproportionate compute burdens or running "
            "dedicated video rendering farms on shared runners, which can trigger job cancellation, revoked Actions minutes, "
            "or account suspension. Prefer local rendering or a self-hosted runner. Pass --confirm-github-tos ONLY after "
            "the user has reviewed and accepted these terms."
        )
    repo_root = Path(args.repo_root or args.project_dir).resolve()
    gh_bin = require_github_ready(repo_root)

    workflow_file = args.workflow or "render-motion-video.yml"
    cmd = [
        gh_bin,
        "workflow",
        "run",
        workflow_file,
        "-f",
        f"composition={args.composition}",
        "-f",
        f"output_name={Path(args.output).name}",
        "-f",
        f"project_dir={args.workflow_project_dir or 'video-marketing'}",
        "-f",
        "confirm_aup_compliance=true",
    ]
    if args.branch:
        cmd.extend(["--ref", args.branch])

    print(f"Dispatching GitHub Actions cloud render ({workflow_file})...")
    t0 = time.monotonic()
    trig = subprocess.run(cmd, cwd=str(repo_root), capture_output=True, text=True, check=False)
    if trig.returncode != 0:
        raise RuntimeError(f"gh workflow run failed: {trig.stderr or trig.stdout}")

    time.sleep(3.5)
    list_res = subprocess.run(
        [
            gh_bin,
            "run",
            "list",
            "--workflow",
            workflow_file,
            "--limit",
            "1",
            "--json",
            "databaseId,status,url",
        ],
        cwd=str(repo_root),
        capture_output=True,
        text=True,
        check=False,
    )
    if list_res.returncode != 0 or not list_res.stdout.strip():
        raise RuntimeError(f"Could not locate dispatched GitHub Actions run: {list_res.stderr}")
    runs = json.loads(list_res.stdout)
    if not runs:
        raise RuntimeError("No GitHub Actions workflow run found after dispatch.")
    run_id = str(runs[0]["databaseId"])
    print(f"Tracking GitHub Actions run {run_id}: {runs[0].get('url', '')}")

    watch = subprocess.run([gh_bin, "run", "watch", run_id, "--exit-status"], cwd=str(repo_root), check=False)
    elapsed = time.monotonic() - t0
    if watch.returncode != 0:
        raise RuntimeError(f"GitHub Actions run {run_id} failed after {elapsed:.1f}s.")

    dest_dir = Path(args.download_dir or (repo_root / args.project_dir / "out" / "ci-artifacts")).resolve()
    dest_dir.mkdir(parents=True, exist_ok=True)
    dl = subprocess.run(
        [gh_bin, "run", "download", run_id, "--dir", str(dest_dir)],
        cwd=str(repo_root),
        capture_output=True,
        text=True,
        check=False,
    )
    if dl.returncode != 0:
        raise RuntimeError(f"Failed downloading artifact from run {run_id}: {dl.stderr}")
    print(f"Success! GitHub Actions cloud render finished in {elapsed:.1f}s. Artifact saved in: {dest_dir}")


def build_parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(description="Dynamic GPU / CPU / GitHub Actions Remotion Render Director.")
    sub = p.add_subparsers(dest="subcommand", required=True)

    p_det = sub.add_parser("detect", help="Detect CPU, RAM, GPU hardware, and GitHub connection status.")
    p_det.add_argument("--repo-dir", default=".", help="Optional git repository directory to check origin remote.")
    p_det.add_argument("--output-json", required=True, help="Write detected hardware & recommendation JSON to file.")

    p_ren = sub.add_parser("render", help="Render Remotion video using optimal GPU/CPU flags or GitHub Actions.")
    p_ren.add_argument("--project-dir", required=True, help="Path to Remotion package directory.")
    p_ren.add_argument("--composition", required=True, help="Remotion composition ID.")
    p_ren.add_argument("--output", required=True, help="Output MP4 path relative to project-dir.")
    p_ren.add_argument("--entry", default="src/index.ts", help="Remotion entry file (default src/index.ts).")
    p_ren.add_argument(
        "--mode",
        choices=["auto", "gpu", "cpu", "github"],
        default="auto",
        help="Execution target: auto detects GPU vs low-spec CI fallback.",
    )
    p_ren.add_argument("--concurrency", type=int, default=0, help="Override concurrency.")
    p_ren.add_argument("--gl", default="", help="Override OpenGL renderer (angle, swangle, vulkan).")
    p_ren.add_argument("--hardware-acceleration", default="", help="Override if-possible|disable|required.")
    p_ren.add_argument("--repo-root", default="", help="Git repo root when --mode github dispatches workflow.")
    p_ren.add_argument("--workflow", default="render-motion-video.yml", help="Workflow filename under .github/workflows/.")
    p_ren.add_argument("--workflow-project-dir", default="video-marketing", help="Project subdir input for CI workflow.")
    p_ren.add_argument("--branch", default="", help="Optional git ref for workflow dispatch.")
    p_ren.add_argument("--download-dir", default="", help="Download directory for CI render artifacts.")
    p_ren.add_argument(
        "--confirm-github-tos",
        action="store_true",
        help="Required explicit opt-in consent acknowledging GitHub Actions AUP before dispatching --mode github.",
    )
    p_ren.add_argument(
        "--browser-executable",
        default="",
        help="Optional explicit Chromium/chrome-headless-shell executable path to reuse.",
    )
    p_ren.add_argument(
        "--no-windows-gpu-pref",
        action="store_true",
        help="Skip setting Windows HKCU UserGpuPreferences GpuPreference=2 for NVIDIA dGPU.",
    )
    p_ren.add_argument(
        "--no-auto-cleanup",
        action="store_true",
        help="Skip automatic post-render cleanup of new Remotion OS temp dirs and build/.remotion cache.",
    )

    p_gh = sub.add_parser("dispatch-github", help="Opt-in GitHub Actions cloud render (requires --confirm-github-tos).")
    p_gh.add_argument("--repo-root", required=True, help="Git repository root connected to GitHub.")
    p_gh.add_argument("--project-dir", default="video-marketing", help="Remotion subfolder passed to workflow input.")
    p_gh.add_argument("--workflow-project-dir", default="", help="Alias for workflow project_dir input.")
    p_gh.add_argument("--composition", required=True, help="Remotion composition ID.")
    p_gh.add_argument("--output", required=True, help="Output filename (e.g. promo-9x16.mp4).")
    p_gh.add_argument("--workflow", default="render-motion-video.yml", help="Workflow filename under .github/workflows/.")
    p_gh.add_argument("--branch", default="", help="Optional git ref for workflow dispatch.")
    p_gh.add_argument("--download-dir", required=True, help="Local directory where artifact MP4 is saved.")
    p_gh.add_argument(
        "--confirm-github-tos",
        action="store_true",
        help="Required explicit opt-in consent acknowledging GitHub Actions AUP.",
    )

    p_cln = sub.add_parser(
        "cleanup",
        help="Reclaim disk space from Remotion caches, stale outputs, unused public WAVs, scratch dirs, and temp profiles.",
    )
    p_cln.add_argument("--project-dir", required=True, help="Path to Remotion package directory.")
    p_cln.add_argument(
        "--keep-outputs",
        default="",
        help="Comma-separated filenames or relative paths inside out/ to preserve; all other media under out/ are deleted.",
    )
    p_cln.add_argument(
        "--scratch-dir",
        default="",
        help="Optional scratch directory whose temporary TTS caches and extracted proof frames should be cleaned.",
    )
    p_cln.add_argument(
        "--keep-scratch",
        default="",
        help="Comma-separated child names inside --scratch-dir to preserve.",
    )
    p_cln.add_argument(
        "--extra-paths",
        default="",
        help="Comma-separated extra file, directory, or glob paths to delete.",
    )
    p_cln.add_argument(
        "--purge-unused-public-wavs",
        action="store_true",
        help="Delete .wav files inside <project-dir>/public not listed in --keep-public-wavs.",
    )
    p_cln.add_argument(
        "--keep-public-wavs",
        default="",
        help="Comma-separated .wav filenames or relative paths under <project-dir>/public to keep.",
    )
    p_cln.add_argument(
        "--no-purge-temp",
        action="store_true",
        help="Skip pruning Remotion/Chromium/Playwright leftover directories in OS temp.",
    )
    p_cln.add_argument(
        "--purge-browser-cache",
        action="store_true",
        help="Opt-in deletion of node_modules/.remotion/chrome-headless-shell (~303 MB).",
    )
    p_cln.add_argument("--dry-run", action="store_true", help="Report reclaimable bytes without deleting anything.")

    p_sgp = sub.add_parser(
        "set-gpu-pref",
        help="Register High-Performance NVIDIA GPU (GpuPreference=2;) in Windows HKCU UserGpuPreferences for headless shell & ffmpeg.",
    )
    p_sgp.add_argument("--project-dir", required=True, help="Path to Remotion package directory.")
    p_sgp.add_argument("--browser-executable", default="", help="Optional explicit browser executable path.")

    p_cgp = sub.add_parser(
        "check-gpu",
        help="Empirically probe live WebGL UNMASKED_RENDERER inside Remotion headless Chromium.",
    )
    p_cgp.add_argument("--project-dir", required=True, help="Path to Remotion package directory.")
    p_cgp.add_argument("--gl", default="", help="Override OpenGL renderer (default from detect_profile, e.g. angle).")
    p_cgp.add_argument("--browser-executable", default="", help="Optional explicit browser executable path.")

    return p


def main() -> None:
    args = build_parser().parse_args()
    try:
        if args.subcommand == "detect":
            profile = detect_profile(Path(args.repo_dir).resolve())
            out = Path(args.output_json).resolve()
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_text(json.dumps(profile, indent=2), encoding="utf-8")
            gpu_label = profile["gpu"]["name"] if profile["gpu"] else "None"
            print(
                f"Success! Hardware profile written to: {out} "
                f"(Target={profile['recommendedTarget']}, GPU={gpu_label}, HybridGPU={profile['isHybridGpu']}, "
                f"RAM={profile['ramGb']}GB, GitHubReady={profile['github']['readyForCloudRender']})"
            )
            if profile.get("recommendedProjectDir"):
                print(f"Reuse existing Remotion project (DO NOT reinstall): {profile['recommendedProjectDir']}")
        elif args.subcommand == "render":
            proj = Path(args.project_dir).resolve()
            profile = detect_profile(Path(args.repo_root).resolve() if args.repo_root else proj)
            if args.mode == "github":
                run_github_render(args)
                return
            if args.mode == "auto" and profile["isLowSpec"]:
                print(
                    "NOTE: Low-spec CPU-only device detected. Running safely via local SwANGLE low-concurrency mode. "
                    "Cloud rendering (preferring self-hosted runners; manual GitHub Actions workflow is strictly opt-in due to AUP compute rules) "
                    "is never auto-triggered without explicit user consent.",
                    file=sys.stderr,
                )
            run_local_render(args, profile)
        elif args.subcommand == "dispatch-github":
            if not args.workflow_project_dir:
                args.workflow_project_dir = args.project_dir
            run_github_render(args)
        elif args.subcommand == "cleanup":
            cmd_cleanup(args)
        elif args.subcommand == "set-gpu-pref":
            cmd_set_gpu_pref(args)
        elif args.subcommand == "check-gpu":
            cmd_check_gpu(args)
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
