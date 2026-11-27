# /// script
# requires-python = ">=3.10"
# dependencies = []
# ///
"""
Token-Efficient Session Brain, Preflight UI/UX Bug Audit, Skill Reuse Discovery & Template Sync CLI.

Subcommands:
  init             Extract & cache compact .code-to-motion/brain.json (~3-6 KB) + run UI/UX bug preflight audit.
  summary          Print a <=45-line token-lean overview from an existing brain.json.
  audit-ui         Run static UI/UX preflight diagnostics standalone over src/**/*.{tsx,jsx,css}.
  discover-skills  List already-installed local & global companion skills to reuse without re-downloading.
  copy-templates   Copy skills/code-to-motion/templates/*.tsx into target Remotion project via filesystem I/O.
"""

from __future__ import annotations

import argparse
from collections import Counter
from datetime import datetime, timezone
import hashlib
import importlib.util
import json
import os
from pathlib import Path
import re
import shutil
import sys
from typing import Any

SKILL_ROOT = Path(__file__).resolve().parent.parent
TEMPLATES_DIR = SKILL_ROOT / "templates"
DEFAULT_BRAIN_REL = Path(".code-to-motion") / "brain.json"
DEFAULT_AUDIT_REL = Path(".code-to-motion") / "ui-ux-preflight-audit.md"

SKIP_DIRS = {
    "node_modules",
    ".git",
    ".next",
    "dist",
    "build",
    "out",
    ".venv",
    "__pycache__",
    ".turbo",
    ".cache",
    "coverage",
    ".code-to-motion",
}

BUNDLED_COMPANION_PREFIXES = (
    "antislop",
    "copywriting",
    "marketing-ideas",
    "marketing-psychology",
    "product-marketing",
    "remotion-",
    "uv",
    "verification-before-completion",
    "writing-plans",
)

RELATED_EXTRA_SKILLS = {
    "ui-ux-pro-max",
    "ui-styling",
    "design-taste-frontend",
    "taste-skill",
    "minimalist-skill",
    "soft-skill",
    "launch",
    "brand",
    "brandkit",
    "cro",
    "seo-audit",
    "ai-seo",
    "code-to-motion",
}

KEY_STACK_PACKAGES = (
    "next",
    "react",
    "react-dom",
    "tailwindcss",
    "remotion",
    "@remotion/cli",
    "@remotion/transitions",
    "@remotion/three",
    "@remotion/google-fonts",
    "@remotion/media",
    "@react-three/fiber",
    "three",
    "framer-motion",
    "motion",
    "lucide-react",
    "typescript",
    "zod",
    "recharts",
    "clsx",
    "tailwind-merge",
)

AUDIT_RULES: list[dict[str, str]] = [
    {
        "ruleId": "modal-top-clipping",
        "severity": "high",
        "hint": "Replace items-center/my-auto on fixed inset-0 overlays with items-start + top breathing room (my-4 sm:my-8).",
    },
    {
        "ruleId": "hardcoded-dark-backdrop",
        "severity": "medium",
        "hint": "Use theme-adaptive backdrop (bg-white/70 dark:bg-black/80 backdrop-blur-md) instead of unprefixed bg-black/70+.",
    },
    {
        "ruleId": "raw-native-date-time",
        "severity": "high",
        "hint": "Replace native <input type='date'|'time'> with an accessible tactile popover date/time control.",
    },
    {
        "ruleId": "raw-native-select",
        "severity": "medium",
        "hint": "Style native <select> with custom chevron + theme-adaptive popup surfaces instead of raw OS dropdown defaults.",
    },
    {
        "ruleId": "img-missing-alt",
        "severity": "medium",
        "hint": "Add descriptive alt='' (or alt=\"...\" content) on every <img> element for accessibility.",
    },
    {
        "ruleId": "icon-button-missing-aria",
        "severity": "medium",
        "hint": "Add aria-label or title on icon-only <button> elements so screen readers and UI audits identify the action.",
    },
    {
        "ruleId": "dead-anchor-href",
        "severity": "low",
        "hint": "Replace href='#' or empty href='' with a real route Link or semantic <button type='button'>.",
    },
    {
        "ruleId": "horizontal-overflow-risk",
        "severity": "medium",
        "hint": "Replace w-screen on inner containers with w-full / max-w-full to prevent horizontal scrollbar bleed.",
    },
]


