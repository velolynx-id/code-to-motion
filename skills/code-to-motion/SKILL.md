---
name: code-to-motion
description: >-
  Motion From Your Code: transforms any React, Next.js, Tailwind CSS, CSS, or mobile codebase into
  studio-grade product marketing videos, interactive feature explainers, and step-by-step usage
  tutorial motion videos using Remotion, real WebGL 3D mobile mockups, tactile/interaction/chart/node/3D
  gallery motion templates, multi-provider TTS voiceover (ElevenLabs, OpenAI, Local, or opt-in Gemini),
  and local GPU/CPU or explicitly consented cloud rendering.
---

# Code-to-Motion (Motion From Your Code)

Turn your actual application codebase (`React`, `Next.js`, `Tailwind CSS`, `Vanilla CSS`) into crisp, authentic motion videos across three core purposes and three calibrated tempos:
1. **`--promo`** (**Promotional & Launch**): `Pain hook -> live feature payoff -> CTA outro`.
2. **`--explainer`** (**Interactive Feature Explainer**): Explains underlying logic, connected feature synergy, animated metrics, and verified KPIs behind live UI controls.
3. **`--tutorial`** (**Step-by-Step User Usage Tutorial & Onboarding SOP**): Click-by-click guidance across authentic screens (selectors, validation, mobile swipe/button flows, checkout on 3D mobile hardware, onboarding checklists).

Zero generic top scene badges, zero robotic TTS, zero CSS-only hallucinated mockups, zero silent ToS/AUP bypasses, and zero hardcoded brand themes.

---

## Selectable Modes & Antigravity-Safe `--flag` Syntax

> **Antigravity (`agy`) / IDE Note**: Do NOT use leading `/` before mode names (such as `/context` or `/promo`) when prompting in Antigravity, because `/` opens the IDE slash-command menu. Always pass **`--flags`** (`--promo --regular_mode --tilt_shift_macro --data=mock --landscape`), inspect all switches via `uv run scripts/motion_catalog_lookup.py --list-modes`, or omit flags to choose interactively via `ask_question`. Typo/shorthand aliases (`--camera_angel`, `--tacticle_touch`, `--3D_gallery_motion`, `--extreme_mode`, `--stringer`, `--tilt_zoom`, `--privacy_blur`) are accepted cleanly.

### A. Story, Pacing & Text Modes
| Dimension | Flag Switch | Effectiveness & Best Use Case | Engine / Reference |
| :--- | :--- | :--- | :--- |
| **Purpose** | **`--promo`** *(Default)* | **Promotional & Launch**: `Pain hook -> live payoff -> CTA`. Fast social conversion and launch buzz. | [references/codebase-audit-and-prompt-templates.md](references/codebase-audit-and-prompt-templates.md) |
| **Purpose** | **`--explainer`** | **Interactive Feature Explainer**: Visualizes live architecture, node synergy, animated charts, and business rules. | [references/codebase-audit-and-prompt-templates.md](references/codebase-audit-and-prompt-templates.md) |
| **Purpose** | **`--tutorial`** | **Step-by-Step Usage Tutorial**: Guided click-by-click walkthrough across live app routes and mobile flows. | [references/codebase-audit-and-prompt-templates.md](references/codebase-audit-and-prompt-templates.md) |
| **Tempo** | **`--extream_mode`** *(or `--extreme_mode`)* | **High-BPM Kinetic Ads (142 BPM / ~155 WPM / 10f cuts)**: Dense scroll-stopping motion putting CTA front and center. | `resolveTempoPreset` in [templates/UnifiedPageCamera.tsx](templates/UnifiedPageCamera.tsx) |
| **Tempo** | **`--regular_mode`** *(Default)* | **Compact Marketing (120 BPM / ~130 WPM / 16f cuts)**: Balanced hook, payoff showcase, and clear CTA. | `resolveTempoPreset` in [templates/UnifiedPageCamera.tsx](templates/UnifiedPageCamera.tsx) |
| **Tempo** | **`--slow_mode`** | **Tutorial & Explainer Breathing Room (96 BPM / ~108 WPM / 22f cuts)**: Unhurried hold beats for learning complex workflows. | `resolveTempoPreset` in [templates/UnifiedPageCamera.tsx](templates/UnifiedPageCamera.tsx) |
| **Voice & Text** | **`--context`** *(Default)* | Studio VO (`1.000x`) + **Proportional Sans Context Lockups** summarizing strategic value instead of repeating speech. | [templates/CinematicKineticText.tsx](templates/CinematicKineticText.tsx) |
| **Voice & Text** | **`--caption`** | Studio VO (`1.000x`) + **Active-Word Synced Captions** from `audioManifest` for mute autoplay feeds and learners. | [templates/SyncedCaptionOverlay.tsx](templates/SyncedCaptionOverlay.tsx) |
| **Aspect** | **`--portrait`** | `1080x1920` macro close-up (`1.24x - 1.78x`) + centered WebGL `Mobile3DMockup` for TikTok, Reels, Shorts. | [templates/UnifiedPageCamera.tsx](templates/UnifiedPageCamera.tsx) + [templates/Mobile3DMockup.tsx](templates/Mobile3DMockup.tsx) |
| **Aspect** | **`--landscape`** | `1920x1080` widescreen stage (`1.04x - 1.30x`) + asymmetric `Mobile3DMockup` split for YouTube, docs, landing heroes. | [templates/UnifiedPageCamera.tsx](templates/UnifiedPageCamera.tsx) + [templates/Mobile3DMockup.tsx](templates/Mobile3DMockup.tsx) |
| **Data Privacy** | **`--data=real` \| `--data=mock` *(Default)* \| `--data=censored` \| `--data=mock+censored`** | Controls whether rendered screens display authentic app records, neutral mock labels, `PrivacyBlurMask` optical blur shields on sensitive fields, or mock + blur combined. | [templates/PrivacyBlurMask.tsx](templates/PrivacyBlurMask.tsx) |

