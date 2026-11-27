# Motion Cinematography Engine: Curves, Optics, 3D Rigging, Cuts & Interaction Math

Technical reference for every Remotion template inside `skills/code-to-motion/templates/`:
- `UnifiedPageCamera.tsx` (Camera rigs, curves, aperture optics, tempo presets, `FocusRegion`, `FocusCard3D`)
- `CinemaTransitions.tsx` (`cinemaGlide` & `resolveCutScene` multi-cut transition engine)
- `TouchEffectSurface.tsx` (`--touch_mode_effect` tactile/pudding/ripple/prismatic/back-glow surfaces)
- `CursorSpotOverlay.tsx` (`--cursor_spot` pointer trajectory & synced click spotlight)
- `SlideAndStackChoreography.tsx` (`--slide_animation` DOF slides & `--stacking_content` Z-deck)
- `MobileContextSwitcher.tsx` (`--swipe_action` finger swipe & `--swipe_use_button`)
- `Gallery3DMotion.tsx` (`--3D_galery_motion` radial explode + orbital Z-depth gallery)
- `DataAndSynergyMotion.tsx` (`--chart_animation`, `--node_animation`, `--number_animation`)
- `MotionShowcasePrimitives.tsx` (`Carousel3DRing`, `ArcFanShowcase`, `KineticTextFX`, `MorphStateButton`, `ParticleGlobeStage`, `ProgressiveEdgeBlur`, `StackedPopupDeck`, `MacroZoomPopupStage`, `LiquidMetricCard`, `BorderBeamCard`, `DetentBottomSheet`, `RefractiveGlassTabs`, `ChartCrosshairLens`, `TactileGravityDock`)
- `Mobile3DMockup.tsx` (Real WebGL PBR 3D smartphone model; `IPhone3DMockup.tsx` re-export alias)

---

## 1. Motion Curves & Fritsch-Carlson Splines (`UnifiedPageCamera.tsx`)

### 1.1 Fritsch-Carlson C1 Monotone Cubic Hermite Spline (`sampleSmoothSpline`)
Guarantees continuous C1 velocity across 3+ camera knots without stop-start kinks or cubic overshoot:
- Boundary tangents (`0.65 * d`) prevent abrupt dead-stops at transitions.
- Interior tangents flatten to `0` on direction reversal ($d_{k-1} \cdot d_k \le 0$) and use harmonic weighting otherwise.

### 1.2 Velocity Curves (`--motion_curve` -> `evaluateMotionCurve`)
| Curve Name | Mathematical Profile | Cinematic Role |
| :--- | :--- | :--- |
| **`hermite-c1`** *(Default)* | Fritsch-Carlson C1 spline | Smooth multi-point panning across dashboards. |
| **`ease-bicubic`** | `cubic-bezier(0.22, 1, 0.36, 1)` | Signature weighted card glide & dropdown scroll settle. |
| **`expo-snap`** | `cubic-bezier(0.16, 1, 0.3, 1)` | Fast punch arrival into long damped settle (`--extream_mode`, CTA locks). |
| **`smooth-sweep`** | `cubic-bezier(0.38, 0, 0.2, 1)` | Camera orbital arcs and `Mobile3DMockup` (`+-50 deg -> 0 deg`) sweep. |
| **`constant`** | Stepped frame hold | Crisp editorial jump state flips without easing blur. |
| **`linear`** | Constant velocity `t` | Continuous orbital rotation, chart tracer playback, and waveform scans. |
| **`spring-settled`** | Critically damped spring | Zero-overshoot heavy lock for modal inspections. |
| **`custom(x1,y1,x2,y2)`** | User bezier handle | Custom curve imported from external motion spec. |

---

## 2. Tempo Presets (`resolveTempoPreset`) & Dynamic Word Budgeting (`audio_studio.py`)

| Flag | BPM | Target WPM | Transition Overlap | Zoom Multiplier | Default Curve | Hold Ratio |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`--extream_mode`** *(or `--extreme_mode`)* | `142` | `155` | `10f` (`0.33s`) | `1.18x` | `expo-snap` | `0.42` |
| **`--regular_mode`** | `120` | `130` | `16f` (`0.53s`) | `1.00x` | `ease-bicubic` | `0.60` |
| **`--slow_mode`** | `96` | `108` | `22f` (`0.73s`) | `0.88x` | `hermite-c1` | `0.78` |

Pass `--tempo extreme|regular|slow` to `audio_studio.py budget --duration <sec>` so frame durations and spoken word limits align mathematically with the chosen scene BPM and cut duration.

---

## 3. Optical Depth-of-Field (`--lens_focus`), Camera Rigs & Highlights

