# Mode Effectiveness, Compliance Gates, Styling Extraction & Motion Catalog

Complete strategy guide explaining **all modes**, **when each tempo and transition performs best**, **exact-source JSX/CSS extraction**, **multi-provider TTS & voice selection**, and **safe local vs opt-in cloud rendering policies**.

---

## 1. Story, Tempo & Presentation Modes

### 1.1 Story & Purpose (`--promo`, `--explainer`, `--tutorial`)
| Switch | Structure & Visual Focus | Effectiveness & Recommended Pairing |
| :--- | :--- | :--- |
| **`--promo`** *(Default)* | `Pain hook -> live feature payoff -> CTA outro` (`15s - 45s`) | Optimal for acquisition ads, Product Hunt launches, and social reels. |
| **`--explainer`** | Under-the-hood mechanics with `SynergyNodeGraph`, `CinematicChart`, `Gallery3DMotion`, and live rules (`30s - 60s`) | Builds technical trust by turning complex system integrations and logic into visible, intuitive motion. |
| **`--tutorial`** | Click-by-click walkthrough using real app screens, `CursorSpotOverlay`, `ScrollPopupSelect`, and `Mobile3DMockup` (`30s - 90s`) | Reduces onboarding friction and support tickets by showing users exact real buttons and states. |

### 1.2 Pacing & BPM Presets (`--extream_mode`, `--regular_mode`, `--slow_mode`)
| Switch | Tempo Config (`audio_studio.py` + `resolveTempoPreset`) | Best Use Case & Creative Intent |
| :--- | :--- | :--- |
| **`--extream_mode`** *(alias `--extreme_mode`)* | **142 BPM / ~155 WPM / 10f tight transitions** / `expo-snap` / `1.18x` punch zoom | High-pressure short social ads (`10s - 25s`) where retention hook and CTA must land relentlessly fast. Pairs well with `--cut_scene=whip_pan`, `zoom_through`, `stinger`, or `glitch_flash`. |
| **`--regular_mode`** *(Default)* | **120 BPM / ~130 WPM / 16f smooth transitions** / `ease-bicubic` / `1.0x` zoom | Compact marketing videos (`30s - 45s`) balancing clear hook, live feature proof, and memorable CTA. Pairs naturally with `--cut_scene=mix`. |
| **`--slow_mode`** | **96 BPM / ~108 WPM / 22f gentle dissolves** / `hermite-c1` / `0.78x` longer holds | Step-by-step product tutorials and deep explainers where viewers need time to read menus, numbers, and navigation labels without rush. Pairs best with `--cut_scene=fade`, `ease_out`, or `light_leak`. |

### 1.3 Text & Voiceover (`--context` vs `--caption`) & Aspect (`--portrait` vs `--landscape`)
- **`--context`** *(Default)*: Studio `1.000x` VO + aspect-proportional kinetic display headlines computed via `computeProportionalKineticScale` (`78-96px` headline / `44px` caption in `--portrait`, `73-86px` headline / `36px` caption in `--landscape`), paired with `KineticVisibilityScrim` so foreground letters always achieve crisp legibility against bright or moving UI behind them. Use baseline `clipPath` word reveals (never `overflow: "hidden"` on shadowed word boxes).
- **`--caption`**: Active word-by-word `SyncedCaptionOverlay` locked to `VOICEOVER_CLIPS` timing for mute feeds and instructional learners.
- **`--portrait`** (`1080x1920`): `1.24x - 1.78x` macro framing + dead-center pop-up cards (`width: 840..920`, zero edge clipping) + centered `Mobile3DMockup` (`width: 440..470`).
- **`--landscape`** (`1920x1080`): `1.04x - 1.30x` wide stage + `top-left` or `bottom-left` proportional copy + right-offset `FocusCard3D` or `Mobile3DMockup` split with sufficient top safe-zone clearance below the headline.
- **`--data=real | mock | censored | mock+censored`**: Always ask the user in pre-flight Gate 3 whether sensitive product images, SKUs, staff/customer names, GPS coordinates, and account/order IDs should stay **`real`** (excluding secrets), be replaced by clean **`mock`** placeholders, be blurred in place with **`PrivacyBlurMask`** (`censored`), or combine **`mock+censored`**.