def _load_render_director_discover() -> Any:
    rd_path = Path(__file__).resolve().parent / "render_director.py"
    if not rd_path.is_file():
        return None
    try:
        spec = importlib.util.spec_from_file_location("ctm_render_director", str(rd_path))
        if spec and spec.loader:
            mod = importlib.util.module_from_spec(spec)
            spec.loader.exec_module(mod)
            return getattr(mod, "discover_remotion_projects", None)
    except Exception:
        return None
    return None


def _is_test_or_generated_path(rel_posix: str) -> bool:
    low = rel_posix.lower()
    if any(part in SKIP_DIRS for part in rel_posix.split("/")[:-1]):
        return True
    markers = (
        ".test.",
        ".spec.",
        "__tests__",
        "__mocks__",
        "/mocks/",
        "/fixtures/",
        ".stories.",
    )
    return any(m in low for m in markers)


def _find_css_token_files(repo_dir: Path) -> list[Path]:
    candidates = [
        repo_dir / "src" / "app" / "globals.css",
        repo_dir / "src" / "styles" / "globals.css",
        repo_dir / "app" / "globals.css",
        repo_dir / "src" / "index.css",
        repo_dir / "src" / "app.css",
        repo_dir / "styles" / "globals.css",
        repo_dir / "tailwind.config.ts",
        repo_dir / "tailwind.config.js",
        repo_dir / "tailwind.config.mjs",
    ]
    found: list[Path] = []
    seen: set[Path] = set()
    for c in candidates:
        if c.is_file():
            rc = c.resolve()
            if rc not in seen:
                seen.add(rc)
                found.append(rc)
    return found


def _collect_route_files(repo_dir: Path) -> tuple[list[str], list[str]]:
    routes: list[str] = []
    comp_dirs: set[str] = set()
    search_bases = [
        repo_dir / "src" / "app",
        repo_dir / "app",
        repo_dir / "src" / "pages",
        repo_dir / "pages",
    ]
    for base in search_bases:
        if not base.is_dir():
            continue
        for root, dirs, files in os.walk(base):
            dirs[:] = sorted(d for d in dirs if d not in SKIP_DIRS)
            for fname in files:
                if fname in ("page.tsx", "page.jsx", "page.ts", "page.js", "layout.tsx", "index.tsx"):
                    rel = Path(root, fname).relative_to(repo_dir).as_posix()
                    routes.append(rel)
    comp_root_candidates = [repo_dir / "src" / "components", repo_dir / "components"]
    for cbase in comp_root_candidates:
        if not cbase.is_dir():
            continue
        for entry in sorted(cbase.iterdir()):
            if entry.name in SKIP_DIRS:
                continue
            comp_dirs.add(entry.relative_to(repo_dir).as_posix())
    routes_limited = sorted(routes)[:20]
    comps_limited = sorted(comp_dirs)[:18]
    return routes_limited, comps_limited


def _count_src_files(repo_dir: Path) -> int:
    count = 0
    for sub in ("src", "app", "pages", "components"):
        base = repo_dir / sub
        if not base.is_dir():
            continue
        for root, dirs, files in os.walk(base):
            dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
            for fname in files:
                if fname.endswith((".tsx", ".jsx", ".css")):
                    count += 1
    return count


