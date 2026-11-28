---
name: code-to-motion
description: >-
  Motion From Your Code: transforms any React, Next.js, Tailwind CSS, CSS, or mobile codebase into
  studio-grade product marketing videos, interactive feature explainers, and step-by-step usage
  tutorial motion videos using Remotion, real WebGL 3D mobile mockups, tactile/interaction/chart/node/3D
  gallery motion templates, multi-provider TTS voiceover (Edge Neural, ElevenLabs, OpenAI, Local, or opt-in Gemini),
  and local GPU/CPU or explicitly consented cloud rendering.
---

# Code-to-Motion (Enterprise Motion Director · v1.0.0-beta)

> **Public Beta (`v1.0.0-beta`)**: Actively iterating with community PRs, issues, and motion templates welcome at [github.com/velolynx-id/code-to-motion](https://github.com/velolynx-id/code-to-motion).

Turn live application codebases (`React`, `Next.js`, `Tailwind CSS`, `Vanilla CSS`) into authentic 1:1 motion videos across three core archetypes (`--promo` / `--promotion`, `--explainer` / `--explain`, `--tutorial`), adaptive BPM tempos (`--slow_mode` 96 BPM, `--regular_mode` 120 BPM, `--extream_mode` 142 BPM, or scene-locked `bpmSegments`), and 55 selectable `--mode_name` flags.

Zero generic UI boxes, zero robotic TTS, zero CSS-only hallucinated mockups, zero unnecessary Remotion or skill re-downloads, and zero token-wasting full-repo scans.

---

## Zero-Waste Fresh Session Protocol (Token, Skill & Remotion Optimization)

Always execute this 3-command kickoff BEFORE reading source files or creating directories so fresh sessions spend a fraction of normal tokens, catch UI/UX bugs early, and reuse existing Remotion + companion skills:

```bash
uv run scripts/session_brain.py init --repo-dir .
uv run scripts/session_brain.py summary
uv run scripts/render_director.py detect --repo-dir . --output-json hardware_profile.json
```

1. **Reusable Session Brain (`--session_brain`, default ON)**: `session_brain.py init` (`schemaVersion: 2`) writes a compact `~6-14 KB` `.code-to-motion/brain.json` (stack, `:root`/`.dark` CSS tokens & shadows, routes, **1:1 `uiArchitecture` blueprint** capturing layout chrome/brand SVG paths/custom CSS surface classes/signature widgets/route blueprints, Remotion discovery, companion skills, and UI audit summary). On repeat runs with an unchanged repo fingerprint, `init` hits cache (`CACHE HIT`) with zero re-scan!
2. **2-Layer Preflight UI/UX Bug Audit (`--preflight_ui_audit`, default ON)**:
   - **Layer 1 (Deterministic AST/Regex Scan)**: `session_brain.py init` writes `.code-to-motion/ui-ux-preflight-audit.md` catching `modal-top-clipping`, `modal-low-z-index`, `hardcoded-dark-backdrop` (scoped to overlays), `raw-native-date-time`, `raw-native-select`, `img-missing-alt`, `icon-button-missing-aria`, `dead-anchor-href`, `horizontal-overflow-risk`, `empty-noop-handler`, `table-missing-overflow-scroll`, and `outline-none-no-focus`.
   - **Layer 2 (Semantic JSX/CSS Audit)**: During Stage 3 bounded route reads, actively inspect 390px mobile overflow, modal clipping/z-index, contrast collisions, dead interactive states, and missing empty states, appending verified findings to `ui-ux-preflight-audit.md` and asking whether to fix before rendering ("menyelam sambil minum air").
3. **Reuse Local Companion Skills (`--reuse_skills`, default ON)**: `session_brain.py discover-skills` and `install.ps1` / `install.sh` check `.agents/skills`, `.claude/skills`, `.gemini/skills`, `.gemini/config/skills`, `.cursor/skills`, and global skill folders. Existing `antislop*`, `marketing-*`, `copywriting`, `product-marketing`, `remotion-*`, `uv`, `verification-before-completion`, and `writing-plans` skills are reused as-is without re-downloading!
4. **Reuse Existing Remotion Workspace (`--reuse_remotion`, default ON)**: If `render_director.py detect` reports `recommendedProjectDir` with `node_modules/remotion`, add `src/<slug>/` + `<Composition>` entries directly into it. NEVER run `npx create-video`, `npm install`, or re-download `chrome-headless-shell` (~303 MB).
5. **Copy Templates Without Reading Raw TSX**: Run `uv run scripts/session_brain.py copy-templates --project-dir <remotion-dir> --dest-subdir src/components --names all` and read ONLY [references/template-api-cheatsheet.md](references/template-api-cheatsheet.md) instead of ingesting 140+ KB of template `.tsx` files or 625 KB `motion-pattern-index.json`. Query the pattern index only on demand via `uv run scripts/motion_catalog_lookup.py --query "..."`.

---

## Selectable Modes & Antigravity-Safe `--flag` Syntax (55 Switches)

> **Antigravity (`agy`) Note**: Use `--flags` (`--promo --regular_mode --tilt_shift_macro --data=mock+censored --landscape`), never leading `/`. Inspect all 55 switches via `uv run scripts/motion_catalog_lookup.py --list-modes`. Aliases (`--camera_angel`, `--tacticle_touch`, `--3D_gallery_motion`, `--extreme_mode`, `--stringer`, `--tilt_zoom`, `--privacy_blur`) resolve cleanly.

### A. Story, Tempo, Voice, Aspect & Data Privacy (10 Switches)
- **`--promo`** *(alias `--promotion`, default)* / **`--explainer`** *(alias `--explain`)* / **`--tutorial`**: Pain hook -> live feature payoff -> CTA (`--promo` / `--promotion`), multi-node architecture synergy + scrubbed telemetry (`--explainer` / `--explain`), guided step-by-step live route + cursor spotlight + caption walkthrough (`--tutorial`).
- **`--extream_mode`** (`142 BPM` / `155 WPM` / `10f` cuts) | **`--regular_mode`** *(default, `120 BPM` / `130 WPM` / `16f` cuts)* | **`--slow_mode`** (`96 BPM` / `108 WPM` / `22f` dissolves). Multi-tempo videos can pass `storyboard.bpmSegments` (`[{ startSec, endSec, bpm }]` or `startScene`/`endScene`) for seamless crossfaded Adaptive BPM shifts!
- **`--context`** *(default)* vs **`--caption`**: Aspect-proportional headline lockups vs word-by-word `SyncedCaptionOverlay`.
- **`--portrait`** (`1080x1920`) vs **`--landscape`** (`1920x1080`).

### B. Highlight, Interaction, Data Synthesis & 3D Gallery (13 Switches)
- **`--highlight-inplace`** *(default, `FocusRegion`)* | **`--highlight-popup`** (`FocusCard3D`) | **`--highlight-annotated`** (`FocusCard3D` + perimeter callout). Never repeat `--highlight-inplace` on consecutive scenes; alternate with 50mm tilt-shift macro, `FocusCard3D`, `MacroZoomPopupStage`, and `Mobile3DMockup`.
- **`--scroll_pop_up`** (`ScrollPopupSelect`): Dropdown tap -> scroll -> lock -> optical rack focus.
- **`--touch_mode_effect`** (`TouchEffectSurface`): Mix `codebase`, `--tacticle_touch`/`--tactile_touch`, `--pudding_touch`, `--water_ripple`, `--highlighted_animated_prismatic_line`, `--back_glow`.
- **`--cursor_spot`** (`CursorSpotOverlay`), **`--slide_animation`** (`SlideFocusDeck`), **`--stacking_content`** (`StackingProductDeck`), **`--swipe_action` / `--swipe_use_button`** (`MobileContextSwitcher`), **`--3D_galery_motion`** (`Gallery3DMotion`).
- **Auto-Animate Static Codebases**: **`--chart_animation`** (`CinematicChart`: bar/line/area/donut), **`--node_animation`** (`SynergyNodeGraph` with Bezier pulses + f-stop blur), **`--number_animation`** (`AnimatedNumber` `tabular-nums` currency/KPI count-up).

### C. Scene Cuts & Pro Cinematography Controls (6 Switches)
- **`--cut_scene`**: `mix`, `fade`, `ease_in`, `ease_out`, `stinger` (`stringer`), `whip_pan`, `zoom_through`, `iris`, `light_leak`, `match_cut`, `glitch_flash`, `glide` (`CinemaTransitions.tsx`).
- **`--motion_curve`**: `smooth-cinematic` *(default C1 log-space Hermite)*, `hermite-c1`, `ease-bicubic`, `expo-snap`, `smooth-sweep`, `constant`, `linear`, `spring-settled`, `custom(x1,y1,x2,y2)`.
- **`--camera_angle`** (`eye-level`, `frog-view`, `birds-eye`, `isometric`, `dutch-low`, `three-quarter`, `custom(...)`), **`--lens_focus`** (`f/1.4..f/11`, default `f/2.0`, `rack(...)`), **`--camera_movement`** (`frog-to-front`, `bird-to-eye`, `dolly-push`, `dolly-pull`, `truck-pan`, `orbit-arc`, `pedestal-rise`, `pedestal-drop`, `steadicam-float`, `macro-oblique-drift`, `macro-frog-sweep`, `macro-dutch-glide`), **`--camera_zoom`** (`macro-tight`, `medium-punch`, `subtle-breathe`, `custom(start,peak)` with logarithmic `perceptualZoom`).

### D. Enriched Camera, 6-Site Showcases & Runtime Controls (26 Switches)
- **Optics & Macro**: **`--tilt_shift_macro`** *(default, opt-out `--flat_focus`)*, **`--macro_popup=center-card|bottom-sheet`**, **`--smooth_camera`** *(default)*.
- **6-Site Primitives (`MotionShowcasePrimitives.tsx`)**: **`--carousel_3d`**, **`--arc_fan=fan|arc`**, **`--kinetic_text_fx=scramble|roll3d|diff`**, **`--morph_button`**, **`--border_beam`**, **`--liquid_card`**, **`--stacked_notifications`**, **`--bottom_sheet=peek|half|full`**, **`--glass_tabs`**, **`--chart_crosshair`**, **`--dock_magnify`**, **`--particle_globe`**, **`--edge_blur`** *(scrolling lists only)*, **`--kinetic_scrim`** *(default: aspect-scaled typography, 3-layer scrim, baseline `clipPath`)*, **`--outline_beam`** *(default: SVG `fill="none"` / `maskComposite: exclude` perimeter beams + C1 spring click physics)*.
- **Runtime, Privacy & Efficiency**: **`--data=real|mock|censored|mock+censored`** *(default `mock` via `PrivacyBlurMask`)*, **`--duration=<N>s`**, **`--hardware_gpu`** *(aliases `--nvidia_gpu`, `--force_nvidia`; default Windows hybrid)*, **`--reuse_remotion`** *(default)*, **`--auto_cleanup`** *(default, opt-out `--no_auto_cleanup`)*, **`--session_brain`** *(default)*, **`--preflight_ui_audit`** *(default)*, **`--reuse_skills`** *(default)*.

---

## Mandatory `ask_question` Pre-Flight Gate (6 Gates)

Before writing scene TSX or generating audio, lock every unspecified choice via `ask_question`:
1. **Purpose & Tempo**: `--promo` | `--explainer` | `--tutorial` + `--extream_mode` | `--regular_mode` | `--slow_mode` (or adaptive `bpmSegments`).
2. **Presentation, Aspect & `--mode_name` Extensions**: `--context` vs `--caption`, `--portrait` (`9:16`) vs `--landscape` (`16:9`) vs both, plus desired interaction/showcase flags and whether to apply findings from `ui-ux-preflight-audit.md`.
3. **Data Display & Privacy (`--data`)**: `mock` *(recommended default)* | `censored` (`PrivacyBlurMask` over SKUs, product photos, names, NIK, GPS, financial IDs) | `mock+censored` | `real` (always excluding secrets/keys).
4. **Voiceover & Studio Foley Gate**: `foley` *(clean UI micro-foley clicks, soft pops, ticks & confirm chimes with zero robotic TTS or synthetic music bed, best default when no premium paid voice key or human recording is supplied)* | `elevenlabs` | `openai` | `custom-wav` | `edge` *(Neural online TTS with `WordBoundary` timestamps; mandatory ear check before delivery)* | `local` (`--local-tts-cmd`) | `gemini` *(opt-in only with `--accept-gemini-tos`; unpaid AI Studio free tier allows human review/training and is restricted in EEA/UK/CH)*.
5. **Voiceover Gender & Delivery Tone**: *(skip if `foley`)* `female` | `male` | `neutral` + `cheerful` | `energetic` | `calm` | `serious` | `warm`.
6. **Render Target**: Local GPU/CPU (`render_director.py render --mode auto`) by default; [templates/github-render-workflow.yml](templates/github-render-workflow.yml) only on explicit user opt-in (`--mode github --confirm-github-tos`) noting GitHub Actions AUP rules (`self-hosted` recommended for heavy recurring jobs).

---

## Core Engineering, Anti-Slop Ecosystem, Audio, GPU & Cleanup Rules

1. **Mandatory Companion Ecosystem Skill Enforcement (`--reuse_skills`)**:
   - Before writing copy, designing layouts, or authoring Remotion scenes, explicitly load and enforce the bundled companion skills under `skills/`:
     - **`antislop` + `antislop-ui` + `antislop-copywriting`**: Zero decorative eyebrow capsule pills above headlines, zero `SCENE XX/XX` bottom telemetry bars, zero debug card headers (`--flag (MODE)`), zero colored left vertical stripes on cards/toasts, zero background dot or wireframe grids, zero glow-everywhere haze, zero overly soft pitch-black `rgba(0,0,0,0.6+)` drop shadows on Light Mode surfaces, zero AI buzzwords or em dashes.
     - **`copywriting` + `marketing-psychology` + `product-marketing`**: Outcome-first concrete headlines verified from source code, zero invented metrics or fake claim badges.
     - **`remotion-best-practices` + `remotion-markup` + `remotion-captions`**: Strict `useCurrentFrame()` + `interpolate()`/`spring()` motion, `Easing.bezier()`, `staticFile()` media loading, zero CSS transitions/animations.
   - **Architectural Spatial `--mode_name` Callouts**: Display active `--flag` annotations only as clean `1px` architectural hairline leaders + monospace labels anchored directly next to the exact UI element executing the mode (plus optional quiet top-left `CornerModeSpec` plain text for scene tempo/archetype), NEVER as eyebrow pills or bottom status strips.
2. **Strict 1:1 Source-Code Fidelity (Universal Anti-Generic-Box Invariant)**:
   - Strictly FORBIDDEN to invent generic floating cards/boxes over a blurred approximate screen, or isolate buttons (such as `+ Tambah Produk`) floating outside their authentic toolbar context.
   - Read the bounded AppShell, logo SVG, navigation/sub-navigation, mobile bottom dock, search/action toolbars, CSS `:root`/`.dark` surface and shadow tokens, signature charts/widgets, and route blueprints indexed in `brain.json` (`uiArchitecture`). Clone light-mode shadows (`rgba(15, 23, 42, 0.03..0.08)` + crisp `inset 0 1px 0 white`) and dark-mode Neumorphic shadows faithfully.
   - **Platform Chrome Isolation**: External IDE, terminal, or OS frames MUST preserve their own native look and palette: NEVER restyle IDE or OS frames with the target user app's theme colors.
   - **6-Point 1:1 Parity Gate (Verify on Stills Before MP4)**: Confirm (1) AppShell, Search/Action Toolbar & Nav Parity, (2) Brand Mark & Font Parity, (3) Theme Polarity & Light/Dark Shadow Parity, (4) Signature Widget/Chart Parity, (5) Interactive Control & Copy Parity, and (6) Native Mode Binding + Zero AI Slop.
   - Never inspect `node_modules/`, lockfiles, `.next/`, or `dist/`.
3. **Enterprise Motion Director Standards (`--tight-pack`, Layered Macro, Multimodal Audio Check)**:
   - **Audio Studio (`audio_studio.py build --tight-pack`)**: Supports pure tactile UI audio (`--provider foley` with `enableMusic: false`, `enableTransitionWhoosh: false`, `cueSec`, `tactile_click`/`soft_pop`/`glass_tick`/`confirm_chime`) as well as `1.000x` TTS + gentle low-passed bed (`edgeRate: "+0%"`, subtle `+0.8 dB` presence EQ). Never guess audio quality from peak meters alone: always extract an `.mp3` excerpt via `ffmpeg` and listen to it directly before delivery.
   - **Layered Multi-Mode Choreography inside Deep Macro (`1.62x - 2.35x`)**: Pair `--tilt_shift_macro`, `--lens_focus` rack pulls (`f/1.4 -> f/4.5`), `--camera_zoom`, `--highlight-inplace`, `--border_beam`, `--number_animation`, and `--chart_animation` together inside cohesive cinematic sequences rather than isolated cards.
   - **Stage Polarity & Anti-Wallpaper Diversity**: NEVER repeat the same blurred app dashboard backdrop behind standalone widgets. Alternate clean obsidian keynotes, editorial radial spotlights, exact `:root` light-mode stages, isolated native IDE chrome, and deep-macro live app screens without synthetic dot/blueprint grids.
   - **Zero-Full-Beam & Precision Cursor Halo**: Perimeter beams on buttons/cards are strictly `<= 110 deg` traveling stroke comets (`fill="none"` / `maskComposite: "exclude"`, opaque interior, zero gradient fill wash); `KineticVisibilityScrim` stays at `zIndex: 1` behind foreground headlines (`zIndex: 20`); `CursorSpotOverlay` keeps a soft halo (`spotRadius <= 92px`, `opacity <= 0.22`) landing mathematically on target coordinates.
   - **Mandatory 100%-Scene Stills & Contact-Sheet Self-Evaluation Gate**: Verify key scenes via single-frame JPEG stills FIRST before slow full renders, then inspect decoded contact sheets + closeups across 100% of both `16:9` and `9:16` MP4s with `read_file` and fix every visual or audio defect before claiming completion.
4. **GPU Pipeline (`render_director.py`)**:
   - **Windows Hybrid dGPU**: `set-gpu-pref` + `render --mode auto` force `--gl=angle`, `--chromium-flags={"force_high_performance_gpu":true}`, and `HKCU\Software\Microsoft\DirectX\UserGpuPreferences` (`GpuPreference=2;`) on `chrome-headless-shell.exe` + `ffmpeg.exe`. Confirm with `check-gpu --project-dir <remotion-dir>`.
   - **Zero-Bloat Disk Hygiene**: Overwrite fixed filenames (`out/final-16x9.mp4`, `out/final-9x16.mp4`), pass `--image-format=jpeg --jpeg-quality=86` for stills, and run `render_director.py cleanup --project-dir <dir> --keep-outputs <list> --purge-unused-public-wavs --keep-public-wavs audio/<master>.wav --scratch-dir <scratch>`.

---

## 7-Stage Execution Playbook

1. Run **Zero-Waste Kickoff**: `session_brain.py init` -> `summary` + `render_director.py detect`. Inspect `ui-ux-preflight-audit.md` and reusable local skills/Remotion paths.
2. Execute **Mandatory 6-Gate `ask_question` Pre-Flight Gate** (incl. `--data` privacy, TTS ToS, voice persona, modes, aspect, UI audit findings).
3. Run bounded source reads on target app JSX routes using paths from `brain.json`, plus companion skills (`remotion-best-practices`, `marketing-psychology`, `antislop*`, `verification-before-completion`).
4. Author `storyboard.json` (with `bpmSegments` if adaptive) -> `audio_studio.py audition` -> `build` -> verify zero overruns and listen/inspect master WAV.
5. Run `session_brain.py copy-templates` into `recommendedProjectDir`, consult [references/template-api-cheatsheet.md](references/template-api-cheatsheet.md), write compact `src/<slug>/` scenes + register `<Composition>`s -> `npx tsc --noEmit` -> render & visually inspect JPEG verification stills across all scenes & aspects.
6. Run `render_director.py check-gpu` -> `render_director.py render --mode auto` for every requested composition.
7. Run `audio_studio.py probe --extract-frames ...`, visually inspect decoded JPEG proof frames with `read_file`, run `render_director.py cleanup`, and verify app source files remain untouched (unless user opted to apply UI audit fixes).

Deep References: [template-api-cheatsheet.md](references/template-api-cheatsheet.md) | [mode-effectiveness-and-styling-guide.md](references/mode-effectiveness-and-styling-guide.md) | [motion-reference-atlas.md](references/motion-reference-atlas.md) | [motion-cinematography-engine.md](references/motion-cinematography-engine.md) | [codebase-audit-and-prompt-templates.md](references/codebase-audit-and-prompt-templates.md) | [companion-skills-and-credits.md](references/companion-skills-and-credits.md).