### B. Highlight, Interaction, Gesture, Data & 3D Gallery Modes
| Dimension | Flag Switch | Behavior & Component | Engine / Reference |
| :--- | :--- | :--- | :--- |
| **Highlight** | **`--highlight-inplace`** *(Default)* | Pops focused DOM card forward (`1.06 - 1.09x`) with halo & `RimSweep` while siblings dim/blur per active `--lens_focus`. | `FocusRegion` in [templates/UnifiedPageCamera.tsx](templates/UnifiedPageCamera.tsx) |
| **Highlight** | **`--highlight-popup`** | Detached enlarged `FocusCard3D` centers over blurred UI backdrop for dense rows or alerts. | `FocusCard3D` in [templates/UnifiedPageCamera.tsx](templates/UnifiedPageCamera.tsx) |
| **Highlight** | **`--highlight-annotated`** | `FocusCard3D` with configurable-size `annotationLabel` docked onto card perimeter (never floating screen badges). | `FocusCard3D` in [templates/UnifiedPageCamera.tsx](templates/UnifiedPageCamera.tsx) |
| **Dropdown** | **`--scroll_pop_up`** | Combine with highlights for `<select>` / filter drawers: tap -> scroll list -> lock -> coordinated camera & lens rack focus. | [templates/ScrollPopupSelect.tsx](templates/ScrollPopupSelect.tsx) |
| **Touch Surface** | **`--touch_mode_effect=<list>`** | Applies `codebase` (repo tactile press), `--tacticle_touch`/`--tactile_touch`, `--pudding_touch`, `--water_ripple`, `--highlighted_animated_prismatic_line`, or `--back_glow` dynamically. | `TouchEffectSurface` in [templates/TouchEffectSurface.tsx](templates/TouchEffectSurface.tsx) |
| **Click Pointer** | **`--cursor_spot`** | Precision cursor glide with radial spotlight & click tap pulse synced to the active `--touch_mode_effect`. | `CursorSpotOverlay` in [templates/CursorSpotOverlay.tsx](templates/CursorSpotOverlay.tsx) |
| **Slide / Stack** | **`--slide_animation`** | Directional slide transition blending camera movement, optical `--lens_focus` blur, 3D tilt, and popup settle. | `SlideFocusDeck` in [templates/SlideAndStackChoreography.tsx](templates/SlideAndStackChoreography.tsx) |
| **Multi-Product** | **`--stacking_content`** | 3D Z-depth fanned card stack cycling smoothly through multiple products, plans, or modules. | `StackingProductDeck` in [templates/SlideAndStackChoreography.tsx](templates/SlideAndStackChoreography.tsx) |
| **Mobile Context** | **`--swipe_action`** / **`--swipe_use_button`** | Switches mobile UI context panels via simulated touch-swipe trail (`--swipe_action`) or pressed tactile buttons (`--swipe_use_button`). | `MobileContextSwitcher` in [templates/MobileContextSwitcher.tsx](templates/MobileContextSwitcher.tsx) |
| **3D Gallery** | **`--3D_galery_motion`** *(alias `--3D_gallery_motion`)* | General-purpose, context-adaptive 3D radial explode & flying orbit of feature icons around any brand/product center with aperture bokeh. | `Gallery3DMotion` in [templates/Gallery3DMotion.tsx](templates/Gallery3DMotion.tsx) |
| **Charts** | **`--chart_animation`** | Synthesizes cinematic animated Bar, Line, Area, or Donut charts from repo tokens when codebase charts are static. | `CinematicChart` in [templates/DataAndSynergyMotion.tsx](templates/DataAndSynergyMotion.tsx) |
| **Synergy Graph** | **`--node_animation`** | Visualizes interconnected feature synergy with flowing Bezier data pulses, `--camera_angle`, and `--lens_focus` node isolation. | `SynergyNodeGraph` in [templates/DataAndSynergyMotion.tsx](templates/DataAndSynergyMotion.tsx) |
| **Counters** | **`--number_animation`** | Lively `tabular-nums` currency/percent/metric count-up with velocity curve easing and settle pop when UI numbers are static. | `AnimatedNumber` in [templates/DataAndSynergyMotion.tsx](templates/DataAndSynergyMotion.tsx) |