def compute_repo_fingerprint(repo_dir: Path) -> str:
    h = hashlib.sha256()
    pkg_candidates = [repo_dir / "package.json"]
    try:
        for child in sorted(repo_dir.iterdir()):
            if child.is_dir() and child.name not in SKIP_DIRS and (child / "package.json").is_file():
                pkg_candidates.append(child / "package.json")
    except OSError:
        pass
    for pf in pkg_candidates:
        if pf.is_file():
            st = pf.stat()
            h.update(f"{pf.relative_to(repo_dir).as_posix()}:{st.st_mtime_ns}:{st.st_size};".encode("utf-8"))
    for cf in _find_css_token_files(repo_dir):
        st = cf.stat()
        h.update(f"{cf.relative_to(repo_dir).as_posix()}:{st.st_mtime_ns}:{st.st_size};".encode("utf-8"))
    routes, _ = _collect_route_files(repo_dir)
    h.update(f"routes={len(routes)};srcCount={_count_src_files(repo_dir)}".encode("utf-8"))
    return h.hexdigest()[:20]


def extract_stack(repo_dir: Path) -> dict[str, Any]:
    pkg_path = repo_dir / "package.json"
    if not pkg_path.is_file():
        return {"name": repo_dir.name, "dependencies": {}}
    try:
        pkg = json.loads(pkg_path.read_text(encoding="utf-8", errors="ignore"))
    except (OSError, json.JSONDecodeError):
        return {"name": repo_dir.name, "dependencies": {}}
    all_deps = {**pkg.get("dependencies", {}), **pkg.get("devDependencies", {})}
    selected = {k: str(all_deps[k]) for k in KEY_STACK_PACKAGES if k in all_deps}
    return {
        "name": str(pkg.get("name", repo_dir.name)),
        "dependencies": selected,
    }


def _parse_css_vars(block: str) -> dict[str, str]:
    vars_found: dict[str, str] = {}
    for m in re.finditer(r"(--[a-zA-Z0-9_-]+)\s*:\s*([^;}{]+);", block):
        k = m.group(1).strip()
        v = " ".join(m.group(2).split())
        if len(v) > 140:
            v = v[:137] + "..."
        vars_found[k] = v
    return vars_found


def extract_design_tokens(repo_dir: Path) -> dict[str, Any]:
    priority_keys = (
        "--background",
        "--foreground",
        "--card",
        "--primary",
        "--secondary",
        "--muted",
        "--muted-foreground",
        "--border",
        "--radius",
        "--surface-base",
        "--surface-raised",
        "--surface-raised-hover",
        "--surface-inset",
        "--surface-floating",
        "--shadow-raised",
        "--shadow-inset",
        "--shadow-floating",
        "--font-sans",
        "--font-display",
        "--font-mono",
    )
    light_vars: dict[str, str] = {}
    dark_vars: dict[str, str] = {}
    fonts: list[str] = []
    source_files: list[str] = []

    for cf in _find_css_token_files(repo_dir):
        if cf.suffix.lower() != ".css":
            continue
        source_files.append(cf.relative_to(repo_dir).as_posix())
        txt = cf.read_text(encoding="utf-8", errors="ignore")
        for fm in re.finditer(r"font-family\s*:\s*['\"]?([A-Za-z0-9 _-]+)['\"]?", txt):
            fname = fm.group(1).strip()
            if fname and fname not in fonts:
                fonts.append(fname)
        for rm in re.finditer(r":root\s*\{([^}]+)\}", txt, re.S):
            parsed = _parse_css_vars(rm.group(1))
            for k in priority_keys:
                if k in parsed and k not in light_vars:
                    light_vars[k] = parsed[k]
        for dm in re.finditer(r"\.dark\s*\{([^}]+)\}", txt, re.S):
            parsed = _parse_css_vars(dm.group(1))
            for k in priority_keys:
                if k in parsed and k not in dark_vars:
                    dark_vars[k] = parsed[k]

    return {
        "sourceFiles": source_files,
        "fontFaces": fonts[:10],
        "light": light_vars,
        "dark": dark_vars,
    }


def _should_track_skill(name: str) -> bool:
    if name in RELATED_EXTRA_SKILLS:
        return True
    return any(name.startswith(pref) for pref in BUNDLED_COMPANION_PREFIXES)


