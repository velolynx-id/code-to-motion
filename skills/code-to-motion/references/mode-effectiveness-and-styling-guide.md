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
- **`--context`** *(Default)*: Studio `1.000x` VO + proportional Title-Case Sans lead & display headline showing strategic pillars/context (never repeating spoken words verbatim).
- **`--caption`**: Active word-by-word `SyncedCaptionOverlay` locked to `VOICEOVER_CLIPS` timing for mute feeds and instructional learners.
- **`--portrait`** (`1080x1920`): `1.24x - 1.78x` macro framing + centered `Mobile3DMockup` (`width: 440..470`).
- **`--landscape`** (`1920x1080`): `1.04x - 1.30x` wide stage + lower-left copy + right-offset `Mobile3DMockup` split.

---

## 2. Highlight, Interaction, 3D Gallery & Data Motion Modes

### 2.1 Focus, Dropdown, Cursor & Touch Surface (`--highlight-*`, `--scroll_pop_up`, `--touch_mode_effect`, `--cursor_spot`)
- **`--highlight-inplace` / `--highlight-popup` / `--highlight-annotated`**: Focuses DOM slots in place (`FocusRegion`) or detaches a magnified Z-space card (`FocusCard3D` with configurable `annotationFontSize`).
- **`--scroll_pop_up`**: Tactile `<select>` dropdown open -> velocity-curved scroll -> lock bounce -> coordinated camera & f-stop rack focus onto unlocked UI.
- **`--touch_mode_effect`**: Mixable surface choreography inside `TouchEffectSurface.tsx`:
  - `codebase` / `--tacticle_touch` / `--tactile_touch`: Reproduces exact codebase Neumorphic/elevation hover lift + inset active press + spring rebound.
  - `--pudding_touch`: Damped volume-preserving squash-and-stretch jelly wobble on press.
  - `--water_ripple`: Dual concentric liquid shockwaves expanding from tap origin (`rippleOriginX/Y`).
  - `--highlighted_animated_prismatic_line`: Deterministic rotating conic iridescent perimeter beam driven strictly by `useCurrentFrame()`.
  - `--back_glow`: Breathing rear volumetric aura that intensifies on active selection/tap.
- **`--cursor_spot`**: Renders precision pointer movement + soft radial spotlight + click tap compression synchronized with any chosen `--touch_mode_effect`.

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

---

## 3. Multi-Provider Voiceover & Commercial Compliance Matrix

| Provider | CLI / Storyboard Value | Key / Setup | Commercial & ToS Notes |
| :--- | :--- | :--- | :--- |
| **ElevenLabs** | `--provider elevenlabs` | `ELEVENLABS_API_KEY` + voice ID | Commercial API usage subject to user's ElevenLabs subscription plan; natural expressive studio voices. |
| **OpenAI TTS** | `--provider openai` | `OPENAI_API_KEY` (`gpt-4o-mini-tts`) | Supports `instructions` for exact gender (`female`/`male`/`neutral`) & tone (`cheerful`/`energetic`/`calm`/`serious`). |
| **Local Offline TTS** | `--provider local` | `--local-tts-cmd` (Piper, Kokoro, Coqui, OS CLI) | Zero external cloud transmission, zero third-party API ToS limits, ideal for private enterprise repos & offline runs. |
| **Custom Pre-Recorded** | `--provider custom-wav` | Scene `"audioFile"` or `<cache-dir>/<id>.wav` | Highest authenticity using real human recordings, mixed with `audio_studio.py` music + SFX + sidechain ducking. |
| **Gemini TTS (Opt-In Only)** | `--provider gemini --accept-gemini-tos` | `GEMINI_API_KEY` + explicit user consent | **Unpaid free tier warning**: Google AI Studio unpaid tier inputs/responses may be reviewed by humans & used for model training, and unpaid tier is restricted for EEA, UK, and Switzerland users. Commercial or confidential projects should use Paid Cloud Billing or an alternate provider. |

Always confirm **Voice Gender** (`female`, `male`, `neutral`) and **Delivery Tone** (`cheerful`, `energetic`, `calm`, `serious`, `warm`, `dramatic`) via `ask_question` before synthesizing!

---

## 4. Local Hardware vs Opt-In Cloud Rendering Compliance

| Mode | Behavior (`render_director.py`) | Safety & AUP Policy |
| :--- | :--- | :--- |
| **Local GPU / Apple Silicon** (`--mode auto`) | `--hardware-acceleration=if-possible --gl=angle --concurrency=2..4` | Fastest and zero external compute risk (~27s on GTX 1650 Ti benchmark; 7.5x faster than shared 2-vCPU CI). |
| **Local CPU SwANGLE** (`--mode auto` on low-spec) | `--gl=swangle --hardware-acceleration=disable --concurrency=1..2` | Safe fallback on CPU-only laptops without abusing third-party CI quotas. |
| **GitHub Actions Cloud (`--mode github`)** | Strictly blocked unless `--confirm-github-tos` AND workflow input `confirm_aup_compliance=true` are supplied explicitly. | **GitHub AUP Warning**: Exploiting free/shared GitHub Actions runners as dedicated heavy video rendering farms violates GitHub's disproportionate-burden rules and risks workflow cancellation, revoked minutes, or account suspension. Always prefer local machines or `self-hosted` runners for recurring heavy renders. |
