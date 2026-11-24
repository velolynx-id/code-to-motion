# `code-to-motion` (Motion From Your Code)

Turn live **React, Next.js, Tailwind CSS, and Vanilla CSS** repositories into studio-grade MP4 videos for **product launches**, **feature explainers**, and **step-by-step interactive user tutorials**, powered by Remotion 4.x, real WebGL 3D mobile mockups, tactile/chart/node/3D gallery motion templates, multi-provider `1.000x` voiceover (`ElevenLabs`, `OpenAI`, `Local Offline TTS`, custom audio, or opt-in `Gemini`), and safe **local GPU/CPU rendering** (with strictly opt-in cloud workflow templates).

Instead of recording fragile screen captures or sketching CSS-only placeholder boxes, `code-to-motion` inspects actual application JSX/TSX trees, exact design tokens, modals, forms, and workflows directly from source code with a **token-efficient 4-step audit** and compiles deterministic TSX compositions with high-fidelity UI parity.

---

## 1. Interactive Mode Switches & Effectiveness Guide

Use **`--flags`** directly in Antigravity (`agy`) or any AI coding CLI (`Use code-to-motion --promo --regular_mode --context --landscape`), or omit flags to choose interactively via the 5-gate `ask_question` pre-flight prompt. Leading `/` prefixes are avoided because `/` triggers Antigravity's built-in slash-command menu.

### A. Story, Tempo & Presentation Modes
| Switch | Behavior & Config | Best Use Case |
| :--- | :--- | :--- |
| **`--promo`** *(Default)* | `Pain hook -> live feature payoff -> CTA outro` | Launch promos, reels, conversion campaigns. |
| **`--explainer`** | Architecture, rules, node synergy, animated charts, and verified KPIs | Explaining complex workflows and system integrations clearly. |
| **`--tutorial`** | Click-by-click live app navigation (`CursorSpotOverlay`, `ScrollPopupSelect`, `Mobile3DMockup`) | Customer onboarding SOPs and support-ticket reduction. |
| **`--extream_mode`** *(alias `--extreme_mode`)* | **142 BPM / ~155 WPM / 10f tight cuts** / `expo-snap` / CTA-first kinetic punch | Tight paid ad slots requiring rapid hook-to-CTA velocity. |
| **`--regular_mode`** *(Default)* | **120 BPM / ~130 WPM / 16f cuts** / `ease-bicubic` | Compact marketing videos balancing hooks, UI proof, and CTA. |
| **`--slow_mode`** | **96 BPM / ~108 WPM / 22f gentle transitions** / `hermite-c1` / longer readable holds | Step-by-step instructional tutorials and technical explainers. |
| **`--context`** *(Default)* vs **`--caption`** | Strategic Title-Case Sans + Display Headline lockups vs word-synced active captions | Sound-on editorial polish (`--context`) vs mute-feed retention (`--caption`). |
| **`--portrait`** vs **`--landscape`** | `1080x1920` macro (`1.24x - 1.78x`) vs `1920x1080` widescreen (`1.04x - 1.30x`) | Vertical social feeds vs landing hero embeds, docs, and YouTube. |