def discover_existing_skills(repo_dir: Path) -> dict[str, Any]:
    home = Path.home()
    roots: list[tuple[str, Path]] = [
        ("repo", repo_dir / ".agents" / "skills"),
        ("repo", repo_dir / ".claude" / "skills"),
        ("repo", repo_dir / ".gemini" / "skills"),
        ("repo", repo_dir / ".gemini" / "config" / "skills"),
        ("repo", repo_dir / ".cursor" / "skills"),
        ("global", home / ".gemini" / "config" / "skills"),
        ("global", home / ".claude" / "skills"),
        ("global", home / ".agents" / "skills"),
        ("global", home / ".gemini" / "skills"),
    ]
    by_name: dict[str, dict[str, Any]] = {}
    scanned_roots: list[dict[str, Any]] = []
    for scope, rpath in roots:
        if not rpath.is_dir():
            continue
        dir_names: list[str] = []
        try:
            for entry in sorted(rpath.iterdir()):
                if entry.is_dir():
                    dir_names.append(entry.name)
        except OSError:
            continue
        scanned_roots.append({"scope": scope, "path": str(rpath), "totalCount": len(dir_names)})
        for sname in dir_names:
            if not _should_track_skill(sname):
                continue
            if sname not in by_name:
                by_name[sname] = {
                    "name": sname,
                    "scope": scope,
                    "location": str(rpath / sname),
                    "reuseWithoutDownload": True,
                }
    reusable_list = [by_name[k] for k in sorted(by_name.keys())]
    return {
        "scannedRoots": scanned_roots,
        "reusableCount": len(reusable_list),
        "reusableSkills": reusable_list,
    }


def discover_remotion_summary(repo_dir: Path) -> dict[str, Any]:
    discover_fn = _load_render_director_discover()
    projects: list[dict[str, Any]] = []
    if discover_fn is not None:
        try:
            projects = discover_fn(repo_dir)
        except Exception:
            projects = []
    rec = next((p for p in projects if p.get("hasNodeModules")), projects[0] if projects else None)
    return {
        "skipReinstall": bool(rec and rec.get("hasNodeModules")),
        "recommendedProjectDir": rec.get("projectDir", "") if rec else "",
        "remotionVersion": rec.get("remotionVersion", "") if rec else "",
        "browserExecutable": rec.get("browserExecutable", "") if rec else "",
        "projects": projects,
    }


def _collect_ui_source_files(repo_dir: Path, max_files: int = 250) -> list[Path]:
    files: list[Path] = []
    roots = [repo_dir / "src", repo_dir / "app", repo_dir / "pages", repo_dir / "components"]
    seen: set[Path] = set()
    for base in roots:
        if not base.is_dir():
            continue
        for root, dirs, fnames in os.walk(base):
            dirs[:] = sorted(d for d in dirs if d not in SKIP_DIRS)
            for fname in sorted(fnames):
                if not fname.endswith((".tsx", ".jsx", ".css")):
                    continue
                fp = (Path(root) / fname).resolve()
                if fp in seen:
                    continue
                seen.add(fp)
                rel = fp.relative_to(repo_dir.resolve()).as_posix()
                if _is_test_or_generated_path(rel):
                    continue
                files.append(fp)
                if len(files) >= max_files:
                    return files
    return files


