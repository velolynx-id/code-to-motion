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
import time
from pathlib import Path
from typing import Any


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

    return {
        "os": os_name,
        "arch": arch,
        "cpuThreads": cpu_threads,
        "ramGb": ram_gb,
        "gpu": nvidia or ({"vendor": "apple", "name": "Apple Silicon GPU", "vramMb": 0} if apple_silicon else None),
        "isLowSpec": is_low_spec,
        "recommendedTarget": rec,
        "cloudRenderPolicy": "opt-in-only-requires-explicit-user-tos-consent",
        "remotionFlags": {
            "hardwareAcceleration": hw_accel,
            "gl": gl_backend,
            "concurrency": concurrency,
            "videoBitrate": "5M",
            "audioBitrate": "192k",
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


def run_local_render(args: argparse.Namespace, profile: dict[str, Any]) -> None:
    proj = Path(args.project_dir).resolve()
    if not proj.exists():
        raise FileNotFoundError(f"Remotion project directory not found: {proj}")

    out_path = Path(args.output)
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
    print(
        f"Running local Remotion render [{profile['recommendedTarget']}] "
        f"(GPU={profile['gpu']['name'] if profile['gpu'] else 'None'}, "
        f"RAM={profile['ramGb']}GB, gl={gl_val}, hwAccel={hw_val}, concurrency={concurrency})..."
    )
    t0 = time.monotonic()
    res = subprocess.run(cmd, cwd=str(proj), check=False)
    elapsed = time.monotonic() - t0
    if res.returncode != 0:
        raise RuntimeError(f"Remotion render failed with exit code {res.returncode}")
    print(f"Success! Local render completed in {elapsed:.1f}s -> {proj / out_path}")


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
                f"(Target={profile['recommendedTarget']}, GPU={gpu_label}, RAM={profile['ramGb']}GB, "
                f"GitHubReady={profile['github']['readyForCloudRender']})"
            )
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
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