### B. Highlight, Touch, Pointer, Gesture & 3D Gallery Modes
| Switch | Mechanism & Component | Effectiveness & Best Fit |
| :--- | :--- | :--- |
| **`--highlight-inplace`** / **`--popup`** / **`--annotated`** | `FocusRegion` / `FocusCard3D` with configurable `annotationFontSize` & optical aperture bokeh | Keeps DOM orientation (`inplace`) or magnifies dense cards/callouts (`popup`/`annotated`). |
| **`--scroll_pop_up`** | `ScrollPopupSelect` open -> curve-eased list scroll -> selection lock -> rack focus pull | Essential for forms, plan selectors, role menus, and filters. |
| **`--touch_mode_effect`** | `TouchEffectSurface`: combines `codebase` press, `--tacticle_touch`/`--tactile_touch`, `--pudding_touch`, `--water_ripple`, `--highlighted_animated_prismatic_line`, and `--back_glow` | Makes UI interactions feel physically alive and faithful to production CSS states. |
| **`--cursor_spot`** | `CursorSpotOverlay`: curve-eased pointer glide + ambient spotlight + synced click bursts | Clarifies click paths in interactive tutorials and workflow demos. |
| **`--slide_animation`** | `SlideFocusDeck`: camera slide paired with `--lens_focus` DOF blur, 3D tilt, and popup settle | Smooth multi-step screen switches inside one shared viewport. |
| **`--stacking_content`** | `StackingProductDeck`: Z-depth fanned product/SKU/tier cards cycling cleanly to front focus | Multi-product catalog showcases, pricing plans, or feature packs. |
| **`--swipe_action`** / **`--swipe_use_button`** | `MobileContextSwitcher`: horizontal finger-swipe trail vs depressed `TouchEffectSurface` buttons | Mobile feature previews inside WebGL `Mobile3DMockup` (`--portrait` & `--landscape`). |
| **`--3D_galery_motion`** *(alias `--3D_gallery_motion`)* | `Gallery3DMotion`: context-adaptive radial explode & 3D flying orbital icons around any product core with depth-sorted bokeh | Feature summaries and ecosystem overviews tailored cleanly to any codebase domain. |

### C. Data Synthesis, Scene Cuts & Pro Cinematography Controls
| Flag | Values / Behavior | Component |
| :--- | :--- | :--- |
| **`--chart_animation`** | Synthesizes staggered **Bar, Line, Area, or Donut** charts in codebase tokens when source charts are static | `CinematicChart` ([DataAndSynergyMotion.tsx](skills/code-to-motion/templates/DataAndSynergyMotion.tsx)) |
| **`--node_animation`** | Connected feature-synergy graph with cubic Bezier signal pulses, custom angle, and f-stop focus isolation | `SynergyNodeGraph` ([DataAndSynergyMotion.tsx](skills/code-to-motion/templates/DataAndSynergyMotion.tsx)) |
| **`--number_animation`** | Velocity-curved `tabular-nums` metric & currency count-up with settle pop when UI counters are static | `AnimatedNumber` ([DataAndSynergyMotion.tsx](skills/code-to-motion/templates/DataAndSynergyMotion.tsx)) |
| **`--cut_scene`** | `mix` (tempo-matched rotation), `fade`, `ease_in`, `ease_out`, `stinger` (`stringer`), `whip_pan`, `zoom_through`, `iris`, `light_leak`, `match_cut`, `glitch_flash`, `glide` | `resolveCutScene` ([CinemaTransitions.tsx](skills/code-to-motion/templates/CinemaTransitions.tsx)) |
| **`--motion_curve`** | `hermite-c1`, `ease-bicubic`, `expo-snap`, `smooth-sweep`, `constant`, `linear`, `spring-settled`, `custom(x1,y1,x2,y2)` | `evaluateMotionCurve` ([UnifiedPageCamera.tsx](skills/code-to-motion/templates/UnifiedPageCamera.tsx)) |
| **`--camera_angle`** / **`--camera_movement`** / **`--lens_focus`** / **`--camera_zoom`** / **`--duration`** | Real 3D angles (`frog-view`, `birds-eye`, `isometric`, `dutch-low`), film camera rigs (`frog-to-front`, `orbit-arc`, `dolly-push`), real aperture DOF (`f/1.4 - f/11`, `rack(...)`), logarithmic `perceptualZoom`, and dynamic WPM budgeting | [UnifiedPageCamera.tsx](skills/code-to-motion/templates/UnifiedPageCamera.tsx) + [audio_studio.py](skills/code-to-motion/scripts/audio_studio.py) |

---

## 2. Exact-Source Parity & Token-Efficient Codebase Audit

1. **Exact JSX + Styling Extraction**: Agents inspect real component trees, labels, table structures, validation states, and CSS classes verbatim rather than reading CSS color tokens alone and inventing generic UI boxes.
2. **4-Step Token Budget Discipline**: Audits start with shallow route/manifest listing (or `graphify query`), narrow via targeted `rg` symbol searches, read only matched lines inside bounded line windows (never lockfiles or build folders), and compile straight into `theme.ts` and deterministic TSX scenes.

---