def run_ui_ux_audit(repo_dir: Path, max_files: int = 250) -> dict[str, Any]:
    repo_resolved = repo_dir.resolve()
    files = _collect_ui_source_files(repo_resolved, max_files=max_files)
    rule_hints = {r["ruleId"]: (r["severity"], r["hint"]) for r in AUDIT_RULES}
    findings: list[dict[str, Any]] = []

    def add_finding(rel: str, line_no: int, rule_id: str, snippet: str) -> None:
        sev, hint = rule_hints[rule_id]
        clean_snip = " ".join(snippet.strip().split())
        if len(clean_snip) > 110:
            clean_snip = clean_snip[:107] + "..."
        findings.append(
            {
                "ruleId": rule_id,
                "severity": sev,
                "file": rel,
                "line": line_no,
                "snippet": clean_snip,
                "hint": hint,
            }
        )

    re_native_date = re.compile(r"""<input\b[^>]*type\s*=\s*["'](?:date|time|datetime-local)["']""", re.I)
    re_dead_href = re.compile(r"""href\s*=\s*(?:\{\s*["'](?:#|)["']\s*\}|["'](?:#|)["'])""")
    re_w_screen = re.compile(r"""\bw-screen\b""")
    re_fixed_overlay = re.compile(r"""fixed\s+inset-0""")
    re_dark_backdrop = re.compile(r"""(?<!dark:)\bbg-black/(?:70|75|80|85|90|95)\b""")
    re_img_tag = re.compile(r"""<img\b[^>]*>""", re.S)
    re_select_tag = re.compile(r"""<select\b[^>]*>""", re.S)
    re_icon_btn = re.compile(r"""<button\b([^>]*)>(.*?)</button>""", re.S)

    for fp in files:
        rel = fp.relative_to(repo_resolved).as_posix()
        txt = fp.read_text(encoding="utf-8", errors="ignore")
        lines = txt.splitlines()

        for idx, line in enumerate(lines, start=1):
            if fp.suffix in (".tsx", ".jsx"):
                if re_fixed_overlay.search(line) and ("items-center" in line or "my-auto" in line):
                    add_finding(rel, idx, "modal-top-clipping", line)
                if re_dark_backdrop.search(line) and "dark:bg-black/" not in line:
                    add_finding(rel, idx, "hardcoded-dark-backdrop", line)
                if re_native_date.search(line):
                    add_finding(rel, idx, "raw-native-date-time", line)
                if re_dead_href.search(line):
                    add_finding(rel, idx, "dead-anchor-href", line)
                if re_w_screen.search(line):
                    add_finding(rel, idx, "horizontal-overflow-risk", line)

        if fp.suffix in (".tsx", ".jsx"):
            for m in re_img_tag.finditer(txt):
                tag = m.group(0)
                if "alt=" not in tag:
                    line_no = txt.count("\n", 0, m.start()) + 1
                    add_finding(rel, line_no, "img-missing-alt", tag)

            for m in re_select_tag.finditer(txt):
                tag = m.group(0)
                has_custom_style = any(
                    tok in tag
                    for tok in ("appearance-none", "select-time-cell", "neumorphic", "select-", "custom-select")
                )
                if not has_custom_style:
                    line_no = txt.count("\n", 0, m.start()) + 1
                    add_finding(rel, line_no, "raw-native-select", tag)

            for m in re_icon_btn.finditer(txt):
                attrs = m.group(1)
                inner = m.group(2)
                if "aria-label" in attrs or "title=" in attrs:
                    continue
                if len(inner) > 260:
                    continue
                has_icon = "<svg" in inner or bool(re.search(r"<[A-Z][A-Za-z0-9]*\b", inner))
                if not has_icon:
                    continue
                # Skip dynamic conditional/string text inside JSX expressions (e.g. {loading ? "Wait" : "Save"})
                if re.search(r"""\{[^}]*["'`][^"'`]+["'`]""", inner):
                    continue
                stripped = re.sub(r"<svg\b[^>]*>.*?</svg>", " ", inner, flags=re.S)
                stripped = re.sub(r"<[^>]+>", " ", stripped)
                stripped = re.sub(r"\{[^}]+\}", " ", stripped).strip()
                if not stripped:
                    line_no = txt.count("\n", 0, m.start()) + 1
                    add_finding(rel, line_no, "icon-button-missing-aria", f"<button {attrs}>")

    sev_counts = dict(Counter(f["severity"] for f in findings))
    rule_counts = dict(Counter(f["ruleId"] for f in findings))
    triggered_rules = {f["ruleId"] for f in findings[:10]}
    compact_top = [
        {
            "severity": f["severity"],
            "ruleId": f["ruleId"],
            "loc": f"{f['file']}:{f['line']}",
        }
        for f in findings[:10]
    ]
    return {
        "scannedFiles": len(files),
        "totalFindings": len(findings),
        "bySeverity": sev_counts,
        "byRule": rule_counts,
        "ruleHints": {rid: rule_hints[rid][1] for rid in sorted(triggered_rules)},
        "topFindings": compact_top,
        "allFindings": findings[:80],
    }


