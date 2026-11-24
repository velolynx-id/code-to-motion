# Motion Cinematography Engine: Curve Analysis, Focus Optics, and Framing Math

Reference manual for every motion curve, popup highlight, shallow Depth-of-Field (DOF) lens rack focus, `--portrait` & `--landscape` close-up geometry, `--context` vs `--caption` typography rules, and WebGL 3D hardware transform used across `templates/`.

---

## 1. Motion Movement & Curve Analysis

### 1.1 Fritsch-Carlson C1 Monotone Cubic Hermite Spline (`UnifiedPageCamera.tsx`)

Linear keyframes produce abrupt velocity kinks at every knot (`v` jumps instantaneously), while naive Catmull-Rom splines overshoot past target positions (causing UI cards to drift beyond safe bounds). `sampleSmoothSpline()` solves both using a **C1-continuous Fritsch-Carlson Monotone Cubic Hermite Spline**:

1. **Secant slopes** across segment $k$:
   $$d_k = \frac{y_{k+1} - y_k}{x_{k+1} - x_k}$$
2. **Boundary entry & exit momentum** (`0.65 * d`): prevents rigid dead-stops when scenes hand off across `cinemaGlide` cross-dissolves.
3. **Harmonic weighted interior tangents**:
   - When $d_{k-1} \cdot d_k \le 0$ (direction reversal): clamp tangent $m_k = 0$ so motion turns around cleanly without overshoot.
   - Otherwise compute weighted harmonic mean with $w_1 = 2h_{\text{next}} + h_{\text{prev}}$ and $w_2 = h_{\text{next}} + 2h_{\text{prev}}$:
     $$m_k = \frac{w_1 + w_2}{w_1 / d_{k-1} + w_2 / d_k}$$
4. **Hermite basis evaluation** on $t \in [0, 1]$:
   $$p(t) = (2t^3 - 3t^2 + 1)y_i + (t^3 - 2t^2 + t)h m_i + (-2t^3 + 3t^2)y_{i+1} + (t^3 - t^2)h m_{i+1}$$

### 1.2 Curve Profile Selection Matrix

| Curve / Easing | Control Points / Parameters | Use Case | Why Not Alternatives |
| :--- | :--- | :--- | :--- |
| **`CINEMATIC_EASE`** | `cubic-bezier(0.16, 1, 0.3, 1)` | Fast card pops, RimSweep glare, UI state flips, zoom punches | Snap arrival with silky long tail; wrong for 3D angle sweeps because it finishes 80% of rotation too early |
| **`SMOOTH_3D_SWEEP`** | `cubic-bezier(0.38, 0, 0.2, 1)` | `IPhone3DMockup` entry (`Â±50 deg -> 0 deg`) & exit turns | Holds visible 3D Titanium rail & button depth through the first third of travel before settling flat |
| **`CUBIC_HERMITE_S`** | $t^2(3 - 2t)$ | `cinemaGlide` cross-scene optical transitions (18 frames) | Zero velocity jerk at frame 0 or frame 18; eliminates end-of-transition pop |
| **`EXIT_EASE`** | `cubic-bezier(0.4, 0, 1, 1)` | Kinetic headline departure before scene cut | Accelerates cleanly out of frame + optical upward drift (`-22px`) and blur (`6px`) |
| **Springs** | `{ damping: 17, stiffness: 200, mass: 0.74 }` (word mask) / `{ damping: 14, stiffness: 195 }` (button CTA click) | Tactile button confirmation, badge verification, MaskedCinemaLine word slice | Natural physical bounce without robotic linear interpolation |

### 1.3 Bicubic Texture Resampling & GPU Sub-Pixel Compositing

In Chromium ANGLE (Direct3D11) and Remotion frame capture, **scaling a single high-resolution `1440x960` DOM tree above `1.0x` inside `translate3d() scale() rotateX()`** triggers GPU bicubic/trilinear texture filtering across compositor layers:

- **Promotion Rule**: Always drive pan/zoom/tilt via `transform: translate3d(x, y, 0) scale(s) rotateX() rotateY() rotateZ()` with `willChange: "transform"` rather than animating CSS `top`, `left`, `width`, or `fontSize` (which trigger CPU sub-pixel layout snapping jitter and crispness loss).
- **Precision Clamping**: Format animated transforms cleanly (`toFixed(2)` px, `toFixed(4)` scale) so Chromium compositor caches rasterized text crisp at `1.24x - 1.78x` macro zoom.
- **Scale Sweet Spot**: Keep `--portrait` `UnifiedPageCamera` macro scale between `1.24x` and `1.78x` on a crisp `1440px` vector/DOM stage. Using native SVG icons + DOM typography preserves razor-sharp anti-aliased edges under GPU bicubic sampling.
- **Steadicam Organic Breathing**: Inject low-amplitude continuous sinusoids (`Math.sin(frame * 0.055) * 1.6` px Y drift + `Math.cos(frame * 0.04) * 0.18` deg X tilt) so even readable hold beats feel filmed on a real stabilizer rig.

---

## 2. Selectable Popup & Spotlight Highlight Modes (`--highlight-*`)

Highlight contrast fails whenever active KPIs, cards, or fields sit flat at `1.006x` beside similarly lit siblings. Every scene must pick one of three explicit highlight patterns inside `UnifiedPageCamera.tsx`:

| Mode | Component & Visual Physics | Best Used When |
| :--- | :--- | :--- |
| **`--highlight-inplace`** *(Default)* | `FocusRegion` keeps the highlighted KPI/card/input inside its authentic DOM grid slot while popping it forward (`popScale: 1.06 - 1.09`, `brightness: 1.06`, luminous 2px key rim, `0 0 42px` ambient halo glow, top specular sheen gradient, + `RimSweep`) and pushing siblings back (`scale: 0.955`, `opacity: 0.28`, `brightness: 0.54`, `blur: 5.2px`). Never activate two adjacent KPI cards simultaneously! | Showing an authentic live multi-card dashboard, plan grid, OTP form section, or HPP input where spatial grid context matters |
| **`--highlight-popup`** | `FocusCard3D` lifts a detached, enlarged Z-space card (`scaleIn: 0.88 -> 1.04`, `translateY: +54px -> 0px`, de-blur `10px -> 0px`) into center focus above a dimmed blurred UI backdrop (`blur: 6.5px`, `brightness: 0.45`). | Deep-dive magnification of a dense chart, tax table row, invoice modal, or mobile-like alert card |
| **`--highlight-annotated`** | `FocusCard3D` with `annotationLabel` attached directly onto the top-left perimeter of the highlighted card (`top: -16px, left: 24px`, `1.5px` accent rim, synced spring reveal). Strictly attached to the card, never a generic top-of-screen pill badge. | Explaining unfamiliar compliance badges, status codes, or automated background rules visually |

### Core Micro-Interaction Details
- **Specular Glass Sheen (`RimSweep`)**: Sweeps a `-22 deg` skewed translucent beam (`left: -40% -> 145%`) across a focused card or modal (`durationFrames: 28 - 36`) at verification/selection frames.
- **Tactile Button Confirmation**: Trigger `clickSpring` (`damping: 14, stiffness: 210`) synced to audio `click`/`chime` cues (`0.95 -> 1.03 -> 1.00` dip & rebound, color flip + glow halo).

---

## 3. Camera Lens Focus (Shallow DOF & Bokeh Separation)

1. **In-Page Sibling Rack Focus (`FocusRegion`)**:
   - Active focal card: `focus = 1.0` (`blur = 0px`, `opacity = 1.0`, `scale = 1.006`, soft accent key shadow).
   - Unfocused neighboring UI cards/sidebars: `focus = 0.35 - 0.38` (`blur = 2.6px - 2.9px`, `opacity = 0.62 - 0.65`) while remaining in their real grid coordinates.
2. **Overlay Depth Separation (When 3D iPhone Appears)**:
   - Behind `IPhone3DMockup`, ramp the backdrop `UnifiedPageCamera` container smoothly to `filter: blur(6px..6.5px) brightness(0.56..0.60)` and gently pull back (`1.54x -> 1.32x`) so floating Titanium hardware separates cleanly in Z-space.
3. **`cinemaGlide` Inter-Scene Bokeh Dissolve (`18 frames / 0.60s`)**:
   - Exiting scene pushes toward the lens (`scale: 1.00 -> 1.07`) and dissolves into `blur(9px)` as the incoming scene glides in from `scale: 0.935`, `blur(9px)` -> razor-sharp `1.000x`, `0px` over a single shared radial obsidian backdrop.

---

## 4. Close-Up Scene Framing: `--portrait` (`9:16`) vs `--landscape` (`16:9`)

