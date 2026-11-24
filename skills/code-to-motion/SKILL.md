---
name: code-to-motion
description: >-
  Motion From Your Code: transforms any React, Next.js, Tailwind CSS, CSS, or mobile codebase into
  studio-grade product marketing videos, interactive feature explainers, and step-by-step usage
  tutorial motion videos using Remotion, real WebGL 3D iPhone mockups, selectable highlight and
  typography modes, Gemini Flash Native Audio TTS, and adaptive Local GPU or GitHub Actions rendering.
---

# Code-to-Motion (Motion From Your Code)

Turn your actual application codebase (`React`, `Next.js`, `Tailwind CSS`, `Vanilla CSS`) into crisp, authentic motion videos across three core use cases:
1. **`--promo`** (**Promotional & Launch**): `Hook masalah -> payoff fitur live -> outro CTA` (`15s - 45s`).
2. **`--explainer`** (**Interactive Feature Explainer**): Explains underlying logic, data flow indicators, rules, and verified KPIs behind live UI controls.
3. **`--tutorial`** (**Step-by-Step User Usage Tutorial & Onboarding SOP**): Click-by-click guidance across authentic screens (plan selection, signup/OTP, checkout/QRIS on 3D iPhone, onboarding checklist, team invites).

Zero generic top scene badges, zero robotic TTS, zero static blurred screenshots, and zero hardcoded brand themes.

---

## Selectable Modes & Antigravity-Safe Flag Syntax

> **Antigravity (`agy`) / IDE Note**: Do NOT use leading `/` before mode names (such as `/context` or `/promo`) when prompting in Antigravity, because `/` opens the IDE slash-command/workflow menu! Instead pass **`--flags`** (`--promo --context --landscape`) or plain mode words (`promo context landscape`), or omit flags to choose interactively via `ask_question`. (Legacy `/flag` strings pasted inside prose are still understood automatically.)