## 3. Multi-Provider Voiceover & Compliance Safeguards

Before generating voiceover audio or cloud jobs, the workflow confirms user intent and ToS compliance explicitly:

1. **Selectable TTS Providers (`scripts/audio_studio.py`)**:
   - `--provider elevenlabs` (`ELEVENLABS_API_KEY`)
   - `--provider openai` (`OPENAI_API_KEY`, `gpt-4o-mini-tts` with tone instructions)
   - `--provider local` (`--local-tts-cmd` for offline Piper, Kokoro, Coqui, or system speech tools)
   - `--provider custom-wav` (mix pre-recorded human audio directly with adaptive music + SFX + vocal ducking)
   - `--provider gemini --accept-gemini-tos` (strictly opt-in; unpaid Google AI Studio free tier allows human review/model training on inputs and is restricted in EEA, UK, and Switzerland, so paid Cloud Billing or alternate providers are recommended for proprietary/commercial production; includes automatic WAV/C2PA header stripping).
2. **Voice Persona Control**: Supports `--gender female|male|neutral` and `--tone cheerful|energetic|calm|serious|warm` (never forcing Gemini 2.5 preview models to read verbose direction text aloud).
3. **Safe Local Rendering & Strictly Opt-In Cloud Template (`scripts/render_director.py`)**:
   - Hardware detection always defaults to **Local GPU** (ANGLE + hardware encode) or safe low-RAM **Local CPU SwANGLE**.
   - [github-render-workflow.yml](skills/code-to-motion/templates/github-render-workflow.yml) is stored strictly as an **opt-in template** (never active by default in `.github/workflows/`). Running `--mode github` requires explicit `--confirm-github-tos` and workflow consent (`confirm_aup_compliance=true`) so users understand GitHub Acceptable Use Policy restrictions against heavy non-CI/CD video rendering on shared runners (`self-hosted` runners recommended for heavy recurring cloud renders).

### Empirical Benchmark (`benchmark-sample`: `1080x1920`, WebGL 3D + Spotlight UI)
| Environment | Concurrency & Pipeline | Measured Elapsed Time | Notes |
| :--- | :--- | :--- | :--- |
| **Local NVIDIA GTX 1650 Ti** (warm Chromium, 5.4s sample) | `--gl=angle --hardware-acceleration=if-possible --concurrency=3` | **`27.1s`** | **~7.5x faster** than 2-vCPU CI with zero cloud quota impact |
| **2-vCPU Linux SwANGLE Cloud Runner** (cold VM, 5.0s sample) | `--gl=swangle --hardware-acceleration=disable --concurrency=$(nproc)` | **`205s`** render step | Opt-in only; `self-hosted` recommended for heavy recurring jobs |

See [`benchmark-sample/`](benchmark-sample) and [`promo-video/`](promo-video) for complete runnable Remotion workspaces.

---

## 4. Bundled Companion Skills (`skills/`)

Installing from this repository equips `code-to-motion` alongside 18 open-source companion skills (`remotion-*`, `marketing-psychology`, `marketing-ideas`, `copywriting`, `product-marketing`, `antislop*`, `writing-plans`, `verification-before-completion`, `uv`). See [companion-skills-and-credits.md](skills/code-to-motion/references/companion-skills-and-credits.md).

---

## 5. Installation & Quick Start

### Windows (PowerShell)
```powershell
git clone https://github.com/velolynx-id/code-to-motion.git
cd code-to-motion
.\install.ps1 -Target antigravity   # or claude | codex | gemini | all
```

### macOS / Linux
```bash
git clone https://github.com/velolynx-id/code-to-motion.git
cd code-to-motion
chmod +x install.sh
./install.sh --target antigravity   # or claude | codex | gemini | all
```

### Prerequisites
- Node.js 20+ (`npx remotion`)
- [`uv`](https://docs.astral.sh/uv/) + `ffmpeg`/`ffprobe`
- Voiceover backend of choice (`ELEVENLABS_API_KEY`, `OPENAI_API_KEY`, local TTS binary such as Piper/Kokoro, pre-recorded `.wav` files, or opt-in `GEMINI_API_KEY`)

### License
MIT