### C. Scene Cuts, Pro Cinematography & Duration Budget
| Flag | Supported Values / Presets | Engineering Behavior | Engine / Reference |
| :--- | :--- | :--- | :--- |
| **`--cut_scene=<mode>`** | `mix` (tempo-varied mix), `fade`, `ease_in`, `ease_out`, `stinger` (alias `stringer`), `whip_pan`, `zoom_through`, `iris`, `light_leak`, `match_cut`, `glitch_flash`, `glide` | Resolves `@remotion/transitions` presentations (`resolveCutScene`). Combine `--cut_scene=mix` to mix cuts cleanly per scene transition. | `resolveCutScene` in [templates/CinemaTransitions.tsx](templates/CinemaTransitions.tsx) |
| **`--motion_curve=<preset>`** | `smooth-cinematic` *(Default)*, `hermite-c1`, `ease-bicubic`, `expo-snap`, `smooth-sweep`, `constant`, `linear`, `spring-settled`, `custom(x1,y1,x2,y2)` | Continuous C1 log-space Hermite splines with zero interior velocity hitches. `smooth-cinematic` is active by default. | `evaluateMotionCurve` in [templates/UnifiedPageCamera.tsx](templates/UnifiedPageCamera.tsx) |
| **`--camera_angle=<preset>`** | `eye-level`, `frog-view`, `birds-eye`, `isometric`, `dutch-low`, `three-quarter`, `custom(rx,ry,rz,persp)` *(alias `--camera_angel`)* | Real 3D camera projection angle & perspective focal depth. | `resolveCameraAngle` in [templates/UnifiedPageCamera.tsx](templates/UnifiedPageCamera.tsx) |
| **`--lens_focus=<f-stop>`** | `f/1.4`, `f/1.8`, `f/2.0` *(Default)*, `f/2.8`, `f/4.0`, `f/5.6`, `f/8.0`, `f/11`, `rack(f1.8->f5.6)` | Optical aperture lens blur scaling Circle-of-Confusion bokeh, dim, and vignette. `f/2.0` optical lens blur is active by default (`opt-out` via `f/11`). | `resolveLensFocus` in [templates/UnifiedPageCamera.tsx](templates/UnifiedPageCamera.tsx) |
| **`--camera_movement=<rig>`** | `frog-to-front`, `bird-to-eye`, `dolly-push`, `dolly-pull`, `truck-pan`, `orbit-arc`, `pedestal-rise`, `pedestal-drop`, `steadicam-float`, `macro-oblique-drift`, `macro-frog-sweep`, `macro-dutch-glide` | Generates multi-knot camera paths automatically. Dynamic 50mm macro camera movement with continuous X/Y/Z rotational drift is active across UI shots. | `buildCameraMovementPath` in [templates/UnifiedPageCamera.tsx](templates/UnifiedPageCamera.tsx) |
| **`--camera_zoom=<preset>`** | `macro-tight`, `medium-punch`, `subtle-breathe`, `custom(start,peak)` | Logarithmic `perceptualZoom` (`true` by default) paired cleanly with active `--motion_curve`. | `UnifiedPageCamera` (`perceptualZoom`) |
| **`--duration=<sec>`** | `15s`, `30s`, `45s`, `60s`, `90s`, `<N>s` | Runs `audio_studio.py budget --duration <N>s --tempo <preset>` for exact frame & word budgeting. | `budget` in [scripts/audio_studio.py](scripts/audio_studio.py) |

