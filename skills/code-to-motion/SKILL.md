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
4. **Voiceover Source & ToS Gate**: `edge` *(Neural online TTS, zero API key required, emits exact `WordBoundary` millisecond timestamps)* | `elevenlabs` | `openai` | `local` (`--local-tts-cmd`) | `custom-wav` | `gemini` *(opt-in only with `--accept-gemini-tos`; note unpaid AI Studio tier allows human review/training and is restricted in EEA/UK/CH)*.
5. **Voiceover Gender & Delivery Tone**: `female` | `male` | `neutral` + `cheerful` | `energetic` | `calm` | `serious` | `warm`.
6. **Render Target**: Local GPU/CPU (`render_director.py render --mode auto`) by default; [templates/github-render-workflow.yml](templates/github-render-workflow.yml) only on explicit user opt-in (`--mode github --confirm-github-tos`) noting GitHub Actions AUP rules (`self-hosted` recommended for heavy recurring jobs).

---

## Core Engineering, Audio, GPU & Cleanup Rules

1. **Strict 1:1 Source-Code Fidelity (Universal Anti-Generic-Box Invariant)**:
   - Strictly FORBIDDEN to invent generic floating cards/boxes over a blurred approximate screen or simplify away signature product layout.
   - Read the bounded AppShell, logo SVG, navigation/sub-navigation, mobile bottom dock, signature charts/widgets, tables, modals, and route blueprints indexed in `brain.json` (`uiArchitecture`). Clone the exact shell polarity, CSS surface elevation (flat, glass, Neumorphic, brutalist, Material), typography, button copy, and component hierarchy of the user's source code.
   - Bind `--mode_name` animations directly onto authentic UI elements from the user's app (`--glass_tabs` onto real tab/sub-nav strips, `--dock_magnify` onto real mobile/desktop docks, `--scroll_pop_up` onto real app dropdowns, `--highlight-*`/`--border_beam`/`--outline_beam` onto real KPI cards and action buttons, `--chart_*` onto real data visualizations).
   - **Platform Chrome Isolation**: External IDE, terminal, or OS frames (such as Antigravity 2.0) MUST preserve their own native look and palette: NEVER restyle IDE or OS frames with the target user app's theme colors or shadows.
   - **6-Point 1:1 Parity Gate (Verify on Stills Before MP4)**: Confirm (1) AppShell & Nav Parity, (2) Brand Mark & Font Parity, (3) Theme Polarity & Surface Elevation Parity, (4) Signature Widget/Chart Parity, (5) Interactive Control & Copy Parity, and (6) Native Mode Binding + Platform Chrome Isolation.
   - Never inspect `node_modules/`, lockfiles, `.next/`, or `dist/`.
2. **Enterprise Motion Director Standards (`--tight-pack`, Layered Macro & Anti-Wallpaper Rules)**:
   - **Audio-First Beat-Locked Narrative (`audio_studio.py build --tight-pack`)**: Keep each beat crisp (`4-7s`), choose Neural TTS (`--provider edge` with `WordBoundary` timestamps or flagship `elevenlabs`/`openai`/`gemini`), preserve Indonesian/tech director instructions without reading them aloud, master vocals with EQ + soft-knee compression + warm 2100 Hz low-passed Rhodes bed, and import `SCENE_WINDOWS`, `cueFrames`, and `wordTimings` directly from `voiceoverManifest.generated.ts` so visual cuts and word highlights lock directly to speech with ZERO >0.75s dead air.
   - **Layered Multi-Mode Choreography inside Deep Macro (`1.62x - 2.35x`)**: Pair `--tilt_shift_macro`, `--lens_focus` rack pulls (`f/1.4 -> f/4.5`), `--camera_zoom`, `--highlight-inplace`, `--border_beam`, `--number_animation`, and `--chart_animation` together inside cohesive cinematic sequences rather than sterile single-mode flashcards.
   - **Stage Polarity & Anti-Wallpaper Diversity**: NEVER repeat the same blurred app dashboard backdrop behind standalone 3D widgets. Alternate clean dark obsidian architectural grids, editorial spotlights, light-mode Neumorphic contrast stages, isolated native IDE chrome, and deep-macro live app screens.
   - **Zero-Full-Beam & Precision Cursor Halo**: Perimeter beams on buttons/cards are strictly `<= 110 deg` traveling stroke comets (`fill="none"` / `maskComposite: "exclude"`, opaque interior, zero gradient fill wash or muddy glow behind text); `KineticVisibilityScrim` stays at `zIndex: 1` behind foreground headlines (`zIndex: 20`); `CursorSpotOverlay` keeps a soft halo (`spotRadius <= 92px`, `opacity <= 0.22`) landing mathematically on target coordinates.
   - **Mandatory 100%-Scene Contact-Sheet Self-Evaluation Gate**: After rendering BOTH `16:9` and `9:16` MP4s, extract 2 frames per scene across 100% of the timeline into labeled contact sheets plus full-res closeups (kinetic scrim, outline beam, morph button, precision cursor, deep macro zoom), inspect EVERY sheet with `read_file`, and fix any visual or audio issue before delivery.
3. **Studio Audio (`audio_studio.py`) & GPU Pipeline (`render_director.py`)**:
   - **Windows Hybrid NVIDIA dGPU**: `set-gpu-pref` + `render --mode auto` force `--gl=angle`, `--chromium-flags={"force_high_performance_gpu":true}`, and `HKCU\Software\Microsoft\DirectX\UserGpuPreferences` (`GpuPreference=2;`) on `chrome-headless-shell.exe` + `ffmpeg.exe`. Confirm with `check-gpu --project-dir <remotion-dir>`.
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
