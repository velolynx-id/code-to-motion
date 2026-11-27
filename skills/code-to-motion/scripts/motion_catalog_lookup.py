#!/usr/bin/env python3
"""Token-efficient query CLI for code-to-motion's 6-site pattern & styling index."""

from __future__ import annotations

import argparse
from collections import Counter
import json
import pathlib
import sys
from typing import Any

DEFAULT_INDEX = pathlib.Path(__file__).resolve().parent.parent / "references" / "motion-pattern-index.json"

SELECTABLE_MODES: list[dict[str, Any]] = [
    {"group": "story", "flag": "--promo", "aliases": ["--promotion"], "values": "default", "component": "Storyboard", "summary": "Pain hook -> live feature payoff -> CTA outro"},
    {"group": "story", "flag": "--explainer", "aliases": ["--explain"], "values": "opt-in", "component": "SynergyNodeGraph + CinematicChart", "summary": "Visualizes architecture, connected synergy, and verified KPIs"},
    {"group": "story", "flag": "--tutorial", "aliases": [], "values": "opt-in", "component": "CursorSpotOverlay + Mobile3DMockup", "summary": "Step-by-step live route and mobile flow walkthrough"},
    {"group": "story", "flag": "--extream_mode", "aliases": ["--extreme_mode"], "values": "142 BPM", "component": "resolveTempoPreset", "summary": "Fast kinetic CTA ads with 10f cuts (~155 WPM)"},
    {"group": "story", "flag": "--regular_mode", "aliases": [], "values": "default (120 BPM)", "component": "resolveTempoPreset", "summary": "Balanced marketing pacing with 16f cuts (~130 WPM)"},
    {"group": "story", "flag": "--slow_mode", "aliases": [], "values": "96 BPM", "component": "resolveTempoPreset", "summary": "Unhurried instructional holds with 22f dissolves (~108 WPM)"},
    {"group": "story", "flag": "--context", "aliases": [], "values": "default", "component": "CinematicKineticText", "summary": "Strategic kinetic lockups instead of verbatim subtitles"},
    {"group": "story", "flag": "--caption", "aliases": [], "values": "opt-in", "component": "SyncedCaptionOverlay", "summary": "Active-word captions synced to audioManifest timing"},
    {"group": "story", "flag": "--portrait", "aliases": [], "values": "1080x1920", "component": "UnifiedPageCamera + Mobile3DMockup", "summary": "Vertical macro framing and centered WebGL hardware"},
    {"group": "story", "flag": "--landscape", "aliases": [], "values": "1920x1080", "component": "UnifiedPageCamera + Mobile3DMockup", "summary": "Widescreen UI stage with offset 3D hardware or popup split"},
    {"group": "interaction", "flag": "--highlight-inplace", "aliases": [], "values": "default", "component": "FocusRegion", "summary": "Pops focused DOM card forward with subtle halo"},
    {"group": "interaction", "flag": "--highlight-popup", "aliases": [], "values": "opt-in", "component": "FocusCard3D", "summary": "Detached enlarged 3D card centered over blurred backdrop"},
    {"group": "interaction", "flag": "--highlight-annotated", "aliases": [], "values": "opt-in", "component": "FocusCard3D", "summary": "3D card with annotation callout pill attached on card perimeter"},
    {"group": "interaction", "flag": "--scroll_pop_up", "aliases": [], "values": "opt-in", "component": "ScrollPopupSelect", "summary": "Dropdown open -> curved scroll -> lock -> optical rack focus"},
    {"group": "interaction", "flag": "--touch_mode_effect", "aliases": ["--tacticle_touch", "--tactile_touch", "--pudding_touch", "--water_ripple", "--highlighted_animated_prismatic_line", "--back_glow"], "values": "comma-list", "component": "TouchEffectSurface", "summary": "Tactile press, jelly squash, water ripple, outline prismatic rim, back glow"},
    {"group": "interaction", "flag": "--cursor_spot", "aliases": [], "values": "opt-in", "component": "CursorSpotOverlay", "summary": "Smooth-cinematic pointer glide, ambient spotlight, spring click rebound"},
    {"group": "interaction", "flag": "--slide_animation", "aliases": [], "values": "opt-in", "component": "SlideFocusDeck", "summary": "Directional slide transition with optical DOF blur and 3D tilt"},
    {"group": "interaction", "flag": "--stacking_content", "aliases": [], "values": "opt-in", "component": "StackingProductDeck", "summary": "3D Z-depth fanned card stack cycling across products or SKUs"},
    {"group": "interaction", "flag": "--swipe_action", "aliases": ["--swipe_use_button"], "values": "opt-in", "component": "MobileContextSwitcher", "summary": "Fingertip swipe trail or pressed tactile buttons inside 3D mobile UI"},
    {"group": "interaction", "flag": "--3D_galery_motion", "aliases": ["--3D_gallery_motion"], "values": "opt-in", "component": "Gallery3DMotion", "summary": "Radial explode and 3D orbiting feature hub with rear bokeh"},
    {"group": "interaction", "flag": "--chart_animation", "aliases": [], "values": "opt-in", "component": "CinematicChart", "summary": "Synthesizes animated Bar, Line, Area, or Donut charts from repo tokens"},
    {"group": "interaction", "flag": "--node_animation", "aliases": [], "values": "opt-in", "component": "SynergyNodeGraph", "summary": "Connected feature-synergy graph with Bezier pulses and f-stop focus"},
    {"group": "interaction", "flag": "--number_animation", "aliases": [], "values": "opt-in", "component": "AnimatedNumber", "summary": "Velocity-curved tabular-nums counter and currency count-up"},
    {"group": "cinematography", "flag": "--cut_scene", "aliases": ["--stringer"], "values": "mix|fade|ease_in|ease_out|stinger|whip_pan|zoom_through|iris|light_leak|match_cut|glitch_flash|glide", "component": "CinemaTransitions.tsx", "summary": "Selects or mixes @remotion/transitions scene cuts"},
    {"group": "cinematography", "flag": "--motion_curve", "aliases": [], "values": "default=smooth-cinematic", "component": "evaluateMotionCurve", "summary": "Continuous C1 log-space Hermite splines with zero velocity hitches"},
    {"group": "cinematography", "flag": "--camera_angle", "aliases": ["--camera_angel"], "values": "eye-level|frog-view|birds-eye|isometric|dutch-low|three-quarter|custom(...)", "component": "resolveCameraAngle", "summary": "3D projection camera angle and perspective focal depth"},
    {"group": "cinematography", "flag": "--lens_focus", "aliases": [], "values": "default=f/2.0 (f/1.4..f/11, rack(...))", "component": "resolveLensFocus", "summary": "Optical aperture bokeh, background dim, and lens vignette"},
    {"group": "cinematography", "flag": "--camera_movement", "aliases": [], "values": "frog-to-front|bird-to-eye|dolly-push|dolly-pull|truck-pan|orbit-arc|pedestal-rise|pedestal-drop|steadicam-float|macro-oblique-drift|macro-frog-sweep|macro-dutch-glide", "component": "buildCameraMovementPath", "summary": "Multi-knot 3D camera rig motion with continuous rotational drift"},
    {"group": "cinematography", "flag": "--camera_zoom", "aliases": [], "values": "macro-tight|medium-punch|subtle-breathe|custom(start,peak)", "component": "UnifiedPageCamera", "summary": "Logarithmic perceptualZoom paired cleanly with motion curve"},
    {"group": "enrichment", "flag": "--tilt_shift_macro", "aliases": ["--tilt_zoom", "--tilt_shift", "--macro_tilt", "--flat_focus"], "values": "default (opt-out: --flat_focus)", "component": "UnifiedPageCamera (tiltShiftDof)", "summary": "50mm edge-to-edge macro framing + 2-layer oblique focal-plane bokeh"},
    {"group": "enrichment", "flag": "--macro_popup", "aliases": ["--popup_macro"], "values": "center-card|bottom-sheet", "component": "MacroZoomPopupStage", "summary": "Two-beat macro dive + blurred background + elevated 3D popup or sheet"},
    {"group": "enrichment", "flag": "--smooth_camera", "aliases": ["--smooth_cinematic"], "values": "default", "component": "UnifiedPageCamera", "summary": "Locks smooth-cinematic C1 Hermite splines and logarithmic perceptualZoom"},
    {"group": "enrichment", "flag": "--carousel_3d", "aliases": ["--3d_carousel", "--orbit_ring"], "values": "opt-in", "component": "Carousel3DRing", "summary": "Cylindrical 3D rotating showcase ring with front spotlight & rear bokeh"},
    {"group": "enrichment", "flag": "--arc_fan", "aliases": ["--fan_deck", "--arc_carousel"], "values": "fan|arc", "component": "ArcFanShowcase", "summary": "Radial arc carousel or fanned 3D deck with dot indicators"},
    {"group": "enrichment", "flag": "--kinetic_text_fx", "aliases": ["--kinetic_fx", "--text_scramble", "--text_roll", "--text_diff"], "values": "scramble|roll3d|diff", "component": "KineticTextFX", "summary": "Deterministic hash scramble, 3D char roll, or animated diff strikethrough"},
    {"group": "enrichment", "flag": "--morph_button", "aliases": ["--glow_button", "--state_button"], "values": "opt-in", "component": "MorphStateButton", "summary": "Idle -> press -> spinner -> check state button with outline-only SVG beam"},
    {"group": "enrichment", "flag": "--border_beam", "aliases": ["--beam_card"], "values": "opt-in", "component": "BorderBeamCard", "summary": "Orbiting conic perimeter beam isolated strictly to card border outline"},
    {"group": "enrichment", "flag": "--liquid_card", "aliases": ["--slosh_card", "--liquid_metric"], "values": "opt-in", "component": "LiquidMetricCard", "summary": "Finance/KPI metric card animated with dual-frequency SVG liquid waves"},
    {"group": "enrichment", "flag": "--stacked_notifications", "aliases": ["--notification_deck", "--stacked_toasts"], "values": "opt-in", "component": "StackedPopupDeck", "summary": "Stacked alert deck springing open from collapsed pill pile into rows"},
    {"group": "enrichment", "flag": "--bottom_sheet", "aliases": ["--snap_sheet", "--detent_sheet"], "values": "peek|half|full", "component": "DetentBottomSheet", "summary": "Multi-detent mobile drawer with backdrop blur and drag handle"},
    {"group": "enrichment", "flag": "--glass_tabs", "aliases": ["--fluid_tabs", "--refractive_tabs"], "values": "opt-in", "component": "RefractiveGlassTabs", "summary": "Velocity-squashing refractive capsule indicator across navigation tabs"},
    {"group": "enrichment", "flag": "--chart_crosshair", "aliases": ["--scrub_chart"], "values": "opt-in", "component": "ChartCrosshairLens", "summary": "Interactive-style scrubbed line chart with crosshair guide and tabular HUD"},
    {"group": "enrichment", "flag": "--dock_magnify", "aliases": ["--magnifying_dock", "--gravity_dock"], "values": "opt-in", "component": "TactileGravityDock", "summary": "Proximity-magnifying macOS-style dock expanding sibling spacing cleanly"},
    {"group": "enrichment", "flag": "--particle_globe", "aliases": ["--point_globe"], "values": "opt-in", "component": "ParticleGlobeStage", "summary": "Deterministic Fibonacci point-cloud 3D SVG globe backdrop"},
    {"group": "enrichment", "flag": "--edge_blur", "aliases": ["--soft_edge_blur"], "values": "opt-in (scrolling lists only)", "component": "ProgressiveEdgeBlur", "summary": "Stacked viewport-edge gradient blur (avoid over 3D phones or popups)"},
    {"group": "enrichment", "flag": "--kinetic_scrim", "aliases": ["--visibility_scrim", "--clipped_kinetic"], "values": "default", "component": "CinematicKineticText", "summary": "Aspect-proportional typography, 3-layer scrim, baseline-only clipPath"},
    {"group": "enrichment", "flag": "--outline_beam", "aliases": ["--outline_only_beam"], "values": "default", "component": "MotionShowcasePrimitives + TouchEffectSurface", "summary": "Restricts orbiting beams strictly to border stroke with opaque interiors"},
    {"group": "runtime", "flag": "--data", "aliases": ["--real_data", "--mock_data", "--privacy_blur", "--censored"], "values": "default=mock (real|mock|censored|mock+censored)", "component": "PrivacyBlurMask", "summary": "Pre-flight Gate 3 control for real, synthetic mock, or optical-blur data"},
    {"group": "runtime", "flag": "--duration", "aliases": [], "values": "15s|30s|45s|60s|90s|<N>s", "component": "audio_studio.py budget", "summary": "Dynamic scene frame allocations, cuts, and strict 1.000x word caps"},
    {"group": "runtime", "flag": "--hardware_gpu", "aliases": ["--nvidia_gpu", "--force_nvidia"], "values": "default (Windows hybrid)", "component": "render_director.py", "summary": "Forces Chromium dedicated dGPU via force_high_performance_gpu + UserGpuPreferences"},
    {"group": "runtime", "flag": "--reuse_remotion", "aliases": ["--no_reinstall"], "values": "default", "component": "render_director.py detect", "summary": "Discovers and reuses existing Remotion workspace without reinstalling"},
    {"group": "runtime", "flag": "--auto_cleanup", "aliases": ["--zero_bloat", "--no_auto_cleanup"], "values": "default (opt-out: --no_auto_cleanup)", "component": "render_director.py cleanup", "summary": "Auto-purges temp Chrome profiles/build caches and shrinks proof frames to JPG"},
    {"group": "runtime", "flag": "--session_brain", "aliases": ["--reuse_brain", "--low_token"], "values": "default", "component": "session_brain.py", "summary": "Creates/reuses compact .code-to-motion/brain.json to slash repeat-session token usage"},
    {"group": "runtime", "flag": "--preflight_ui_audit", "aliases": ["--ui_bug_audit", "--ui_audit"], "values": "default", "component": "session_brain.py audit-ui", "summary": "Scans frontend UI/UX bugs during preflight and writes ui-ux-preflight-audit.md"},
    {"group": "runtime", "flag": "--reuse_skills", "aliases": ["--no_skill_redownload", "--reuse_local_skills"], "values": "default", "component": "session_brain.py + install.ps1", "summary": "Detects and reuses existing local/global companion skills without re-downloading"},
]