Because `UnifiedPageCamera` centers the `1440x960` DOM canvas inside the target viewport, any element centered at $(x_{\text{el}}, y_{\text{el}})$ projects approximately to screen coordinates:

$$\text{screenY} \approx \frac{\text{vpH}}{2} + \text{camY} + (y_{\text{el}} - 480) \times \text{scale}$$

$$\text{screenX} \approx \frac{\text{vpW}}{2} + \text{camX} + (x_{\text{el}} - 720) \times \text{scale}$$

### 4.1 `--portrait` (`1080x1920`, Macro Close-Up `scale 1.24x - 1.78x`)

| Vertical Zone | Y Range (px) | Content Role | Hard Constraints |
| :--- | :--- | :--- | :--- |
| **Top Social HUD Margin** | `0 - 160` | Clean obsidian atmosphere | Never place critical headings or generic scene badges here |
| **Opening Top Hook** | `176 - 460` | First-scene `top-hook` Kinetic Text | Keep top-hook dark scrim behind text; start UI hero below `screenY = 500` during hook beats |
| **Primary UI & 3D Hero** | `240 - 1290` | Focused Web Modal / Card or `IPhone3DMockup` (`width: 470`, `translateY: -182`) | Leave `>= 80px` clear breathing gap above the lower text zone |
| **Bottom Text Band** | `1320 - 1642` | `bottom-impact` Context Lockup (`bottom: 278`) or `--caption` (`bottom: 284`) | Clean gradient scrim; zero rectangular caption card boxes |
| **Bottom Social HUD Safe** | `1650 - 1920` | Gradient fade into dark floor | Keep empty of captions/CTAs so TikTok/Reels overlays never obscure copy |

### 4.2 `--landscape` (`1920x1080`, Wide Cinema `scale 1.04x - 1.30x`)

| Region | Coordinates / Rule | Content Role |
| :--- | :--- | :--- |
| **Full-Stage Web Framing** | `scale: 1.06 - 1.28`, `x: 0..105`, `y: -12..-48`, gentle `rotateX: 3..8 deg` | Shows wide multi-column layouts, tables, and charts cleanly inside `1920x1080` |
| **Lower-Left Typography Anchor** | `left: 68px`, `bottom: 48px` (`bottom` scrim `300px`) | Anchors `--context` lockup on bottom-left while product hero shines center-right |
| **3D iPhone Asymmetric Split Stage** | `IPhone3DMockup` at `translateX: +340px`, `translateY: -6px`, `width: 375..390` | Prevents 3D Titanium phone from overlapping lower-left kinetic headlines or centered modals |
| **3D Hardware Focus Pan** | Shift background web camera slightly (`x: -140px`) when phone holds right-of-center | Creates intentional Z-space parallax between blurred web cockpit and razor-sharp 3D phone |

**Generic Badge Elimination Rule**: Floating top badges (`01 STEP NAME`) steal headroom inside both `--portrait` and `--landscape`. Never render generic top pill badges.

---

## 5. Proportional `--context` Typography vs `--caption` Synced Overlay

### 5.1 Proportional Context Lockup Architecture (`CinematicKineticText.tsx`)

1. **Title-Case Sans Context Lead (Replaces Tiny Monospace HUD Kickers)**:
   - Font: `fontSans` SemiBold `600`, Title Case (`"Pusat Kendali Toko"`, NOT `"BERES TANPA RIBET"`), `-0.012em` letter spacing, `#cbd5e1` with soft legibility shadow, **ZERO flanking horizontal dashes**.
   - Proportional Scale Harmony: `29px` portrait / `22px` landscape (`~1:2.85` ratio against `80-104px` display headlines).
2. **Auto-Proportional Display Headline**:
   - Compute line font size dynamically per character count (`fitSize = Math.floor(maxWidthPx / Math.max(8, text.length * 0.64))`) clamped inside portrait `[76..106]px` or landscape `[62..82]px`, paired with `whiteSpace: "nowrap"`.
3. **Optical Blur-to-Sharp Mask Reveal & Metallic Fill**:
   - Words rise from `overflow: hidden` (`translate3d(0, 115% -> 0%, 0)`) while clearing optical `blur(8px -> 0px)` (`2.5` frames per word stagger).
   - Tracking tightens `+0.018em -> -0.036em` over the opening 14 frames; gradient text fills use clean outer `drop-shadow` depth.