---

## 2. Highlight, Interaction, 3D Gallery & Data Motion Modes

### 2.1 Focus, Dropdown, Cursor & Touch Surface (`--highlight-*`, `--scroll_pop_up`, `--touch_mode_effect`, `--cursor_spot`)
- **`--highlight-inplace` / `--highlight-popup` / `--highlight-annotated` (Anti-Monotony & 50mm Tilt-Shift Macro Standard)**: Never use `--highlight-inplace` (`FocusRegion` highlight borders) consecutively across adjacent scenes. For in-place hero UI scenes, prefer the **50mm Edge-to-Edge Macro Close-Up + Optical Tilt-Shift Focal-Plane DOF** (`fullBleedMacro`, `perspective: 880-980`, `"macro-oblique-drift"` / `"macro-frog-sweep"` / `"macro-dutch-glide"` continuous X/Y/Z rotational drift, and progressive diagonal `tiltShiftDof` lens plane bokeh without artificial highlight borders). Alternate cleanly across those 50mm tilt-shift close-ups, dead-center detached 3D pop-ups (`FocusCard3D` or aspect-proportional `MacroZoomPopupStage`), varied camera angles (`frog-view`, `dutch-low`, `three-quarter`, `orbit-arc`), and hardware sweeps (`Mobile3DMockup`), while keeping every focal card 100% unclipped inside the viewport, avoiding empty bottom voids inside cards, and targeting `CursorSpotOverlay` directly on clickable buttons.
- **`--scroll_pop_up`**: Tactile `<select>` dropdown open -> velocity-curved scroll -> lock bounce -> coordinated camera & f-stop rack focus onto unlocked UI.
- **`--touch_mode_effect`**: Mixable surface choreography inside `TouchEffectSurface.tsx`:
  - **Outline-Only Perimeter Beam Standard**: Orbiting perimeter beams across `MorphStateButton` (SVG `fill="none"` `pathLength={100}` strokes), `BorderBeamCard`, and `TouchEffectSurface` (`highlighted_animated_prismatic_line`) MUST use strict border-outline isolation (`fill="none"` or CSS `maskComposite: "exclude"` / `WebkitMaskComposite: "xor"`), never exposing an outer `conic-gradient` underneath a translucent inner fill.
  - **Smooth C1 Tactile Click & State Morph Standard**: Interactive button clicks MUST combine eased hover anticipation (`Easing.bezier(0.22, 1, 0.36, 1)`) + eased sink (`Easing.bezier(0.32, 0, 0.22, 1)`) + critically-damped `spring` rebound + smooth width & crossfaded label state transitions + continuous shadow blending (ban linear V-dips, 1-frame width snaps, and binary shadow blinks).
  - `codebase` / `--tacticle_touch` / `--tactile_touch`: Reproduces exact codebase Neumorphic/elevation hover lift + inset active press + spring rebound.
  - `--pudding_touch`: Damped volume-preserving squash-and-stretch jelly wobble on press.
  - `--water_ripple`: Dual concentric liquid shockwaves expanding from tap origin (`rippleOriginX/Y`) with smooth eased opacity fade.
  - `--highlighted_animated_prismatic_line`: Deterministic rotating conic iridescent perimeter beam isolated strictly to the border stroke.
  - `--back_glow`: Breathing rear volumetric aura that intensifies on active selection/tap.
- **`--cursor_spot`**: Renders `smooth-cinematic` precision pointer movement + soft radial spotlight + spring-rebounded click tap compression synchronized with any chosen `--touch_mode_effect`.