def print_modes(group_filter: str = "") -> None:
    gf = group_filter.strip().lower()
    rows = [m for m in SELECTABLE_MODES if not gf or gf == m["group"].lower()]
    print(f"Selectable code-to-motion --mode_name switches ({len(rows)} shown):")
    current_group = ""
    for m in rows:
        if m["group"] != current_group:
            current_group = m["group"]
            print(f"\n[{current_group.upper()}]")
        aliases = f" (aliases: {', '.join(m['aliases'])})" if m["aliases"] else ""
        print(f"  {m['flag']}{aliases} [{m['values']}] -> {m['component']}: {m['summary']}")


def load_index(path: pathlib.Path) -> dict[str, Any]:
    if not path.exists():
        print(f"ERROR: Pattern index not found: {path}", file=sys.stderr)
        sys.exit(2)
    return json.loads(path.read_text(encoding="utf-8"))


def score_item(item: dict[str, Any], terms: list[str]) -> int:
    hay_primary = " ".join(
        [
            item.get("slug", ""),
            item.get("title", ""),
            item.get("commonName", ""),
            item.get("category", ""),
            " ".join(item.get("tags", [])),
        ]
    ).lower()
    hay_secondary = " ".join(
        [
            item.get("look", ""),
            item.get("motion", ""),
            item.get("remotionMapping", ""),
            json.dumps(item.get("stylingTokens", {})),
            json.dumps(item.get("physics", {})),
        ]
    ).lower()
    score = 0
    for term in terms:
        if term in hay_primary:
            score += 4
        elif term in hay_secondary:
            score += 1
    return score