### 5.2 `--context` vs `--caption` Copywriting Matrix (Strict Separation Rule)

In **`--context` mode**, kinetic typography must NEVER repeat what the Gemini voiceover is speaking. Use this contrast guide when scripting:

| Spoken Voiceover (`audio_studio.py`) | WRONG (Repeating VO = Caption!) | RIGHT for `--context` (Pillar / Strategic Context) |
| :--- | :--- | :--- |
| *"Katanya ERP itu ribet? Di Velolynx cuma hitungan menit!"* | `"ERP RIBET? / HITUNGAN MENIT!"` | `Standar Baru Cloud ERP` -> `TANPA INSTALASI / RUMIT.` |
| *"Daftar akun owner, verifikasi OTP email, ruang kerja privat siap otomatis!"* | `"DAFTAR OWNER / VERIFIKASI OTP."` | `Registrasi Pemilik Toko` -> `IDENTITAS OWNER / TERPROTEKSI.` |
| *"Bayar praktis pakai QRIS atau VA Midtrans, lunas langsung masuk onboarding!"* | `"BAYAR MIDTRANS / MASUK ONBOARDING."` | `Payment Gateway Resmi` -> `TRANSAKSI / TERVERIFIKASI.` |
| *"Tinggal undang karyawan, pilih role, kirim link lewat WhatsApp!"* | `"UNDANG KARYAWAN / KIRIM LINK WA."` | `Manajemen Hak Akses` -> `DELEGASI AMAN / SESUAI PERAN.` |
| *"Beres! Dashboard langsung jalan, bisnis rapi tanpa ribet!"* | `"BERES TANPA RIBET / LANGSUNG JALAN."` | `Pusat Kendali Toko` -> `OPERASIONAL / REAL-TIME.` |

When **`--caption` mode** is selected instead, use `SyncedCaptionOverlay.tsx` wired directly to `VOICEOVER_CLIPS` so the viewer sees real-time word-highlighted captions synced cleanly to every spoken syllable.

---

## 6. WebGL PBR 3D iPhone Co-Registration (`IPhone3DMockup.tsx`)

- **Shared Optical Frustum**: Both Three.js `<ThreeCanvas>` and the CSS `390x844` Retina DOM overlay lock to exact `FOV = 34 deg` (`focalPx = (vpH / 2) / tan(17 deg)`, `camZ = focalPx / 100`), matching physical `FRONT_GLASS_Z` offset in exact pixel space with `ZYX` Euler order.
- **Dramatic Angle -> Readable Flat Hold**: Enter from `rotateY = +/- 50 deg..52 deg`, `rotateX = 18..20 deg`, `rotateZ = +/- 6 deg` across `28-38` frames using `SMOOTH_3D_SWEEP`, hold **dead-flat `(0, 0, 0)` for `>= 45` frames** while UI taps and status confirmations animate clearly, then subtly turn out across the final `16-24` frames.

---

## 7. Pro Cinematography Flag Reference (`UnifiedPageCamera.tsx` + `ScrollPopupSelect.tsx`)

### 7.1 Velocity & Interpolation Curves (`--motion_curve`)
`UnifiedPageCamera` accepts `motionCurve` (global) or per-keyframe `curve` overrides via `evaluateMotionCurve()`:

| Curve Profile | Math / Control Points | Enterprise Motion Effect |
| :--- | :--- | :--- |
| **`hermite-c1`** *(Default)* | Fritsch-Carlson C1 cubic spline | Smooth continuous velocity across 3+ camera knots without overshoot or stop-start kinks. |
| **`ease-bicubic`** | `cubic-bezier(0.22, 1, 0.36, 1)` | Fast weighted entry with silky deceleration; signature Stripe / Linear card & scroll feel. |
| **`expo-snap`** | `cubic-bezier(0.16, 1, 0.3, 1)` | Aggressive front-loaded snap velocity into heavy settle; ideal for macro zoom punches and CTA confirmations. |
| **`smooth-sweep`** | `cubic-bezier(0.38, 0, 0.2, 1)` | Sustained mid-arc momentum for crane sweeps (`frog-to-front`), orbital arcs, and 3D hardware turns. |
| **`constant`** | Stepped frame-hold (`t < 1 ? 0 : 1`) | Hard stop-motion editorial jump cuts for crisp schematic state switches. |
| **`linear`** | Uniform constant speed (`t`) | Telemetry progress fills, continuous conveyor ticks, and steady panning scans. |
| **`spring-settled`** | `Easing.spring({ damping: 200 })` | Critically damped physical push without bounce oscillation. |
| **`custom(x1,y1,x2,y2)`** | User cubic bezier tuple | Direct port from After Effects Speed Graph handles. |