### 2.2 Choreography, Mobile Switchers & 3D Gallery
- **`--slide_animation`** (`SlideFocusDeck`): Combines horizontal/vertical slide trajectory with optical `--lens_focus` DOF blur, 3D tilt, and popup settle.
- **`--stacking_content`** (`StackingProductDeck`): Stacks multiple products, SKUs, pricing tiers, or feature modules cleanly along Z-depth with progressive aperture blur behind the front card.
- **`--swipe_action` / `--swipe_use_button`** (`MobileContextSwitcher`): Inside `Mobile3DMockup` or mobile cards, `--swipe_action` animates a fingertip swipe trail gliding horizontally across panels, while `--swipe_use_button` triggers tactile `TouchEffectSurface` buttons that visibly depress to switch panels.
- **`--3D_galery_motion`** *(alias `--3D_gallery_motion`, `Gallery3DMotion`)*: General-purpose context-adaptive 3D summary where feature cards/icons explode radially from any brand core hub and orbit in elliptical 3D depth with Z-sorted occlusion and f-stop aperture bokeh. Never assumes a fixed domain like ERP.

### 2.3 Static-Codebase Synthesis (`--chart_animation`, `--node_animation`, `--number_animation`) & Cut Transitions (`--cut_scene`)
- **`--chart_animation`** (`CinematicChart`): Generates crisp frame-driven Bar, Line, Area, or Donut charts matching target repo theme tokens whenever existing app charts lack motion.
- **`--node_animation`** (`SynergyNodeGraph`): Maps interconnected feature synergy across a connected graph with cubic Bezier pulse lines + 3D `--camera_angle` + `--lens_focus` rack focus isolating active hubs.
- **`--number_animation`** (`AnimatedNumber`): Animates static KPI metrics, percentages, and Rupiah/currency amounts with `tabular-nums` alignment and spring settle pop.
- **`--cut_scene=<mode>`** (`resolveCutScene`): Choose `--cut_scene=mix` (tempo-aware rotation across `stinger`, `whip_pan`, `zoom_through`, `match_cut`, `light_leak`, `fade`) or lock a specific cut (`fade`, `ease_in`, `ease_out`, `stinger`/`stringer`, `whip_pan`, `zoom_through`, `iris`, `light_leak`, `match_cut`, `glitch_flash`, `glide`).

### 2.4 Enriched Camera & 6-Site Showcase `--mode_name` Quick Selector
Every recent revision and curated 6-site component is selectable directly as a `--mode_name` flag (`uv run scripts/motion_catalog_lookup.py --list-modes`):
- **Camera & Optics Defaults**: `--tilt_shift_macro` (aliases `--tilt_zoom`, `--tilt_shift`, `--macro_tilt`; opt-out `--flat_focus`) enables 50mm full-bleed macro framing + 2-layer oblique focal-plane DoF; `--smooth_camera` locks `smooth-cinematic` C1 curves; `--macro_popup=center-card|bottom-sheet` triggers a two-beat macro dive into an elevated 3D pop-up or bottom sheet (`MacroZoomPopupStage`).
- **Showcase Cards & Carousels**: `--carousel_3d` (`Carousel3DRing`), `--arc_fan=fan|arc` (`ArcFanShowcase`), `--border_beam` (`BorderBeamCard` with strict outline-only conic mask), `--liquid_card` (`LiquidMetricCard`), `--stacked_notifications` (`StackedPopupDeck`), `--bottom_sheet` (`DetentBottomSheet`).
- **Controls, Charts & Backdrops**: `--morph_button` (`MorphStateButton` with outline-only SVG beam & C1 spring click), `--kinetic_text_fx=scramble|roll3d|diff` (`KineticTextFX`), `--glass_tabs` (`RefractiveGlassTabs`), `--chart_crosshair` (`ChartCrosshairLens`), `--dock_magnify` (`TactileGravityDock`), `--particle_globe` (`ParticleGlobeStage`), and `--edge_blur` (`ProgressiveEdgeBlur` for scrolling feeds only, never over 3D phones/popups).
- **Typography & Runtime Defaults**: `--kinetic_scrim` (proportional sizing + 3-layer scrim + `clipPath` reveal), `--outline_beam`, `--hardware_gpu`, `--reuse_remotion`, `--auto_cleanup`, `--session_brain` (cached `.code-to-motion/brain.json`), `--preflight_ui_audit` (static UI/UX bug scan), and `--reuse_skills` (zero companion re-downloads).
- **Multi-Segment Adaptive BPM**: Supply `"bpmSegments": [{ "startSec": 0, "endSec": 24, "bpm": 96 }, ...]` in `storyboard.json` so `audio_studio.py build` crossfades seamlessly across tempo shifts (`96 -> 120 -> 142 BPM`) inside one master WAV.