- **Real Aperture Physics (`resolveLensFocus(fStop)`)**: Maps $N \in [1.2, 16]$ to Circle-of-Confusion defocus radius (`~13.5px` bokeh at `f/1.4`, `5.5px` at `f/2.8`, `~2.1px` at `f/5.6`, `0px` at `f/11`), sibling dim, and lens vignette opacity.
- **Rack Focus (`interpolateFStop`)**: Pulls f-number smoothly across frames when shifting focus from controls to results.
- **Camera Projection Angles (`--camera_angle`, alias `--camera_angel`)**: `eye-level`, `frog-view` (`-21 deg X, +7.5 deg Y`), `birds-eye` (`+24 deg X`), `isometric`, `dutch-low`, `three-quarter`, and `custom(rx, ry, rz, perspective)`.
- **Camera Rig Trajectories (`--camera_movement`)**: `frog-to-front`, `bird-to-eye`, `dolly-push`, `dolly-pull`, `truck-pan`, `orbit-arc`, `pedestal-rise`, `pedestal-drop`, `steadicam-float`.
- **Logarithmic Perceptual Zoom (`perceptualZoom`)**: Evaluates $s_0 \cdot (s_1 / s_0)^{easedT}$ so macro zoom feels constant-rate to human vision.
- **`FocusCard3D` Annotation Sizing**: Supports `annotationFontSize` (default `15px`) and `annotationPadding` (default `"7px 16px"`) so edge labels read sharply at both 1080p and mobile viewports.

---

## 4. Cut Scene Library (`--cut_scene` in `CinemaTransitions.tsx`)

`resolveCutScene(mode, options)` wraps `@remotion/transitions` into deterministic CSS/clip-path/compositor transitions:

| Cut Mode | Mechanism & Feel | Best Pairing |
| :--- | :--- | :--- |
| **`mix`** | Rotates cleanly across tempo-matched transitions (`whip_pan`/`zoom_through`/`stinger`/`glitch_flash` for `extream_mode`; `match_cut`/`stinger`/`whip_pan`/`zoom_through`/`light_leak`/`fade` for `regular_mode`; `fade`/`ease_out`/`light_leak`/`ease_in` for `slow_mode`). | Default multi-scene promo & explainer showcase. |
| **`stinger`** *(alias `stringer`)* | Skewed brand-accent motion ribbon wiping across the lens cut point (`10f - 18f`). | Branded chapter flips, feature highlights, CTA reveals. |
| **`whip_pan`** | Directional speed-ramped camera whip (`+-380px`) with peak horizontal motion blur. | Energetic workflow hops, before/after contrasts. |
| **`zoom_through`** | Crash optical zoom through the outgoing viewport (`1.0 -> 1.65x`) into incoming `0.72 -> 1.0x`. | Entering a modal, mobile screen, or dashboard drilldown. |
| **`match_cut`** | Axis-locked scale & translation continuity transition. | Linking desktop state directly to equivalent mobile view. |
| **`iris`** | Circular aperture wipe (`clipPath: circle(...)`). | Focused reveal of centered badges, 3D hardware, or logos. |
| **`light_leak`** | Warm anamorphic optical flare wash across smooth dissolve. | Emotional hero hooks, milestone payoffs, customer outcomes. |
| **`fade` / `ease_in` / `ease_out`** | Clean S-curve dissolve, accelerating push out, or expo decelerating arrival. | Instructional `--slow_mode` tutorials. |
| **`glitch_flash`** | Brief exposure flash + horizontal micro-jitter centered cleanly at transition midpoint (`t = 0.48`). | High-BPM `--extream_mode` social hooks & urgent CTAs. |
| **`glide`** (`cinemaGlide`) | Legacy 18-frame optical whip-glide preserved 100% unchanged. | Subtle continuity across same-app panels. |

---

## 5. Interaction, Swipe, 3D Gallery & Data Synergy Components

1. **`TouchEffectSurface.tsx` (`--touch_mode_effect`)**: Deterministic `useCurrentFrame()` animations (no CSS keyframes that flicker under multi-worker Chromium capture). Supports `codebase` / `tacticle_touch` / `tactile_touch` (Neumorphic hover lift + inset sink + spring rebound), `pudding_touch` (damped sinusoidal squash-and-stretch), `water_ripple` (dual radial waves), `highlighted_animated_prismatic_line` (frame-driven conic border beam), and `back_glow` (volumetric radial pulse).
2. **`CursorSpotOverlay.tsx` (`--cursor_spot`)**: Curve-interpolated pointer paths with click dip and effect-matched ripple/prismatic/glow feedback bursts.
3. **`SlideAndStackChoreography.tsx` (`--slide_animation`, `--stacking_content`)**: `SlideFocusDeck` blends directional slide + aperture `resolveLensFocus` blur + 3D tilt; `StackingProductDeck` manages Z-sorted multi-card stacks cycling cleanly forward.
4. **`MobileContextSwitcher.tsx` (`--swipe_action`, `--swipe_use_button`)**: Drives horizontal panel transitions with either fingertip swipe indicator + drag roll (`swipe_action`) or pressed `TouchEffectSurface` buttons (`swipe_use_button`).
5. **`Gallery3DMotion.tsx` (`--3D_galery_motion`)**: Computes circular/elliptical 3D coordinates `(x, y, depth = sin(theta))` per feature item relative to any center brand node, sorting CSS `zIndex` so items genuinely orbit both in front of and behind the hub while applying physical `resolveLensFocus` rear bokeh.
6. **`DataAndSynergyMotion.tsx` (`--chart_animation`, `--node_animation`, `--number_animation`)**:
   - `AnimatedNumber`: Curve-eased numeric interpolation formatted via `Intl.NumberFormat` with `tabular-nums` stabilization.
   - `CinematicChart`: Staggered bars, stroke-dashoffset line/area tracer draws, and ring-segment donut charts.
   - `SynergyNodeGraph`: Renders node clusters inside a 3D perspective stage with cubic Bezier signal conduits (`cubicBezierPoint(p0..p3, pulseT)`) and optical f-stop blur isolating non-active nodes.