### 7.2 Real Optical Aperture F-Stop Physics (`--lens_focus`)
Instead of arbitrary Gaussian blur numbers, pass real aperture f-numbers $N \in [1.4, 16]$ into `FocusRegion` (`fStop={1.8}`) or `UnifiedPageCamera` (`fStop={1.8}`), or pull focus mid-shot with `interpolateFStop(frame, [f0, f1], [1.8, 5.6])`:

| Aperture | Max Blur (`resolveLensFocus`) | Sibling Dim / Vignette | Cinematographer Intent |
| :--- | :--- | :--- | :--- |
| **`f/1.4` - `f/1.8`** | `10.5px - 13.5px` | Extreme dim (`0.22 - 0.25` op) + lens vignette | Dramatic macro isolation; forces total attention onto one CTA, KPI, or dropdown option. |
| **`f/2.8`** *(Default)* | `5.5px` | Balanced separation (`0.28` op) | Enterprise sweet spot: foreground pops razor sharp while workspace navigation stays subtly recognizable. |
| **`f/4.0` - `f/5.6`** | `1.6px - 3.2px` | Light soften (`0.44 - 0.65` op) | Instructional `--tutorial` clarity: users still read surrounding menu breadcrumbs while seeing focus target. |
| **`f/8.0` - `f/11`** | `0.0px - 0.9px` | Crisp global plane | Deep architectural overviews where every table column and widget must read sharp simultaneously. |

### 7.3 Projection Angles & Film Rigs (`--camera_angle` & `--camera_movement`)
Build film-accurate camera trajectories directly via `buildCameraMovementPath()`:
- **Angles (`--camera_angle`, alias `--camera_angel`)**: `eye-level` (`0, 0, 0`), `frog-view` (`-21 deg X, +7.5 deg Y`, monumental low-angle look-up), `birds-eye` (`+24 deg X`, tabletop overhead), `isometric` (`+15 deg X, -18 deg Y`), `dutch-low` (`-3.2 deg Z` tension tilt), `three-quarter` (`+10 deg X, -20 deg Y`), or `custom(rx, ry, rz, perspective)`.
- **Movements (`--camera_movement`)**: `frog-to-front` (low worm's-eye entrance ascending smoothly into dead-level front lock), `bird-to-eye`, `dolly-push`, `dolly-pull`, `truck-pan`, `orbit-arc`, `pedestal-rise`, `pedestal-drop`, `steadicam-float`.
- **Perceptual Zoom (`--camera_zoom` + `perceptualZoom={true}`)**: Uses logarithmic scale progression `s0 * (s1 / s0)^easedT` paired directly with `--motion_curve` so optical zoom feels perceptually steady even across deep macro ranges (`macro-tight: 1.08 -> 1.72`, `medium-punch: 1.04 -> 1.38`).

### 7.4 Interactive Dropdown Scroll & Rack Focus (`--scroll_pop_up`)
When auditing real React/Tailwind/CSS forms that use `<select>`, role dropdowns, or workspace filter selectors, combine **`--scroll_pop_up`** with `--highlight-popup` / `--highlight-inplace`:
1. Render **`ScrollPopupSelect`** (`trigger tap -> unfolded floating option drawer -> velocity-curved list scroll -> target lock bounce`).
2. Simultaneously pair **`buildCameraMovementPath` + `perceptualZoom` + `interpolateFStop`** so selecting an option smoothly zooms and pulls lens rack focus straight onto the updated card/result unlocked by that selection.

### 7.5 Dynamic Duration Budgeting (`--duration`)
Always run before writing scripts when a target duration (`--duration=30s`, `45s`, `60s`) is given:
```bash
uv run scripts/audio_studio.py budget --duration 45s --scenes 6 --wpm 130 --output-json budget.json
```
This outputs exact per-scene frame counts compensating for `transitionFrames`, `voStartSec`, `voMaxEndSec`, and strict spoken word caps (`maxSpokenWords`) so natural `1.000x` Gemini Flash TTS never overruns cut points.