### 2.5 Visual Styling, Anti-Slop & Multimodal Audio Discipline (Enterprise Director Standard)
- **Light & Dark Surface Elevation Parity**: Light Mode cards (`#ffffff` / `#f8fafc`) MUST use soft blue-slate ambient shadows (`0 1px 2px rgba(15, 23, 42, 0.03), 0 4px 12px -2px rgba(15, 23, 42, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.9)`). NEVER paint heavy dark `rgba(0, 0, 0, 0.5+)` shadows or `rgba(3, 5, 10, 0.25)` gradient smudges across white or light cards.
- **Zero AI Slop Decoration**: Ban eyebrow capsule badges above headlines, `SCENE XX/XX` bottom telemetry bars, debug headers inside UI cards, `10px` colored left stripes on list items, background dot or wireframe grids, and muddy neon aura blooms.
- **Architectural Spatial `--flag` Pointers**: Anchor `--mode_name` labels right next to the UI widget executing each mode via crisp `1px` hairline leaders + neutral matte monospace tags (plus quiet top-left plain monospace scene spec when useful).
- **Zero Gradient Interior Bleed & Toolbar Parity**: Active outline beams (`BorderBeamCard`, `MorphStateButton`, `TouchEffectSurface`) keep stroke isolation without wash bleed; primary CTA buttons stay anchored inside their authentic toolbar (`Search & Actions Bar`) rather than floating alone in empty space.
- **Self-Evaluation Before Delivery**: Listen to an `.mp3` excerpt via `read_file` AND inspect single-frame JPEG stills + 100%-scene contact sheets before claiming completion.

---

## 3. Multi-Provider Audio, Foley & Commercial Compliance Matrix

| Provider | CLI / Storyboard Value | Key / Setup | Commercial & ToS Notes |
| :--- | :--- | :--- | :--- |
| **Studio UI Micro-Foley** | `--provider foley` | Built-in DSP SFX (`tactile_click`, `soft_pop`, `glass_tick`, `confirm_chime`) | Clean pure UI sound design with `enableMusic: false`, `enableTransitionWhoosh: false`, and zero synthetic speech. |
| **ElevenLabs** | `--provider elevenlabs` | `ELEVENLABS_API_KEY` + voice ID | Commercial API usage subject to user's ElevenLabs subscription plan; natural expressive studio voices. |
| **OpenAI TTS** | `--provider openai` | `OPENAI_API_KEY` (`gpt-4o-mini-tts`) | Supports `instructions` for exact gender (`female`/`male`/`neutral`) & tone (`cheerful`/`energetic`/`calm`/`serious`). |
| **Local Offline TTS** | `--provider local` | `--local-tts-cmd` (Piper, Kokoro, Coqui, OS CLI) | Zero external cloud transmission, zero third-party API ToS limits, ideal for private enterprise repos & offline runs. |
| **Custom Pre-Recorded** | `--provider custom-wav` | Scene `"audioFile"` or `<cache-dir>/<id>.wav` | Highest authenticity using real human recordings, mixed with `audio_studio.py` music + SFX + sidechain ducking. |
| **Gemini TTS (Opt-In Only)** | `--provider gemini --accept-gemini-tos` | `GEMINI_API_KEY` + explicit user consent | **Unpaid free tier warning**: Google AI Studio unpaid tier inputs/responses may be reviewed by humans & used for model training, and unpaid tier is restricted for EEA, UK, and Switzerland users. Commercial or confidential projects should use Paid Cloud Billing or an alternate provider. |