### D. Enriched Camera, 6-Site Showcase & Runtime Modes (`--mode_name`)
All skill revisions and 6-site reference primitives are directly selectable as `--mode_name` flags (inspect full catalog via `uv run scripts/motion_catalog_lookup.py --list-modes`):

| Flag (`--mode_name`) | Aliases / Values | Default | Behavior & Component / Script |
| :--- | :--- | :--- | :--- |
| **`--tilt_shift_macro`** | `--tilt_zoom`, `--tilt_shift`, `--macro_tilt` (opt-out: `--flat_focus`) | **On** | 50mm edge-to-edge macro framing (`fullBleedMacro`) + diagonal 2-layer `tiltShiftDof` bokeh in `UnifiedPageCamera`. |
| **`--macro_popup`** | `--popup_macro` (`center-card` \| `bottom-sheet`) | Opt-in | Two-beat macro dive -> shallow-DoF background dim -> elevated 3D pop-up card or sheet (`MacroZoomPopupStage`). |
| **`--smooth_camera`** | `--smooth_cinematic` | **On** | Forces `smooth-cinematic` C1 Hermite splines and logarithmic `perceptualZoom` (`UnifiedPageCamera`). |
| **`--carousel_3d`** | `--3d_carousel`, `--orbit_ring` | Opt-in | 3D cylindrical rotating showcase ring with spotlight scaling (`Carousel3DRing`). |
| **`--arc_fan`** | `--fan_deck`, `--arc_carousel` (`fan` \| `arc`) | Opt-in | Radial arc carousel or fanned 3D deck with dot indicators (`ArcFanShowcase`). |
| **`--kinetic_text_fx`** | `--kinetic_fx`, `--text_scramble` (`scramble` \| `roll3d` \| `diff`) | Opt-in | Deterministic hash scramble, 3D char roll, or animated diff strikethrough (`KineticTextFX`). |
| **`--morph_button`** | `--glow_button`, `--state_button` | Opt-in | Idle -> press -> spinner -> check state pill with outline-only SVG beam (`MorphStateButton`). |
| **`--border_beam`** | `--beam_card` | Opt-in | Orbiting conic perimeter beam isolated strictly to card border outline (`BorderBeamCard`). |
| **`--liquid_card`** | `--slosh_card`, `--liquid_metric` | Opt-in | KPI metric card filled by dual-frequency animated SVG waves (`LiquidMetricCard`). |
| **`--stacked_notifications`** | `--notification_deck`, `--stacked_toasts` | Opt-in | Stacked toast/audit deck springing open into spaced rows (`StackedPopupDeck`). |
| **`--bottom_sheet`** | `--snap_sheet`, `--detent_sheet` (`peek` \| `half` \| `full`) | Opt-in | Multi-detent mobile sheet with blurred backdrop (`DetentBottomSheet`). |
| **`--glass_tabs`** | `--fluid_tabs`, `--refractive_tabs` | Opt-in | Velocity-squashing refractive glass tab capsule with rim glint (`RefractiveGlassTabs`). |
| **`--chart_crosshair`** | `--scrub_chart` | Opt-in | Interactive-style scrubbed telemetry chart with dashed guide (`ChartCrosshairLens`). |
| **`--dock_magnify`** | `--magnifying_dock`, `--gravity_dock` | Opt-in | Proximity-magnifying horizontal icon dock (`TactileGravityDock`). |
| **`--particle_globe`** | `--point_globe` | Opt-in | Fibonacci sphere point-cloud 3D SVG ambient backdrop (`ParticleGlobeStage`). |
| **`--edge_blur`** | `--soft_edge_blur` | Opt-in | Multi-layer edge blur for scrolling lists (`ProgressiveEdgeBlur`; avoid over 3D phones/popups). |
| **`--kinetic_scrim`** | `--visibility_scrim`, `--clipped_kinetic` | **On** | Aspect-proportional kinetic sizing, 3-layer scrim, and baseline-only `clipPath` (`CinematicKineticText`). |
| **`--outline_beam`** | `--outline_only_beam` | **On** | Isolates beams strictly to outlines with C1 spring click physics (`MorphStateButton`/`BorderBeamCard`/`TouchEffectSurface`). |
| **`--nvidia_gpu`** | `--force_nvidia` | **On (Win)** | Forces Windows hybrid NVIDIA dGPU via `force_high_performance_gpu` + `UserGpuPreferences` (`render_director.py`). |
| **`--reuse_remotion`** | `--no_reinstall` | **On** | Reuses existing workspace Remotion install and cached Chromium without reinstalling (`render_director.py`). |
| **`--auto_cleanup`** | `--zero_bloat` (opt-out: `--no_auto_cleanup`) | **On** | Auto-purges temp Chrome profiles/build caches and defaults proof extraction to compact JPG (`render_director.py`). |