| Dimension | Flag Switch | Effectiveness & Best Use Case | Engine / Reference |
| :--- | :--- | :--- | :--- |
| **Story / Purpose** | **`--promo`** *(Default)* | **Promotional & Launch**: `Pain hook -> live feature payoff -> CTA outro`. Fast conversion pacing (`15s - 45s`) for TikTok, Reels, Product Hunt, and launches. | [references/codebase-audit-and-prompt-templates.md](references/codebase-audit-and-prompt-templates.md) |
| **Story / Purpose** | **`--explainer`** | **Interactive Feature Explainer**: Visualizes live architecture, data flow indicators, business rules, and real KPIs for complex systems (pricing, anti-oversell sync, RBAC). | [references/codebase-audit-and-prompt-templates.md](references/codebase-audit-and-prompt-templates.md) |
| **Story / Purpose** | **`--tutorial`** | **Step-by-Step Usage Tutorial & Onboarding SOP**: Click-by-click walkthrough through plans, signup/OTP, QRIS/3D mobile pay, guided setup, and staff invites. | [references/codebase-audit-and-prompt-templates.md](references/codebase-audit-and-prompt-templates.md) |
| **Voice & Text** | **`--context`** *(Default)* | Gemini TTS VO (`1.000x`) + **Proportional Sans Context Lockups**. Highest clarity and premium polish; shows strategic context/pillar rather than echoing spoken words. | [templates/CinematicKineticText.tsx](templates/CinematicKineticText.tsx) |
| **Voice & Text** | **`--caption`** | Gemini TTS VO (`1.000x`) + **Active-Word Synced Captions** from `audioManifest`. Ideal for silent-scroll feeds and step-by-step instructional learners. | [templates/SyncedCaptionOverlay.tsx](templates/SyncedCaptionOverlay.tsx) |
| **Aspect** | **`--portrait`** | `1080x1920` macro close-up (`1.24x - 1.78x`) + centered 3D iPhone. Built for TikTok, IG Reels, Threads, Shorts so mobile viewers read every control effortlessly. | [templates/UnifiedPageCamera.tsx](templates/UnifiedPageCamera.tsx) + [templates/IPhone3DMockup.tsx](templates/IPhone3DMockup.tsx) |
| **Aspect** | **`--landscape`** | `1920x1080` widescreen stage (`1.04x - 1.30x`) + asymmetric 3D iPhone split. Built for website hero sections, docs tutorials, YouTube, and sales decks. | [templates/UnifiedPageCamera.tsx](templates/UnifiedPageCamera.tsx) + [templates/IPhone3DMockup.tsx](templates/IPhone3DMockup.tsx) |
| **Highlight** | **`--highlight-inplace`** *(Default)* | Highlighted KPI/card/input pops forward right inside its real DOM slot (`popScale 1.06 - 1.09` + luminous rim + halo + `RimSweep`) as neighbors dim and blur cleanly. | `FocusRegion` in [templates/UnifiedPageCamera.tsx](templates/UnifiedPageCamera.tsx) |
| **Highlight** | **`--highlight-popup`** | Detached enlarged `FocusCard3D` pops centered over a blurred UI backdrop. Ideal for magnifying dense rows, receipts, or small controls. | `FocusCard3D` in [templates/UnifiedPageCamera.tsx](templates/UnifiedPageCamera.tsx) |
| **Highlight** | **`--highlight-annotated`** | `FocusCard3D` with `annotationLabel` attached directly onto the highlighted card perimeter (never generic floating top screen pills). | `FocusCard3D` in [templates/UnifiedPageCamera.tsx](templates/UnifiedPageCamera.tsx) |
| **Dropdown Selector** | **`--scroll_pop_up`** *(Combinable)* | Combine with `--highlight-popup` / `--highlight-inplace` for UI dropdowns (`<select>` / role/filter menus): click tap -> scrolled option list -> lock selection -> linked camera movement & rack lens focus onto revealed panel. | [templates/ScrollPopupSelect.tsx](templates/ScrollPopupSelect.tsx) |
| **Velocity Curve** | **`--motion_curve=<preset>`** | Enterprise Graph Editor curves (`hermite-c1`, `ease-bicubic`, `expo-snap`, `smooth-sweep`, `constant`, `linear`, `spring-settled`, `custom(x1,y1,x2,y2)`) controlling camera & UI speed profiles. | `evaluateMotionCurve` in [templates/UnifiedPageCamera.tsx](templates/UnifiedPageCamera.tsx) |
| **Camera Angle** | **`--camera_angle=<preset>`** *(alias `--camera_angel`)* | Real 3D camera projections (`eye-level`, `frog-view`, `birds-eye`, `isometric`, `dutch-low`, `three-quarter`, `custom(rx,ry,rz,persp)`). | `resolveCameraAngle` in [templates/UnifiedPageCamera.tsx](templates/UnifiedPageCamera.tsx) |
| **Optical DOF** | **`--lens_focus=<f-stop>`** | Physical camera f-stop aperture physics (`f/1.4`, `f/1.8`, `f/2.8`, `f/4.0`, `f/5.6`, `f/8.0`, `f/11`, `rack(f1.8->f5.6)`) calibrating bokeh radius, vignette, and contrast. | `resolveLensFocus` in [templates/UnifiedPageCamera.tsx](templates/UnifiedPageCamera.tsx) |
| **Camera Motion** | **`--camera_movement=<rig>`** | Director camera rigs (`frog-to-front`, `bird-to-eye`, `dolly-push`, `dolly-pull`, `truck-pan`, `orbit-arc`, `pedestal-rise`, `pedestal-drop`, `steadicam-float`). | `buildCameraMovementPath` in [templates/UnifiedPageCamera.tsx](templates/UnifiedPageCamera.tsx) |
| **Camera Zoom** | **`--camera_zoom=<preset>`** | Calibrated highlight zoom (`macro-tight`, `medium-punch`, `subtle-breathe`, `custom(start,peak)`) using logarithmic `perceptualZoom` coupled with `--motion_curve`. | `UnifiedPageCamera` (`perceptualZoom`) |
| **Duration Budget** | **`--duration=<sec>`** | Target duration (`15s`, `30s`, `45s`, `60s`, `90s`): computes scene frames, cut timestamps, transition overlaps, and exact WPM spoken word limits dynamically. | `budget` subcommand in [scripts/audio_studio.py](scripts/audio_studio.py) |