Always confirm **Audio Mode (`foley` vs speech provider)**, **Voice Gender**, and **Delivery Tone** via `ask_question` before synthesizing, and verify natural audio quality by ear before shipping!

---

## 4. Existing Remotion Reuse, Hybrid dGPU Acceleration & Cloud Compliance

1. **Reuse Existing Remotion Workspaces (`detect` before installing)**: Never run `npx create-video`, reinstall Remotion, or re-download `chrome-headless-shell` when `render_director.py detect` finds `existingRemotionProjects` (`recommendedProjectDir`). Reuse that workspace directly (`src/<slug>/` + registering new compositions in `src/Root.tsx`).
2. **Windows Hybrid Laptop Dedicated GPU Forcing**: On hybrid-graphics Windows laptops, Windows Graphics Settings overrides GPU control panels for `chrome-headless-shell.exe`, causing Remotion `--gl=angle` to default to the integrated GPU (and `--gl=vulkan` to fall back to Microsoft Basic Render Driver). `render_director.py render` and `render_director.py set-gpu-pref` automatically combine `--gl=angle`, `--chromium-flags={"force_high_performance_gpu":true}` (Remotion >= 4.0.543), and per-user `HKCU\Software\Microsoft\DirectX\UserGpuPreferences` (`GpuPreference=2;`) on `chrome-headless-shell.exe` + `ffmpeg.exe`. Verify anytime with `uv run scripts/render_director.py check-gpu --project-dir <remotion-dir>`.

| Mode | Behavior (`render_director.py`) | Safety & AUP Policy |
| :--- | :--- | :--- |
| **Local GPU / Apple Silicon** (`--mode auto`) | `--hardware-acceleration=if-possible --gl=angle --chromium-flags={"force_high_performance_gpu":true}` | Fastest and zero external compute risk (~27.1s benchmark on warm Chromium; 7.5x faster than shared 2-vCPU CI). |
| **Local CPU SwANGLE** (`--mode auto` on low-spec) | `--gl=swangle --hardware-acceleration=disable --concurrency=1..2` | Safe fallback on CPU-only laptops without abusing third-party CI quotas. |
| **GitHub Actions Cloud (`--mode github`)** | Strictly blocked unless `--confirm-github-tos` AND workflow input `confirm_aup_compliance=true` are supplied explicitly. | **GitHub AUP Warning**: Exploiting free/shared GitHub Actions runners as dedicated heavy video rendering farms violates GitHub's disproportionate-burden rules and risks workflow cancellation, revoked minutes, or account suspension. Always prefer local machines or `self-hosted` runners for recurring heavy renders. |

---

## 5. Zero-Bloat Disk Hygiene & Automated Remotion Cleanup

Leftover Remotion renders, raw TTS caches, and uncompressed PNG frame dumps easily accumulate 500 MB to 1 GB+ per project. Enforce these rules on every run:
- **Overwrite Fixed Targets**: Write previews and finals to fixed names (`out/preview-9x16.mp4`, `out/final-9x16.mp4`) rather than leaving `v1`/`v2`/`test` duplicates.
- **Compact Proof Stills**: Pass `--image-format=jpeg --jpeg-quality=86` when rendering Remotion verification stills, and use `audio_studio.py probe --frame-format jpg` (default) instead of uncompressed multi-MB PNGs.
- **Auto-Cleanup During Render + Explicit Post-Verification Sweep**:
  ```bash
  uv run scripts/render_director.py cleanup \
    --project-dir video-marketing \
    --keep-outputs final-9x16.mp4,final-16x9.mp4 \
    --purge-unused-public-wavs --keep-public-wavs master_45s.wav \
    --scratch-dir <artifact-scratch-dir>
  ```
- **Reclaim Browser Binary Cache (~303 MB)**: Append `--purge-browser-cache` to remove `node_modules/.remotion/chrome-headless-shell` once all renders are approved.