For full effectiveness pairings, transition rules, and token extraction playbooks, see [references/mode-effectiveness-and-styling-guide.md](references/mode-effectiveness-and-styling-guide.md).

---

## Mandatory `ask_question` Pre-Flight Gate (Voice, Data Privacy, Compliance & Modes)

Before writing a single line of scene TSX or generating audio/renders, inspect what the user already provided and **call `ask_question`** to lock every unspecified preference across ALL 6 gates:

1. **Purpose & Tempo**: `--promo` | `--explainer` | `--tutorial` paired with `--extream_mode` (fast CTA ad) | `--regular_mode` (compact marketing) | `--slow_mode` (narrative tutorial).
2. **Presentation, Layout, Highlight & Enriched Showcase Modes**: `--context` vs `--caption`, `--portrait` (`9:16`) vs `--landscape` (`16:9`) vs both, `--highlight-*` / `--tilt_shift_macro` / `--macro_popup`, plus active motion extensions (`--touch_mode_effect`, `--cursor_spot`, `--3D_galery_motion`, `--cut_scene`, `--chart_animation`, `--node_animation`, `--number_animation`, `--swipe_action`/`--swipe_use_button`, and 6-site showcase flags `--morph_button`, `--border_beam`, `--liquid_card`, `--carousel_3d`, `--arc_fan`, `--kinetic_text_fx`, `--stacked_notifications`, `--bottom_sheet`, `--glass_tabs`, `--chart_crosshair`, `--dock_magnify`, `--particle_globe`).
3. **Data Display & Privacy Mode (NEVER assume!)**:
   Ask explicitly what the user wants displayed inside rendered application screens:
   - `mock` *(Recommended default for public marketing)*: Neutral, realistic synthetic labels/metrics preserving 1:1 layout and CSS styling.
   - `censored`: Authentic app structure with sensitive fields (product thumbnails, SKUs, staff/customer names, NIK, GPS decimal coordinates, bank/order IDs) optically blurred via `PrivacyBlurMask`.
   - `mock+censored`: Sanitized neutral data combined with `PrivacyBlurMask` censorship over sensitive fields.
   - `real`: Authentic application/database data displayed unblurred (always excluding secrets, credentials, and API keys).
