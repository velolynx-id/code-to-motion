# `code-to-motion` (Motion From Your Code)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)
[![Version: v1.0.0-beta](https://img.shields.io/badge/Version-v1.0.0--beta-f59e0b?style=flat-square)](#10-contributing)
[![Remotion 4.x](https://img.shields.io/badge/Remotion-4.x-0ea5e9?style=flat-square)](https://www.remotion.dev/)
[![Node 20+](https://img.shields.io/badge/Node.js-20%2B-10b981?style=flat-square)](https://nodejs.org/)
[![Open Source Beta](https://img.shields.io/badge/Open%20Source-Public%20Beta-22d3ee?style=flat-square)](#8-support--contributions)
[![Traktir Cendol via Trakteer](https://img.shields.io/badge/Traktir%20Cendol-Trakteer-be1e2d?style=flat-square)](https://teer.id/velolynx)

> **Public Beta (`v1.0.0-beta`) - Open for Contributions**: `code-to-motion` runs at Enterprise Motion Director standard across its beat-locked `1.000x` voiceover & foley studio (`--tight-pack`, `--provider gemini` / `edge` / `foley`), video-calibrated Light Mode (`:root`) Neumorphic elevation, daylight `--context` headlines, deep macro 3D camera rigs, zero-full-beam outline primitives, anti-slop UI enforcement, preflight UI/UX audit rules, and session optimization tools. Pull requests, bug reports, and new template ideas are warmly welcomed. See [Contributing](#10-contributing).

Turn live **React, Next.js, Tailwind CSS, Vanilla CSS, and mobile apps** into studio-grade MP4 videos for **product launches (`--promo` / `--promotion`)**, **interactive feature explainers (`--explainer` / `--explain`)**, and **step-by-step usage tutorials (`--tutorial`)**, powered by Remotion 4.x, WebGL 3D mobile mockups (`Mobile3DMockup`), tactile/chart/node/3D gallery motion templates, tactile UI micro-foley or mastered `1.000x` voiceover, and safe **local GPU/CPU rendering** (with strictly opt-in cloud workflow templates).

Instead of recording fragile screen captures or inventing generic CSS-only boxes, `code-to-motion` executes a **token-efficient 4-step exact-source audit** over your real JSX/TSX trees, light/dark `:root`/`.dark` CSS tokens, modals, tables, and workflows, compiling deterministic TSX scenes with genuine UI parity.

---

## 1. Interactive Mode Switches & Effectiveness Guide

Use **`--flags`** directly in Antigravity (`agy`) or any AI coding CLI (`Use code-to-motion --promo --regular_mode --tilt_shift_macro --data=mock+censored --landscape`), or omit flags to pick your preferences interactively through the mandatory **6-gate `ask_question` pre-flight prompt** (or list every available switch via `uv run scripts/motion_catalog_lookup.py --list-modes`). Leading `/` prefixes are avoided because `/` opens Antigravity's built-in slash-command menu. Accepted aliases (`--camera_angel`, `--tacticle_touch`, `--3D_gallery_motion`, `--extreme_mode`, `--stringer`, `--tilt_zoom`, `--privacy_blur`) are resolved cleanly.

### A. Story, Tempo, Voice, Aspect & Data Privacy Modes
| Switch | Behavior & Config | Best Use Case |
| :--- | :--- | :--- |
| **`--promo`** *(alias `--promotion`, Default)* | `Pain hook -> live feature payoff -> CTA outro` | Launch promos, reels, social conversion campaigns. |
| **`--explainer`** *(alias `--explain`)* | Architecture walkthrough, node synergy, animated charts, and verified KPIs | Clarifying multi-step logic and system integrations. |
| **`--tutorial`** | Click-by-click live app guidance (`CursorSpotOverlay`, `ScrollPopupSelect`, `Mobile3DMockup`) | Customer onboarding SOPs and support-ticket reduction. |
| **`--extream_mode`** *(alias `--extreme_mode`)* | **142 BPM / ~155 WPM / 10f tight cuts** / `expo-snap` / CTA-first kinetic punch | Tight paid ad slots requiring rapid hook-to-CTA velocity. |
| **`--regular_mode`** *(Default)* | **120 BPM / ~130 WPM / 16f cuts** / `smooth-cinematic` | Compact marketing videos balancing hooks, UI proof, and CTA. |
| **`--slow_mode`** | **96 BPM / ~108 WPM / 22f gentle transitions** / `hermite-c1` / longer readable holds | Step-by-step instructional tutorials and technical explainers. |
| **`--context`** *(Default)* vs **`--caption`** | Strategic proportional lockups + 3-layer scrim vs active-word synced captions | Sound-on editorial polish (`--context`) vs mute-feed clarity (`--caption`). |
| **`--portrait`** vs **`--landscape`** | `1080x1920` macro (`1.24x - 1.78x`) vs `1920x1080` widescreen (`1.04x - 1.30x`) | Vertical social feeds (TikTok, Reels, Shorts) vs YouTube, docs, and hero embeds. |
| **`--data=real \| mock \| censored \| mock+censored`** | Pre-flight Gate 3 control (`--data=mock` default; shorthands `--real_data`, `--mock_data`, `--privacy_blur`) via `PrivacyBlurMask` | Protects product photos, SKUs, staff/customer names, GPS, and financial IDs cleanly. |

### B. Highlight, Interaction, Pointer, Gesture & 3D Gallery Modes
| Switch | Mechanism & Component | Effectiveness & Best Fit |
| :--- | :--- | :--- |
| **`--highlight-inplace`** *(Default)* / **`--highlight-popup`** / **`--highlight-annotated`** | `FocusRegion` / `FocusCard3D` with configurable `annotationFontSize` & optical aperture bokeh | Keeps DOM orientation (`inplace`) or magnifies dense cards/callouts (`popup`/`annotated`). |
| **`--scroll_pop_up`** | `ScrollPopupSelect`: tap -> curve-eased list scroll -> selection lock -> rack focus pull | Essential for dropdowns, plan selectors, role menus, and filters. |
| **`--touch_mode_effect`** | `TouchEffectSurface`: `codebase` press, `--tactile_touch` (`--tacticle_touch`), `--pudding_touch`, `--water_ripple`, `--highlighted_animated_prismatic_line`, and `--back_glow` | Makes UI interactions physically tactile and faithful to production CSS states. |
| **`--cursor_spot`** | `CursorSpotOverlay`: curve-eased cursor glide + spotlight halo synced to `--touch_mode_effect` | Clarifies exact click targets across interactive workflows. |
| **`--slide_animation`** | `SlideFocusDeck`: camera slide paired with `--lens_focus` DOF blur, 3D tilt, and popup settle | Smooth multi-step screen transitions inside one shared stage. |
| **`--stacking_content`** | `StackingProductDeck`: Z-depth fanned cards cycling sequentially into front focus | Multi-SKU catalogs, pricing tiers, or modular product packs. |
| **`--swipe_action`** / **`--swipe_use_button`** | `MobileContextSwitcher`: horizontal finger-swipe trail vs depressed tactile button switches | Context switching inside WebGL `Mobile3DMockup` (`--portrait` & `--landscape`). |
| **`--3D_galery_motion`** *(alias `--3D_gallery_motion`)* | `Gallery3DMotion`: context-adaptive radial explode & 3D orbital feature cards with depth bokeh | High-impact ecosystem summaries tailored cleanly to any product domain. |

### C. Data Synthesis, Scene Cuts & Pro Cinematography Controls
| Flag | Values / Behavior | Engine Module |
| :--- | :--- | :--- |
| **`--chart_animation`** | Synthesizes staggered **Bar, Line, Area, or Donut** charts from repo tokens when source charts are static | `CinematicChart` ([DataAndSynergyMotion.tsx](skills/code-to-motion/templates/DataAndSynergyMotion.tsx)) |
| **`--node_animation`** | Connected feature-synergy graph with cubic Bezier signal pulses, custom angle, and f-stop DOF focus | `SynergyNodeGraph` ([DataAndSynergyMotion.tsx](skills/code-to-motion/templates/DataAndSynergyMotion.tsx)) |
| **`--number_animation`** | Velocity-curved `tabular-nums` metric & currency count-up with settle pop for static counters | `AnimatedNumber` ([DataAndSynergyMotion.tsx](skills/code-to-motion/templates/DataAndSynergyMotion.tsx)) |
| **`--cut_scene`** | `mix` (tempo-varied rotation), `fade`, `ease_in`, `ease_out`, `stinger` (`stringer`), `whip_pan`, `zoom_through`, `iris`, `light_leak`, `match_cut`, `glitch_flash`, `glide` | `resolveCutScene` ([CinemaTransitions.tsx](skills/code-to-motion/templates/CinemaTransitions.tsx)) |
| **`--motion_curve`** | `smooth-cinematic` *(Default)*, `hermite-c1`, `ease-bicubic`, `expo-snap`, `smooth-sweep`, `constant`, `linear`, `spring-settled`, `custom(x1,y1,x2,y2)` | `evaluateMotionCurve` ([UnifiedPageCamera.tsx](skills/code-to-motion/templates/UnifiedPageCamera.tsx)) |
| **`--camera_angle`** / **`--camera_movement`** / **`--lens_focus`** / **`--camera_zoom`** / **`--duration`** | Real 3D angles (`frog-view`, `birds-eye`, `isometric`, `dutch-low`), camera rigs (`macro-oblique-drift`, `macro-frog-sweep`, `macro-dutch-glide`, `frog-to-front`, `orbit-arc`, `dolly-push`), aperture DOF (`f/1.4 - f/11`, `rack(...)`), logarithmic `perceptualZoom`, and dynamic WPM budgeting | [UnifiedPageCamera.tsx](skills/code-to-motion/templates/UnifiedPageCamera.tsx) + [audio_studio.py](skills/code-to-motion/scripts/audio_studio.py) |

### D. Enriched Camera, 6-Site Showcase & Runtime Modes (`--mode_name`)
List all 55 switches quickly with `uv run scripts/motion_catalog_lookup.py --list-modes`:

| Group | Selectable `--mode_name` Flags | Engine / Script |
| :--- | :--- | :--- |
| **50mm Tilt & Macro Dive** | `--tilt_shift_macro` *(default, alias `--tilt_zoom`, opt-out `--flat_focus`)*, `--macro_popup=center-card\|bottom-sheet`, `--smooth_camera` *(default)* | `UnifiedPageCamera`, `MacroZoomPopupStage` |
| **6-Site Showcases** | `--carousel_3d`, `--arc_fan=fan\|arc`, `--kinetic_text_fx=scramble\|roll3d\|diff`, `--morph_button`, `--border_beam`, `--liquid_card`, `--stacked_notifications`, `--bottom_sheet=peek\|half\|full`, `--glass_tabs`, `--chart_crosshair`, `--dock_magnify`, `--particle_globe`, `--edge_blur` | `MotionShowcasePrimitives.tsx` |
| **Typography & Outline Rigor** | `--kinetic_scrim` *(default: aspect-scaled typography, `lightSurface` daylight support, `scaleFactor`, 3-layer scrim without dark smudge blocks, baseline `clipPath`)*, `--outline_beam` *(default: outline-only beams + C1 spring click)* | `CinematicKineticText`, `MorphStateButton`, `BorderBeamCard`, `TouchEffectSurface` |
| **Hybrid GPU, Reuse & Brain** | `--hardware_gpu` *(aliases `--nvidia_gpu`, `--force_nvidia`; default on Windows hybrid laptops: `force_high_performance_gpu` + `UserGpuPreferences`)*, `--reuse_remotion` *(default)*, `--auto_cleanup` *(default, opt-out `--no_auto_cleanup`)*, `--session_brain` *(default: compact cached `.code-to-motion/brain.json`)*, `--preflight_ui_audit` *(default: static UI/UX bug scan in `ui-ux-preflight-audit.md`)*, `--reuse_skills` *(default: skips re-downloading existing local/global companion skills)* | [render_director.py](skills/code-to-motion/scripts/render_director.py), [session_brain.py](skills/code-to-motion/scripts/session_brain.py), [install.ps1](install.ps1) |

---

## 2. Exact-Source Parity, Session Brain & Preflight UI/UX Audit

1. **Strict 1:1 Source-Code Fidelity (Universal Anti-Generic-Box Invariant)**: Agents clone real feature JSX/TSX chrome (AppShell, sidebar/topbar, sub-nav, mobile dock), brand vector logos, CSS surface elevation (flat, glass, Neumorphic, brutalist), and bespoke charts/widgets verbatim, banning generic floating demo boxes over blurred lookalikes, and enforcing **Platform Chrome Isolation** so IDE/OS scenes keep their native look instead of adopting the target app's theme. Light Mode (`:root`) stages use video-calibrated borders (`1.5px #cbd5e1`), multi-layer cool-slate Neumorphic shadows, frosted daylight `DetentBottomSheet` scrims, and `StackingProductDeck` `preserveBrightness` so surfaces retain crisp separation after H.264 `yuv420p` encoding. Validated on stills via the **6-Point 1:1 Parity Gate** before MP4 rendering.
2. **Zero-Waste Fresh Session Protocol (`session_brain.py`)**:
   - **Kickoff (`init` -> `summary`)**: Extracts a compact `.code-to-motion/brain.json` (`schemaVersion: 2`: stack, CSS/shadow/font tokens, shallow routes, `uiArchitecture` 1:1 blueprint, Remotion discovery, existing local/global skills) and reuses it on repeat sessions via `repoFingerprint` (`CACHE HIT`).
   - **Preflight UI/UX Bug Diagnostics (`audit-ui`)**: Scans frontend JSX/TSX during preflight and outputs `.code-to-motion/ui-ux-preflight-audit.md` catching modal top-clipping, unprefixed dark overlays, native `<input type="date|time">` / raw `<select>`, missing `alt`, icon-only buttons lacking `aria-label`, and dead links.
   - **Reuse Existing Remotion & Local Companion Skills (`install.ps1` / `discover-skills`)**: Skips re-downloading companion skills already present in `.agents/skills`, `.claude/skills`, `.gemini/skills`, or global skill directories (`-ForceReinstall` to override), and reuses any workspace Remotion install without reinstalling.
   - **Copy Templates Directly (`copy-templates` + [template-api-cheatsheet.md](skills/code-to-motion/references/template-api-cheatsheet.md))**: Syncs templates via filesystem I/O so agents never burn tens of thousands of tokens reading raw TSX files.

---

## 3. Multi-Provider Voiceover, Persona Control & Compliance Safeguards

Every workflow locks voiceover backend, vocal delivery, data privacy mode, and compute target interactively before generating assets:

1. **Selectable Audio & Voiceover Backends ([audio_studio.py](skills/code-to-motion/scripts/audio_studio.py))**:
   - `--provider foley` (**Clean UI Micro-Foley Only**: crisp `tactile_click`, `soft_pop`, `glass_tick`, and `confirm_chime` synced frame-accurately to interactions with `enableMusic: false` and zero synthetic speech)
   - `--provider elevenlabs` (`ELEVENLABS_API_KEY`) / `--provider openai` (`OPENAI_API_KEY`, `gpt-4o-mini-tts`) / `--provider custom-wav` (human voiceover recording)
   - `--provider edge` (online Neural TTS with `WordBoundary` timestamps; verify natural pronunciation by ear before final render)
   - `--provider local` (`--local-tts-cmd` for offline Piper, Kokoro, Coqui, or local speech CLIs)
   - `--provider gemini --accept-gemini-tos` (strictly opt-in; defaults to `gemini-3.1-flash-tts-preview`, `gemini-2.5-flash-preview-tts`, and `gemini-3.8-flash-tts` at natural `1.000x` delivery such as `Aoede` / `Zephyr`, strips WAV/C2PA trailing chunks automatically, and mixes ducked ambient audio + synced UI micro-foley; unpaid Google AI Studio free tier allows human review/model training and is restricted in EEA, UK, and Switzerland, so paid Cloud Billing or alternate providers are recommended for commercial work)
   - **Studio CLI Subcommands**: `budget` (`--duration`, `--tempo`), `audition`, `build` (`--tight-pack`, `--cleanup-cache`), and `probe` (`ffprobe` / compact `--frame-format jpg` default proof extraction).
2. **Voice Persona Flags**: *(speech providers)* Configure `--gender female|male|neutral` and `--tone cheerful|energetic|calm|serious|warm` cleanly without leaking prompt text into spoken audio.
3. **Local-First Rendering, Hybrid dGPU Acceleration & Strictly Opt-In Cloud Template ([render_director.py](skills/code-to-motion/scripts/render_director.py))**:
   - Auto-detection discovers existing Remotion projects (`--reuse_remotion`), enforces dedicated dGPU on Windows hybrid laptops (`--gl=angle` + `--chromium-flags={"force_high_performance_gpu":true}` + `HKCU UserGpuPreferences`), or falls back safely to **Local CPU SwANGLE**, plus runs automatic zero-bloat cleanup (`--auto_cleanup`).
   - CLI Subcommands: `detect`, `render`, `set-gpu-pref`, `check-gpu`, `cleanup` (with opt-in `--purge-browser-cache`), and opt-in `dispatch-github`.
   - [github-render-workflow.yml](skills/code-to-motion/templates/github-render-workflow.yml) lives strictly as an **opt-in template** (never active by default under `.github/workflows/`). Using `--mode github` requires explicit `--confirm-github-tos` and workflow consent acknowledging GitHub AUP rules (`self-hosted` runners recommended for heavy recurring jobs).

### Empirical Benchmark (`benchmark-sample`: `1080x1920`, WebGL 3D + Spotlight UI)
| Environment | Concurrency & Pipeline | Measured Elapsed Time | Notes |
| :--- | :--- | :--- | :--- |
| **Local Dedicated GPU** (warm Chromium, 5.4s sample) | `--gl=angle --hardware-acceleration=if-possible --concurrency=3` | **`27.1s`** | **~7.5x faster** than 2-vCPU CI with zero cloud quota impact |
| **2-vCPU Linux SwANGLE Cloud Runner** (cold VM, 5.0s sample) | `--gl=swangle --hardware-acceleration=disable --concurrency=$(nproc)` | **`205s`** render step | Opt-in only; `self-hosted` recommended for heavy recurring jobs |

---

## 4. Repository Layout & Core Templates

| Path | Role |
| :--- | :--- |
| [SKILL.md](skills/code-to-motion/SKILL.md) | Master orchestrator specification, 6-gate pre-flight flow, and 7-stage execution playbook. |
| [`scripts/`](skills/code-to-motion/scripts) | [session_brain.py](skills/code-to-motion/scripts/session_brain.py) (`init`, `summary`, `audit-ui`, `discover-skills`, `copy-templates`), [audio_studio.py](skills/code-to-motion/scripts/audio_studio.py) (`budget`, `audition`, `build` incl. adaptive `bpmSegments`, `probe`), [render_director.py](skills/code-to-motion/scripts/render_director.py) (`detect`, `render`, `set-gpu-pref`, `check-gpu`, `cleanup`, `dispatch-github`), and [motion_catalog_lookup.py](skills/code-to-motion/scripts/motion_catalog_lookup.py) (`--list-modes`, `--query`). |
| [`templates/`](skills/code-to-motion/templates) | Reusable Remotion 4.x templates: [UnifiedPageCamera.tsx](skills/code-to-motion/templates/UnifiedPageCamera.tsx), [Mobile3DMockup.tsx](skills/code-to-motion/templates/Mobile3DMockup.tsx) (plus legacy alias [IPhone3DMockup.tsx](skills/code-to-motion/templates/IPhone3DMockup.tsx)), [ScrollPopupSelect.tsx](skills/code-to-motion/templates/ScrollPopupSelect.tsx), [TouchEffectSurface.tsx](skills/code-to-motion/templates/TouchEffectSurface.tsx), [CursorSpotOverlay.tsx](skills/code-to-motion/templates/CursorSpotOverlay.tsx), [SlideAndStackChoreography.tsx](skills/code-to-motion/templates/SlideAndStackChoreography.tsx), [MobileContextSwitcher.tsx](skills/code-to-motion/templates/MobileContextSwitcher.tsx), [Gallery3DMotion.tsx](skills/code-to-motion/templates/Gallery3DMotion.tsx), [DataAndSynergyMotion.tsx](skills/code-to-motion/templates/DataAndSynergyMotion.tsx), [MotionShowcasePrimitives.tsx](skills/code-to-motion/templates/MotionShowcasePrimitives.tsx), [PrivacyBlurMask.tsx](skills/code-to-motion/templates/PrivacyBlurMask.tsx), [CinemaTransitions.tsx](skills/code-to-motion/templates/CinemaTransitions.tsx), [CinematicKineticText.tsx](skills/code-to-motion/templates/CinematicKineticText.tsx), [SyncedCaptionOverlay.tsx](skills/code-to-motion/templates/SyncedCaptionOverlay.tsx), [remotion.config.ts](skills/code-to-motion/templates/remotion.config.ts), [storyboard.example.json](skills/code-to-motion/templates/storyboard.example.json), and opt-in [github-render-workflow.yml](skills/code-to-motion/templates/github-render-workflow.yml). |
| [`references/`](skills/code-to-motion/references) | Deep documentation: [template-api-cheatsheet.md](skills/code-to-motion/references/template-api-cheatsheet.md), [codebase-audit-and-prompt-templates.md](skills/code-to-motion/references/codebase-audit-and-prompt-templates.md), [mode-effectiveness-and-styling-guide.md](skills/code-to-motion/references/mode-effectiveness-and-styling-guide.md), [motion-cinematography-engine.md](skills/code-to-motion/references/motion-cinematography-engine.md), [motion-reference-atlas.md](skills/code-to-motion/references/motion-reference-atlas.md), [six-site-styling-and-motion-dissection.md](skills/code-to-motion/references/six-site-styling-and-motion-dissection.md), [subframe-motion-deep-dissection.md](skills/code-to-motion/references/subframe-motion-deep-dissection.md), and [companion-skills-and-credits.md](skills/code-to-motion/references/companion-skills-and-credits.md). |
| [`benchmark-sample/`](benchmark-sample) | Standalone minimal Remotion project used for empirical local GPU vs CPU SwANGLE timing. |
| [`promo-video/`](promo-video) | Reference promo workspace showcasing the engine templates. |

---

## 5. Bundled Companion Skills (`skills/`)

Installing from this repository equips `code-to-motion` alongside 18 open-source companion skills (19 skills total across `remotion-*`, `marketing-psychology`, `marketing-ideas`, `copywriting`, `product-marketing`, `antislop*`, `writing-plans`, `verification-before-completion`, and `uv`). The installer automatically skips companion skills that already exist in your local repo or global skill directory (`-RepoDir` / `--repo-dir`, override with `-ForceReinstall` / `--force-reinstall`, or pass `-CoreOnly` / `--core-only`). Full attributions live in [companion-skills-and-credits.md](skills/code-to-motion/references/companion-skills-and-credits.md).

---

## 6. Installation & Quick Start

### Windows (PowerShell)
```powershell
git clone https://github.com/velolynx-id/code-to-motion.git
cd code-to-motion
.\install.ps1 -Target antigravity -RepoDir <your-app-repo>   # skips already-installed companion skills; add -CoreOnly or -ForceReinstall as needed
```

### macOS / Linux
```bash
git clone https://github.com/velolynx-id/code-to-motion.git
cd code-to-motion
chmod +x install.sh
./install.sh --target antigravity --repo-dir <your-app-repo>   # skips already-installed companion skills; add --core-only or --force-reinstall as needed
```

### Example Prompts
```text
Use code-to-motion --promo --regular_mode --landscape --data=mock+censored --tilt_shift_macro --macro_popup=center-card --border_beam --morph_button --cut_scene=mix --duration=45s
Use code-to-motion --explainer --regular_mode --carousel_3d --chart_crosshair --kinetic_text_fx=scramble --node_animation --chart_animation --3D_galery_motion
Use code-to-motion --tutorial --slow_mode --caption --data=censored --bottom_sheet=half --glass_tabs --dock_magnify --scroll_pop_up --cursor_spot --swipe_use_button
```

### Prerequisites
- Node.js 20+ (`npx remotion`)
- [`uv`](https://docs.astral.sh/uv/) + `ffmpeg` / `ffprobe`
- Voiceover backend of choice (`--provider edge` with zero API key required, `ELEVENLABS_API_KEY`, `OPENAI_API_KEY`, local TTS binary such as Piper/Kokoro, pre-recorded `.wav` files, or opt-in `GEMINI_API_KEY`)

---

## 7. Developer Info

| Field | Details |
| :--- | :--- |
| **Developer** | Budi Cahyadi |
| **Organization** | Velolynx |
| **LinkedIn** | [linkedin.com/in/budi-cahyadi-74129b29a](https://www.linkedin.com/in/budi-cahyadi-74129b29a) |
| **Threads** | [@boo.dhie](https://www.threads.com/@boo.dhie) |

---

## 8. Support & Contributions

If `code-to-motion` helps you ship product demos, explainers, or onboarding videos faster, you can support ongoing maintenance and open-source motion templates:

- **Traktir Segelas Cendol (Trakteer)**: [https://teer.id/velolynx](https://teer.id/velolynx)
- **GitHub Stars & Pull Requests**: Star the repository and share motion presets or issues at [github.com/velolynx-id/code-to-motion](https://github.com/velolynx-id/code-to-motion)

---

## 9. License

Released under the [MIT License](LICENSE).

---

## 10. Contributing

`code-to-motion` is currently in **Public Beta (`v1.0.0-beta`)**. Contributions of all sizes are welcome:
1. Fork the repository and create a topic branch (`feat/...` or `fix/...`).
2. Keep custom UI/motion showcase components grounded in real source-code parity, zero emojis, and clean TypeScript (`npx tsc --noEmit`).
3. Verify visual changes on both `1920x1080` (`--landscape`) and `1080x1920` (`--portrait`), then open a Pull Request or Issue with screenshots.