def print_stats(data: dict[str, Any]) -> None:
    items = data.get("items", [])
    by_source = Counter(i.get("source", "unknown") for i in items)
    by_cat = Counter(i.get("category", "uncategorized") for i in items)
    by_rt = Counter(i.get("runtime", "n/a") for i in items)
    print(f"Total indexed patterns: {len(items)}")
    print("Sources:", dict(by_source))
    print("Categories:", dict(by_cat))
    print("Runtimes:", dict(by_rt))
    if "benchmarks" in data:
        bm = data["benchmarks"]
        print("Top Cubic-Beziers:", bm.get("topCubicBeziers", [])[:6])
        print("Feature Rates:", bm.get("featureRates", {}))


def print_styling_tokens(data: dict[str, Any]) -> None:
    bm = data.get("benchmarks", {})
    print("=== Empirical Styling & Physics Benchmarks ===")
    print("Surface Tone Split:", bm.get("surfaceToneCounts", {}))
    print("Top Background Hexes:", bm.get("topBackgroundHexes", []))
    print("Top Box-Shadows:", bm.get("topBoxShadows", []))
    print("Top Hairline Borders:", bm.get("topHairlineBorders", []))
    print("Top Radii:", bm.get("topRadii", []))
    print("Top Cubic-Beziers:", bm.get("topCubicBeziers", []))
    print("Top 3D Transforms:", bm.get("top3DTransforms", []))
    print("Top WebGL Signals:", bm.get("topWebGLSignals", []))
    print("Site-Specific Styling Summaries:")
    for site, note in (data.get("siteSummaries") or {}).items():
        print(f"- {site}: {note}")