4. **Voiceover Source & ToS Compliance Gate (NEVER assume Gemini!)**:
   Ask which voice generator the user wants to use:
   - `elevenlabs` (`ELEVENLABS_API_KEY`)
   - `openai` (`OPENAI_API_KEY`)
   - `local` offline TTS CLI (Piper / Kokoro / Coqui / local speech command)
   - `custom-wav` (user provides their own recorded voice files)
   - `gemini` (ONLY if explicitly opted in: inform the user clearly that on Google AI Studio's free/unpaid tier, inputs/responses may be human-reviewed and used to train Google models, and unpaid tier is prohibited for EEA/UK/Switzerland users; paid Cloud Billing or alternate providers are recommended for proprietary or commercial work).
5. **Voiceover Gender & Delivery Style**:
   Ask preferred voice gender (`female`, `male`, `neutral`) and vocal persona (`cheerful`, `energetic`, `calm`, `serious`, `warm conversational`, `authoritative`).
6. **Render Target & Cloud AUP Consent**:
   Local GPU/CPU (`render_director.py render --mode auto`) is ALWAYS the default. **NEVER enable or trigger GitHub Actions cloud rendering automatically.** Only provide/trigger `templates/github-render-workflow.yml` if the user explicitly asks for cloud offload AFTER acknowledging that GitHub Acceptable Use Policies prohibit heavy non-CI/CD compute/video render farms on shared runners (and recommend `self-hosted` runners for heavy workloads).

---

## Mandatory Exact-Source & Token-Efficient Codebase Audit Rules

A common failure mode of coding agents is reading `globals.css` or `tailwind.config.*` alone and hallucinating generic UI cards instead of reproducing the real application.

1. **Exact-Source Component Fidelity Rule (Anti CSS-Only Hallucination)**:
   - You MUST audit and reproduce the actual React/Next.js JSX structure, component hierarchy, real labels, table columns, icon shapes, interactive states (hover/active/tactile shadows), and exact Tailwind/CSS styling from the target repository's feature files (`src/app/**`, `src/components/**`), never just color variables from CSS.
   - If the user asks for alternate copy, metrics, or a generalized scenario, adapt the **text/data** while preserving the codebase's exact layout architecture and exact visual styling tokens!
   - When the codebase contains static charts, numbers, or multi-feature screens lacking built-in animation, enhance them smoothly with `--chart_animation`, `--number_animation`, `--node_animation`, or `--3D_galery_motion` using the exact extracted codebase colors, borders, radii, and fonts.
2. **4-Step Token-Efficient Codebase Audit Strategy**:
   - **Step 1 (Shallow Index)**: Read `package.json` and list route/component filenames ONLY. Never read `package-lock.json`, `.next/`, `dist/`, or `node_modules/`. If a knowledge graph (`graphify query`) exists, run a targeted query first.
   - **Step 2 (Targeted Search)**: Run targeted `rg -n` / `grep` queries for the requested feature routes, modals, CSS classes (e.g. tactile button shadows, glass panels), and font definitions.
   - **Step 3 (Bounded Reads)**: Read only the relevant JSX return blocks and CSS token sections using narrow `StartLine` / `EndLine` windows (<= 150 lines per read).
   - **Step 4 (Distill Early)**: Freeze extracted tokens into `src/styles/theme.ts` and compact Remotion TSX views mirroring real JSX layout cleanly.

---

## Core Engineering & Visual Standards

1. **Unified Live-Page Stage (`UnifiedPageCamera.tsx`)**: Drive all screen camera rigs through continuous C1 log-space `smooth-cinematic` splines, `perceptualZoom = true`, and `f/2.0` optical lens blur / progressive `tiltShiftDof` focal-plane bokeh **by default** (`opt-out` only) over a live `1440x960` DOM viewport. For in-place UI macro scenes, embrace the **50mm Edge-to-Edge Macro Close-Up + Optical Tilt-Shift Focal-Plane DOF Standard** (`fullBleedMacro`, `perspective: 880-980`, `"macro-oblique-drift"` / `"macro-frog-sweep"` continuous X/Y/Z rotational drift) rather than static distant frames. Never simulate software demos using blurry static screenshots or hitching curves.
2. **Proportional Aspect Typography & Guaranteed Visibility Scrim (`CinematicKineticText.tsx`)**: Compute font scales proportionally to viewport dimensions via `computeProportionalKineticScale` (`78-96px` headline / `44px` caption in `9:16`; `73-86px` headline / `36px` caption in `16:9`), use baseline-only `clipPath` word reveals (banning `overflow: "hidden"` on shadowed word wrappers so rectangular dark shadow boxes never appear), and always pair headlines with 3-layer `KineticVisibilityScrim` so bright UI never clashes behind letters (`showContextLead = false` by default).
3. **Dead-Center Subject Framing & Anti-Highlight-Monotony Rule**: Never repeat `--highlight-inplace` (`FocusRegion`) across consecutive scenes, never leave focal cards clipped off viewport edges (especially on `9:16` portrait), and never leave huge empty voids inside cards or hover cursors over empty space. Alternate across detached dead-center 3D pop-ups (`FocusCard3D` / `MacroZoomPopupStage`), varied camera angles (`frog-view`, `dutch-low`, `three-quarter`, `orbit-arc`), and 3D hardware (`Mobile3DMockup`).
4. **1:1 Codebase Icon & Layout Fidelity + User-Selected Data Mode (`PrivacyBlurMask.tsx`)**: Reproduce exact React components, SVG paths (e.g. dock paths, Lucide icons, badge geometry), and layout hierarchy 1:1. Follow the user's Gate 3 **`--data`** selection strictly: show unblurred app data for `real` (excluding secrets/credentials), swap in clean domain labels for `mock`, apply optical **`PrivacyBlurMask`** (`filter: blur(6.5px)`) to sensitive product thumbnails, SKUs, personal names, NIK, GPS coordinates, and bank/order IDs for `censored`, or combine both for `mock+censored`.
5. **Generic WebGL PBR Mobile Hardware (`Mobile3DMockup.tsx`)**: Use `Mobile3DMockup` (`+-50 deg -> 0 deg` smooth `SMOOTH_3D_SWEEP` to dead-flat hold) for every mobile screen interaction (avoid manufacturer-specific naming in user-facing UI unless requested; `IPhone3DMockup` remains exported as a backward-compatible alias).
6. **Outline-Only Perimeter Beam & Smooth C1 Click Physics (`MorphStateButton`, `BorderBeamCard`, `TouchEffectSurface`, `CursorSpotOverlay`)**: Every orbiting beam MUST stay strictly on the border outline using SVG `fill="none"` perimeter strokes (`pathLength={100}`) or CSS `maskComposite: "exclude"` / `WebkitMaskComposite: "xor"`, NEVER leaking through translucent or success-state button interiors. Button clicks MUST combine eased anticipation/sink + critically-damped spring rebound + crossfaded state labels + continuous shadow blending (zero linear V-dips, zero 1-frame width snaps, zero binary shadow blinks).
7. **Natural `1.000x` Voiceover & Safe Mastering (`scripts/audio_studio.py`)**: Never use robotic system speech defaults or `ffmpeg atempo`. Always audition or verify generated voice clips, strip any RIFF/WAVE trailing C2PA provenance metadata automatically via `decode_tts_payload`, level RMS evenly, duck ambient music underneath speech, and listen to the final WAV master before rendering MP4.

---

## Dynamic Local Rendering, Existing Remotion Reuse & Opt-In Cloud Policy (`scripts/render_director.py`)

Never reinstall Remotion unnecessarily, never trigger CI workflows silently, and always bind discrete NVIDIA GPUs properly on hybrid laptops:

0. **Reuse Existing Remotion Install First (NEVER Reinstall Blindly)**:
   - Run `render_director.py detect` first. It scans `existingRemotionProjects` (`recommendedProjectDir`) for existing `remotion` / `@remotion/cli` installs and cached `.remotion/chrome-headless-shell`.
   - If an existing Remotion project with `node_modules/remotion` is already present, REUSE it directly (`src/<slug>/` + registering new `<Composition>` entries in its `src/Root.tsx`). NEVER run `npx create-video`, `npm install`, or re-download Chromium (`~303 MB`) unless no Remotion setup exists.
1. **Probe Local Hardware & Force Windows NVIDIA dGPU**:
   ```bash
   uv run scripts/render_director.py detect --repo-dir . --output-json hardware_profile.json
   ```
   - **Windows Hybrid Laptops (Intel/AMD iGPU + NVIDIA dGPU)**: Windows Graphics Settings overrides NVIDIA Control Panel for headless binaries, causing `chrome-headless-shell.exe --gl=angle` to default to the integrated GPU (and `--gl=vulkan` to fall back to Microsoft Basic Render Driver). `render_director.py render` and `render_director.py set-gpu-pref` automatically enforce `--gl=angle`, `--chromium-flags={"force_high_performance_gpu":true}` (Remotion >= 4.0.543), and per-user `HKCU\Software\Microsoft\DirectX\UserGpuPreferences` (`GpuPreference=2;`) on `chrome-headless-shell.exe` + `ffmpeg.exe`. Verify active GPU routing empirically via `uv run scripts/render_director.py check-gpu --project-dir <remotion-dir>`.
   - **Apple Silicon**: Enables `--hardware-acceleration=if-possible --gl=angle` with VRAM/RAM-safe concurrency (`2..4`).
   - **CPU-Only / Low-Spec Laptop**: Automatically configures safe local SwANGLE rendering (`--gl=swangle --hardware-acceleration=disable --concurrency=1..2`).
2. **Strict Opt-In Cloud Template (`templates/github-render-workflow.yml`)**:
   - Cloud workflow files are NEVER auto-enabled or auto-dispatched under `--mode auto`.
   - Only copy [templates/github-render-workflow.yml](templates/github-render-workflow.yml) to `.github/workflows/render-motion-video.yml` or pass `--mode github --confirm-github-tos` after the user explicitly chooses cloud rendering, connects their own repository (`gh auth login`), and accepts GitHub AUP responsibility (self-hosted runners recommended for recurring heavy renders).
3. **Zero-Bloat Disk Hygiene & Remotion Cleanup (`scripts/render_director.py cleanup`)**:
   - `render_director.py render` auto-purges newly spawned Remotion OS temp dirs and `build/` / `.remotion/` bundler caches after every render (opt-out via `--no-auto-cleanup`).
   - Always overwrite fixed output filenames (`out/preview-9x16.mp4`, `out/final-9x16.mp4`) instead of piling up versioned `v1`/`v2`/`test` MP4s or stale `public/*.wav` masters, and pass `--image-format=jpeg --jpeg-quality=86` for Remotion stills/sequences plus default `--frame-format jpg` on `audio_studio.py probe`.
   - Run `uv run scripts/render_director.py cleanup --project-dir <remotion-dir> --keep-outputs <comma-list> --purge-unused-public-wavs --scratch-dir <scratch-dir>` after verification (and add `--purge-browser-cache` when finished rendering to reclaim the ~303 MB `chrome-headless-shell` binary cache).

---

## Studio Audio, Tempo & Verification CLI (`scripts/audio_studio.py`)

- **`budget`**: `uv run scripts/audio_studio.py budget --duration 45s --tempo regular` (supports `extreme`/`extream`, `regular`, `slow`) to compute exact frame durations, cut overlaps, BPM, and strict `maxSpokenWords` caps at `1.000x` speed.
- **`audition`**: Sample 2-4 voices across `--provider elevenlabs | openai | local | gemini` (`--accept-gemini-tos` required if `gemini`) with `--gender` and `--tone`.
- **`build`**: Synthesize or import voice clips (`--provider`, `--gender`, `--tone`, `--reuse-cached`, `--cleanup-cache`), auto-heal WAV+C2PA caches, fail loudly on timeline overruns, mix ambient chord score + SFX, and write 44.1 kHz Stereo WAV + `audioManifest.ts`.
- **`probe`**: Locate `ffprobe`/`ffmpeg` (PATH or Remotion compositor), verify MP4 codec/dimensions/duration, and decode compact JPEG proof frames (`--frame-format jpg` default, or `png`).

---

## 7-Stage Execution Playbook

1. Run **Mandatory 6-Gate `ask_question` Pre-Flight Gate** to lock purpose, tempo, modes, **Data Display Mode (`real`/`mock`/`censored`/`mock+censored`)**, TTS provider + ToS consent, voice gender/tone, and render target.
2. Execute `render_director.py detect --repo-dir . --output-json ...` (discovering `recommendedProjectDir` so existing Remotion installs are reused) + `audio_studio.py budget --duration <N>s --tempo <mode>`, then execute the **Token-Efficient Exact-Source Codebase Audit** (`src/` components + CSS/Tailwind tokens) alongside companion skills (`remotion-best-practices`, `marketing-psychology`, `antislop`, `antislop-copywriting`, `antislop-ui`, `verification-before-completion`).
3. Draft `storyboard.json` + voiceover copy obeying exact word budgets, clean breath gaps, and context-vs-caption separation.
4. Run `audio_studio.py audition` (when needed) -> `audio_studio.py build` -> listen to and inspect the mastered WAV.
5. Add Remotion scenes into the existing `recommendedProjectDir` (only scaffold with `templates/` if `existingRemotionProjects` is empty) reproducing authentic JSX/CSS components -> run `npx tsc --noEmit` -> render compact verification stills and inspect every frame.
6. Run `render_director.py check-gpu` (verify discrete NVIDIA dGPU active on Windows hybrid laptops) -> `render_director.py render --mode auto` (or explicitly consented opt-in cloud runner `--mode github --confirm-github-tos`).
7. Run `audio_studio.py probe --extract-frames ...`, inspect decoded proof frames from the final MP4 with `read_file`, run `render_director.py cleanup --project-dir ... --keep-outputs ... --purge-unused-public-wavs --scratch-dir ...`, and verify app source files remain untouched.

---

## Companion Skills & Credits

All companion skills bundled inside `code-to-motion` are documented in [references/companion-skills-and-credits.md](references/companion-skills-and-credits.md), deep optical/transition formulas in [references/motion-cinematography-engine.md](references/motion-cinematography-engine.md), curated 6-source motion showcases and extended deterministic primitives ([templates/MotionShowcasePrimitives.tsx](templates/MotionShowcasePrimitives.tsx): `Carousel3DRing`, `ArcFanShowcase`, `KineticTextFX`, `MorphStateButton`, `ParticleGlobeStage`, `ProgressiveEdgeBlur`, `StackedPopupDeck`, `MacroZoomPopupStage`, `LiquidMetricCard`, `BorderBeamCard`, `DetentBottomSheet`, `RefractiveGlassTabs`, `ChartCrosshairLens`, `TactileGravityDock`) in [references/motion-reference-atlas.md](references/motion-reference-atlas.md), complete 309-component MIT styling/physics benchmarks in [references/subframe-motion-deep-dissection.md](references/subframe-motion-deep-dissection.md), public/free audits of all 6 reference sites in [references/six-site-styling-and-motion-dissection.md](references/six-site-styling-and-motion-dissection.md), fast keyword/styling lookup via `uv run scripts/motion_catalog_lookup.py --query "..."` (powered by [references/motion-pattern-index.json](references/motion-pattern-index.json)), and audit prompts in [references/codebase-audit-and-prompt-templates.md](references/codebase-audit-and-prompt-templates.md).