7. **`Mobile3DMockup.tsx`**: Shared optical frustum (`FOV = 34 deg`, `focalPx = (vpH / 2) / tan(17 deg)`) locking Three.js PBR metallic phone chassis and `390x844` Retina DOM child content to zero-slip pixel alignment (`IPhone3DMockup.tsx` re-exports transparently).

3. **Stage Polarity, Anti-Wallpaper Diversity & Deep Macro Director Standards**:
   - **Never spam one blurred dashboard behind every widget**: alternate dark architectural grids, editorial spotlights, light-mode contrasting studio stages, isolated native IDE chrome (e.g., Antigravity dark graphite), and deep macro (`1.65x - 2.30x`) real app routes.
   - **Layer Complementary Modes During Macro Camera Motion**: Pair `--tilt_shift_macro` (`1.62x+`), `--lens_focus` rack pulls, `--highlight-inplace`, `--border_beam`, `--number_animation`, and `--chart_animation` cleanly inside one cohesive shot while keeping kinetic/scrim layers at `zIndex: 1` behind sharp foreground typography (`zIndex: 20`).
   - **Zero-Full-Beam & Precision Cursor Halo**: Keep perimeter beams strictly under `<= 110 deg` traveling stroke arcs (`fill="none"` / `maskComposite: "exclude"`) with zero interior gradient washes, and keep `CursorSpotOverlay` soft (`spotRadius <= 92px`, `opacity <= 0.22`) landing mathematically on target coordinates.

---

## 6. Extended Showcase Primitives & Motion Reference Atlas

For expanded visual archetypes curated in [motion-reference-atlas.md](motion-reference-atlas.md) (cylindrical rings, radial fans, 60fps morph buttons, deterministic text scrambles/diffs, Fibonacci globes, progressive edge blurs, stacked notification decks, macro close-up camera dives with popups/bottom sheets, and liquid-fill metrics), use `MotionShowcasePrimitives.tsx`:
- **`Carousel3DRing`**: Depth-sorted 3D cylindrical ring with `resolveLensFocus` rear bokeh and front spotlight lift.
- **`ArcFanShowcase`**: Dual-mode semicircular arc (`variant="arc"`) and layered fanned deck (`variant="fan"`) synced cleanly to indicator dots.
- **`KineticTextFX`**: Frame-deterministic `scramble`, 3D perspective `roll3d`, and strikethrough/pill `diff` reveals without unseeded randomness.
- **`MorphStateButton`**: Stateful `idle -> press -> spinner -> shake -> checkmark` CTA paired with frame-driven orbiting conic rim glow.
- **`ParticleGlobeStage`**: Depth-sorted Fibonacci sphere SVG projection with zero runtime Canvas/CSS-keyframe flicker.
- **`ProgressiveEdgeBlur`**: Stacked vertical gradient-masked `backdropFilter` edge strips softening portrait/landscape scroll boundaries.
- **`StackedPopupDeck`**: Spring-expanded stacked toast/audit notification deck matching Subframe `Notification deck`.
- **`MacroZoomPopupStage`**: Perceptual `1.04x -> 1.68x` macro camera dive + `f/1.8` optical rack-blur background dim + Z-space center popup or shared-element bottom sheet.
- **`LiquidMetricCard`**: Dual-frequency sine-wave SVG liquid fill rising smoothly per frame for financial metrics.
- **`BorderBeamCard`**: Orbiting conic-gradient perimeter trace synchronized per frame cleanly over rounded hairline cards (`border-beam`).
- **`DetentBottomSheet`**: Multi-detent mobile bottom sheet (`peek -> half -> full`) driven cleanly via spring physics and background blur (`snap-sheet`, `#2126`).
- **`RefractiveGlassTabs`**: Sliding pill lens applying deterministic velocity-coupled squash-and-stretch plus rim specular highlights (`Glass Tabs`, `fluid-tab-rail`).
- **`ChartCrosshairLens`**: Frame-scrubbed polyline chart with dashed hairline crosshair, ringed dot lock, and `tabular-nums` HUD (`chart-crosshair`).
- **`TactileGravityDock`**: Proximity-scaled dock toolbar packing sibling offsets inside a frosted expandable dock shell (`magnifying-dock`).