For deep mode selection guidelines, React + Tailwind/CSS extraction rules, and retention benchmarks, see [references/mode-effectiveness-and-styling-guide.md](references/mode-effectiveness-and-styling-guide.md).

---

## Mandatory `ask_question` Pre-Flight Gate

Before scaffolding scenes or scripts when the user omits any choice, **call `ask_question` first** to lock all four mode switches:
1. **Story / Purpose Mode**: `--promo` (Promotional & Launch), `--explainer` (Interactive Feature Explainer), or `--tutorial` (Step-by-Step Usage Tutorial & Onboarding SOP).
2. **Text & VO Mode**: `--context` (VO + Context Headline, non-verbatim) vs `--caption` (VO + Synced Captions).
3. **Layout Format**: `--portrait` (`9:16` macro close-up) vs `--landscape` (`16:9`) vs Both.
4. **Highlight Style**: `--highlight-inplace` vs `--highlight-popup` vs `--highlight-annotated`.

---

## Core Engineering & Visual Standards

1. **Unified Live-Page Architecture**: Animate real UI grids, counters, forms, toggles, modals, and toasts inside one live `1440x960` `UnifiedPageCamera` stage with Fritsch-Carlson C1 Hermite splines and 18-frame `cinemaGlide` transitions. Never fake demos with static blurred wallpapers.
2. **Authentic React / Tailwind / Vanilla CSS Parity**: Read target project routes (`src/app/**`), JSX components, `tailwind.config.*`, `globals.css` CSS variables, and exact UI states before coding scenes. Replace private tenant/staff/product data with synthetic aliases and plain user-friendly copy.
3. **Zero Generic Top Pill Badges**: Never render numbered scene pills across the top edge of the screen.
4. **Proportional Context Typography (`--context`)**: Pair a clean Title-Case Sans `contextLead` (`29px` portrait / `22px` landscape, zero horizontal dashes, zero tiny uppercase monospace HUD kickers) above auto-sized gradient display headlines with word-mask spring + `blur(8px -> 0px)` reveal.
5. **Real WebGL PBR 3D iPhone**: Use `IPhone3DMockup.tsx` (`±50 deg -> 0 deg` smooth `SMOOTH_3D_SWEEP` to dead-flat readable hold) for every mobile screen interaction.
6. **Natural Human Voiceover (`1.000x` Exact)**: Always generate voice stems via `scripts/audio_studio.py` using Gemini Flash Native Audio TTS (never `edge-tts`, never `ffmpeg atempo`), accompanied by uniform RMS leveling, procedural ambient chords + vocal sidechain ducking, and frame-locked UI SFX. Always listen to the WAV file before rendering MP4.

---

## Dynamic Local GPU vs Low-Spec Cloud Render (`scripts/render_director.py`)

Never hardcode a single renderer path without checking machine specs first:

1. **Probe Hardware & GitHub Status**:
   ```bash
   uv run scripts/render_director.py detect --repo-dir . --output-json hardware_profile.json
   ```
   - **NVIDIA GPU or Apple Silicon detected**: Automatically uses GPU decode/encode (`--hardware-acceleration=if-possible --gl=angle`) with RAM/VRAM-safe concurrency (`2..4`).
   - **Low-Spec CPU-Only Device detected** (`no GPU` and `< 12 GB RAM` or `< 6 threads`) OR user chooses cloud offload: Checks `gh auth status` and `git remote origin`.
     - **If GitHub IS NOT connected**: **STOP and ask the user to connect their GitHub account first** (`gh auth login` with `repo` and `workflow` scopes + connect remote repository) and install [templates/github-render-workflow.yml](templates/github-render-workflow.yml) to `.github/workflows/render-motion-video.yml`.
     - **If GitHub IS connected**: Dispatches cloud render cleanly via `--mode github`, which renders headlessly on Ubuntu (`--gl=swangle --hardware-acceleration=disable`) and downloads the rendered `.mp4` artifact automatically!

2. **Render One Composition Cleanly**:
   ```bash
   uv run scripts/render_director.py render \
     --project-dir video-marketing \
     --composition MyCompositionId \
     --output out/output-9x16.mp4 \
     --mode auto
   ```

---

## Studio Audio & Verification CLI (`scripts/audio_studio.py`)

- **`budget`**: Calculate exact per-scene frame counts, overlap compensation, `voStartSec`/`voMaxEndSec`, and max spoken words from `--duration` (`uv run scripts/audio_studio.py budget --duration 45s --scenes 6`).
- **`audition`**: Sample 2-4 Gemini TTS voices before committing full scenes (`--text`, `--voices`, `--director-prompt`, `--output-dir`).
- **`build`**: Synthesize all voiceover beats (with cross-process 2.2s lockfile throttle + automatic Gemini model fallback + `--reuse-cached`), fail loudly if any line overruns `maxEndSec`, mix sidechain ambient music + SFX, and write 44.1 kHz Stereo WAV + `VOICEOVER_CLIPS` `.ts` manifest (`--storyboard`, `--output-wav`, `--output-manifest`, `--cache-dir`).
- **`probe`**: Locate `ffprobe`/`ffmpeg` (system PATH or Remotion compositor), verify MP4 codecs/resolution/duration, and extract PNG proof frames (`--input`, `--output-json`, `--extract-frames`, `--frames-dir`).

---

## 7-Stage Execution Playbook

1. Resolve core modes & pro camera/timing overrides (`--promo` | `--explainer` | `--tutorial`, `--context` vs `--caption`, `--portrait` vs `--landscape`, `--highlight-*` + optional `--scroll_pop_up`, `--motion_curve`, `--camera_angle`, `--lens_focus`, `--camera_movement`, `--camera_zoom`, `--duration`).
2. Run `uv run scripts/audio_studio.py budget --duration <sec>` when `--duration` is set, then audit target codebase routes, React/Tailwind/CSS tokens, and UI selectors (`src/`) with companion skills (`remotion-best-practices`, `marketing-psychology`, `antislop-copywriting`, `antislop-ui`, `verification-before-completion`).
3. Draft storyboard + `storyboard.json` (plain user copy, strict separation of spoken VO vs `--context` lockups, clean breath gaps between cuts).
4. Run `uv run scripts/audio_studio.py build` + mandatory full-listen WAV audit.
5. Build Remotion scenes from `templates/` (`npx tsc --noEmit`) + render verification PNG stills first and inspect every frame visually.
6. Run `uv run scripts/render_director.py detect` -> render via Local GPU or connected GitHub Actions workflow (`templates/github-render-workflow.yml`).
7. Run `uv run scripts/audio_studio.py probe` with `--extract-frames`, visually verify decoded PNG frames from the final MP4, remove temp check folders, and verify `git status --short src/` is untouched.

---

## Companion Skills & Credits

All companion skills installed alongside `code-to-motion` are documented in [references/companion-skills-and-credits.md](references/companion-skills-and-credits.md). Deep optical/spline formulas are documented in [references/motion-cinematography-engine.md](references/motion-cinematography-engine.md), and audit prompts in [references/codebase-audit-and-prompt-templates.md](references/codebase-audit-and-prompt-templates.md).