def write_audit_markdown(audit: dict[str, Any], out_md: Path, repo_dir: Path) -> None:
    out_md.parent.mkdir(parents=True, exist_ok=True)
    lines = [
        "# UI/UX Preflight Audit Report (`code-to-motion`)",
        "",
        f"- **Repository**: `{repo_dir}`",
        f"- **Scanned UI Files**: `{audit['scannedFiles']}`",
        f"- **Total Findings**: `{audit['totalFindings']}`",
        f"- **By Severity**: `{json.dumps(audit['bySeverity'])}`",
        f"- **By Rule**: `{json.dumps(audit['byRule'])}`",
        "",
        "## Findings (Actionable Preflight Fixes)",
        "",
    ]
    rows = audit.get("allFindings") or []
    if not rows:
        lines.append("Zero common UI/UX issues matched across scanned source files.")
    else:
        lines.append("| Severity | Rule | Location | Fix Hint |")
        lines.append("| :--- | :--- | :--- | :--- |")
        for item in rows:
            lines.append(
                f"| `{item['severity']}` | `{item['ruleId']}` | `{item['file']}:{item['line']}` | {item['hint']} |"
            )
    out_md.write_text("\n".join(lines) + "\n", encoding="utf-8")


def cmd_init(args: argparse.Namespace) -> int:
    repo_dir = Path(args.repo_dir).resolve()
    brain_path = Path(args.brain_path)
    if not brain_path.is_absolute():
        brain_path = (repo_dir / brain_path).resolve()
    audit_md = Path(args.audit_md)
    if not audit_md.is_absolute():
        audit_md = (repo_dir / audit_md).resolve()

    fingerprint = compute_repo_fingerprint(repo_dir)
    if brain_path.is_file() and not args.refresh:
        try:
            existing = json.loads(brain_path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError):
            existing = None
        if isinstance(existing, dict) and existing.get("repoFingerprint") == fingerprint:
            size_kb = brain_path.stat().st_size / 1024.0
            print(f"CACHE HIT: Reusing session brain {brain_path} ({size_kb:.2f} KB, fingerprint={fingerprint}). Zero re-scan needed.")
            return 0

    stack = extract_stack(repo_dir)
    tokens = extract_design_tokens(repo_dir)
    routes, comp_dirs = _collect_route_files(repo_dir)
    remotion_info = discover_remotion_summary(repo_dir)
    skills_info = discover_existing_skills(repo_dir)
    audit = run_ui_ux_audit(repo_dir)

    write_audit_markdown(audit, audit_md, repo_dir)

    brain_payload = {
        "schemaVersion": 1,
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "repoDir": str(repo_dir),
        "repoFingerprint": fingerprint,
        "stack": stack,
        "designTokens": tokens,
        "routesAndComponents": {
            "routeFiles": routes,
            "componentEntries": comp_dirs,
        },
        "remotion": {
            "skipReinstall": remotion_info["skipReinstall"],
            "recommendedProjectDir": remotion_info["recommendedProjectDir"],
            "remotionVersion": remotion_info["remotionVersion"],
            "browserExecutable": remotion_info["browserExecutable"],
        },
        "companionSkills": {
            "reusableCount": skills_info["reusableCount"],
            "names": [s["name"] for s in skills_info["reusableSkills"]],
            "roots": skills_info["scannedRoots"],
        },
        "uiUxAudit": {
            "auditMarkdownPath": str(audit_md),
            "scannedFiles": audit["scannedFiles"],
            "totalFindings": audit["totalFindings"],
            "bySeverity": audit["bySeverity"],
            "byRule": audit["byRule"],
            "ruleHints": audit["ruleHints"],
            "topFindings": audit["topFindings"],
        },
    }

    brain_path.parent.mkdir(parents=True, exist_ok=True)
    brain_path.write_text(json.dumps(brain_payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    size_kb = brain_path.stat().st_size / 1024.0
    print(f"Success! Wrote compact session brain ({size_kb:.2f} KB) to: {brain_path}")
    print(f"Success! Wrote UI/UX preflight audit ({audit['totalFindings']} findings across {audit['scannedFiles']} files) to: {audit_md}")
    if remotion_info["skipReinstall"]:
        print(f"Reuse existing Remotion (DO NOT reinstall): {remotion_info['recommendedProjectDir']} (v{remotion_info['remotionVersion']})")
    print(f"Reusable local/global skills detected (DO NOT re-download): {skills_info['reusableCount']}")
    return 0


def cmd_summary(args: argparse.Namespace) -> int:
    brain_path = Path(args.brain_path).resolve()
    if not brain_path.is_file():
        print(f"ERROR: Brain file not found: {brain_path}. Run 'session_brain.py init' first.", file=sys.stderr)
        return 1
    data = json.loads(brain_path.read_text(encoding="utf-8"))
    lines: list[str] = []
    lines.append(f"=== Session Brain Summary ({brain_path.stat().st_size / 1024:.2f} KB) ===")
    lines.append(f"Repo: {data.get('repoDir')} | Fingerprint: {data.get('repoFingerprint')}")
    deps = (data.get("stack") or {}).get("dependencies") or {}
    lines.append("Stack: " + ", ".join(f"{k}={v}" for k, v in list(deps.items())[:10]))
    tok = data.get("designTokens") or {}
    dark = tok.get("dark") or {}
    light = tok.get("light") or {}
    lines.append(
        f"Tokens: fonts={tok.get('fontFaces', [])[:4]} | dark(base={dark.get('--surface-base', dark.get('--background', 'n/a'))}, primary={dark.get('--primary', 'n/a')}) | light(base={light.get('--surface-base', light.get('--background', 'n/a'))}, primary={light.get('--primary', 'n/a')})"
    )
    rem = data.get("remotion") or {}
    lines.append(
        f"Remotion: skipReinstall={rem.get('skipReinstall')} | dir={rem.get('recommendedProjectDir') or 'none'} | ver={rem.get('remotionVersion') or 'n/a'}"
    )
    cs = data.get("companionSkills") or {}
    sample_skills = ", ".join((cs.get("names") or [])[:12])
    extra = max(0, len(cs.get("names") or []) - 12)
    lines.append(f"Reusable Skills ({cs.get('reusableCount', 0)}, DO NOT re-download): {sample_skills}" + (f" (+{extra} more)" if extra else ""))
    rc = data.get("routesAndComponents") or {}
    lines.append("Routes (sample): " + ", ".join((rc.get("routeFiles") or [])[:8]))
    ua = data.get("uiUxAudit") or {}
    lines.append(
        f"Preflight UI/UX Audit ({ua.get('scannedFiles', 0)} files -> {ua.get('totalFindings', 0)} findings): {ua.get('byRule', {})}"
    )
    hints = ua.get("ruleHints") or {}
    for f in (ua.get("topFindings") or [])[:10]:
        loc = f.get("loc") or f"{f.get('file', '')}:{f.get('line', '')}"
        hint = f.get("hint") or hints.get(f["ruleId"], "")
        lines.append(f"  - [{f['severity']}] {f['ruleId']} @ {loc} -> {hint}")
    print("\n".join(lines[:45]))
    return 0


def cmd_audit_ui(args: argparse.Namespace) -> int:
    repo_dir = Path(args.repo_dir).resolve()
    out_md = Path(args.output_md)
    if not out_md.is_absolute():
        out_md = (repo_dir / out_md).resolve()
    audit = run_ui_ux_audit(repo_dir, max_files=args.max_files)
    write_audit_markdown(audit, out_md, repo_dir)
    print(f"UI/UX Preflight Audit: scanned {audit['scannedFiles']} files -> {audit['totalFindings']} findings | byRule={audit['byRule']}")
    print(f"Report written to: {out_md}")
    return 0


def cmd_discover_skills(args: argparse.Namespace) -> int:
    repo_dir = Path(args.repo_dir).resolve()
    info = discover_existing_skills(repo_dir)
    print(f"Reusable local/global skills found (DO NOT re-download): {info['reusableCount']}")
    for root in info["scannedRoots"]:
        print(f"  Root [{root['scope']}]: {root['path']} ({root['totalCount']} total dirs)")
    for sk in info["reusableSkills"]:
        print(f"  - {sk['name']} [{sk['scope']}] -> {sk['location']}")
    return 0


def cmd_copy_templates(args: argparse.Namespace) -> int:
    if not TEMPLATES_DIR.is_dir():
        print(f"ERROR: Skill templates directory not found: {TEMPLATES_DIR}", file=sys.stderr)
        return 2
    proj_dir = Path(args.project_dir).resolve()
    dest_dir = (proj_dir / args.dest_subdir).resolve()
    dest_dir.mkdir(parents=True, exist_ok=True)

    all_tsx = sorted(TEMPLATES_DIR.glob("*.tsx"))
    raw_names = args.names.strip()
    if raw_names.lower() == "all":
        chosen = all_tsx
    else:
        wanted = {n.strip() if n.strip().endswith(".tsx") else f"{n.strip()}.tsx" for n in raw_names.split(",") if n.strip()}
        chosen = [p for p in all_tsx if p.name in wanted]
        missing = sorted(wanted - {p.name for p in chosen})
        if missing:
            print(f"ERROR: Unknown template names: {', '.join(missing)}", file=sys.stderr)
            return 2

    copied = 0
    total_bytes = 0
    for src in chosen:
        dst = dest_dir / src.name
        shutil.copy2(src, dst)
        copied += 1
        total_bytes += src.stat().st_size
    print(f"Success! Copied {copied} template files ({total_bytes / 1024:.1f} KB) into {dest_dir}")
    return 0


def build_parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(description="Token-efficient session brain, UI/UX audit & local skill/template helper.")
    sub = p.add_subparsers(dest="subcommand", required=True)

    p_init = sub.add_parser("init", help="Extract & cache .code-to-motion/brain.json and run UI/UX preflight audit.")
    p_init.add_argument("--repo-dir", default=".", help="Target application repository root.")
    p_init.add_argument("--brain-path", default=str(DEFAULT_BRAIN_REL), help="Brain JSON output path.")
    p_init.add_argument("--audit-md", default=str(DEFAULT_AUDIT_REL), help="UI/UX preflight markdown report path.")
    p_init.add_argument("--refresh", action="store_true", help="Force regeneration even if repo fingerprint matches.")

    p_sum = sub.add_parser("summary", help="Print compact <=45-line token-lean summary of brain.json.")
    p_sum.add_argument("--brain-path", default=str(DEFAULT_BRAIN_REL), help="Path to brain.json.")

    p_aud = sub.add_parser("audit-ui", help="Run standalone static UI/UX bug diagnostics.")
    p_aud.add_argument("--repo-dir", default=".", help="Target repository root.")
    p_aud.add_argument("--output-md", default=str(DEFAULT_AUDIT_REL), help="Markdown audit report path.")
    p_aud.add_argument("--max-files", type=int, default=250, help="Max source files to scan.")

    p_sk = sub.add_parser("discover-skills", help="List existing repo-local & global companion skills.")
    p_sk.add_argument("--repo-dir", default=".", help="Target repository root.")

    p_cp = sub.add_parser("copy-templates", help="Copy core .tsx templates into a Remotion project without reading raw code.")
    p_cp.add_argument("--project-dir", required=True, help="Target Remotion project directory.")
    p_cp.add_argument("--dest-subdir", default="src/components", help="Destination subdirectory inside project-dir.")
    p_cp.add_argument("--names", default="all", help="'all' or comma-separated template basenames.")

    return p


def main() -> int:
    args = build_parser().parse_args()
    if args.subcommand == "init":
        return cmd_init(args)
    if args.subcommand == "summary":
        return cmd_summary(args)
    if args.subcommand == "audit-ui":
        return cmd_audit_ui(args)
    if args.subcommand == "discover-skills":
        return cmd_discover_skills(args)
    if args.subcommand == "copy-templates":
        return cmd_copy_templates(args)
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