def print_detail(data: dict[str, Any], slug: str) -> int:
    items = data.get("items", [])
    match = next((i for i in items if i.get("slug") == slug), None)
    if not match:
        print(f"Not found: {slug}", file=sys.stderr)
        return 1
    print(json.dumps(match, indent=2, ensure_ascii=False))
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Search code-to-motion 6-site motion & styling index.")
    parser.add_argument("--index", type=pathlib.Path, default=DEFAULT_INDEX)
    parser.add_argument("--list-modes", action="store_true", help="List all selectable --mode_name switches and aliases")
    parser.add_argument("--mode-group", type=str, default="", help="Filter --list-modes by group (story|interaction|cinematography|enrichment|runtime)")
    parser.add_argument("--stats", action="store_true", help="Print catalog counts and top benchmarks")
    parser.add_argument("--styling-tokens", action="store_true", help="Print empirical CSS/shadow/shader tokens")
    parser.add_argument("--query", "-q", type=str, default="", help="Keyword query")
    parser.add_argument("--source", type=str, default="", help="Filter source substring (subframe, scrolltide, vanta, 60fps, reelfolio, motionin)")
    parser.add_argument("--category", type=str, default="", help="Filter category substring")
    parser.add_argument("--runtime", type=str, default="", help="Filter runtime (react, motion, webgl, css, video-ref)")
    parser.add_argument("--detail", type=str, default="", help="Show full JSON record for one slug")
    parser.add_argument("--limit", type=int, default=8)
    args = parser.parse_args()

    if args.list_modes:
        print_modes(args.mode_group)
        return 0

    data = load_index(args.index)

    if args.stats:
        print_stats(data)
        return 0
    if args.styling_tokens:
        print_styling_tokens(data)
        return 0
    if args.detail:
        return print_detail(data, args.detail)

    items = data.get("items", [])
    if args.source:
        s = args.source.lower()
        items = [i for i in items if s in i.get("source", "").lower()]
    if args.category:
        c = args.category.lower()
        items = [i for i in items if c in i.get("category", "").lower()]
    if args.runtime:
        r = args.runtime.lower()
        items = [i for i in items if r == i.get("runtime", "").lower()]

    if args.query:
        terms = [t.strip().lower() for t in args.query.split() if t.strip()]
        scored = [(score_item(i, terms), i) for i in items]
        scored = [pair for pair in scored if pair[0] > 0]
        scored.sort(key=lambda pair: (-pair[0], pair[1].get("slug", "")))
        selected = [pair[1] for pair in scored[: max(1, args.limit)]]
    else:
        selected = items[: max(1, args.limit)]

    print(f"Matches: {len(selected)} (filtered pool={len(items)})")
    for it in selected:
        st = it.get("stylingTokens") or {}
        ph = it.get("physics") or {}
        hexes = ",".join((st.get("hexColors") or [])[:3])
        bez = ",".join((ph.get("cubicBeziers") or [])[:1])
        gl = ",".join((ph.get("webglSignals") or [])[:2])
        meta = " | ".join(x for x in [it.get("source", ""), it.get("runtime", ""), hexes, bez, gl] if x)
        print(f"- {it.get('slug')} [{it.get('commonName') or it.get('title')}] ({meta})")
        if it.get("remotionMapping"):
            print(f"  Remotion: {it['remotionMapping']}")
        if it.get("motion"):
            print(f"  Motion: {it['motion'][:150]}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
