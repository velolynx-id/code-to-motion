# Motion Reference Atlas & Deterministic Remotion Choreography Blueprints

Curated pattern library and deterministic mathematical blueprints distilled from live browser audits of leading web motion catalogs, 60fps mobile app archives, automated showreel systems, and zero-dependency React interaction primitives.

Use these patterns to elevate `code-to-motion` compositions while keeping **exact-source JSX and codebase styling parity** front and center.

---

## 1. Curated Motion Design Reference Directory (6 Inspected Sources)

| Source | Live Scale & Taxonomy | Extracted Motion, Camera & Popup Techniques |
| :--- | :--- | :--- |
| **[scrolltide.co/components](https://www.scrolltide.co/components)** | **132** Components (`Button`, `3D`, `Navigation`, `Card`, `Text`, `Input`, `Loader`, `Background`), **172** GPU Shaders (`Gradient`, `Aurora`, `Metal`, `Halftone`, `Swirl`, `Voronoi`, `Flame`), **24** Sections, **14** UI Screens, **156** Templates | `Parapet` (2D map tap -> macro zoom into selection -> 3D camera swoop down into scene), `Glass Tabs` (thick refractive glass indicator bending underlying bar with spring squash-and-stretch), `Slosh Pots` (liquid-fill metric cards), `Orbit Showcase` (wraparound cylindrical 3D slices), `FanDeck`, `ArcCarousel`, `CarouselRing`, `ParticleGlobe`, `GlowRingButton`, `Morph Pill Card`, `Zoom Ring`. |
| **[subframe.com/motion](https://www.subframe.com/motion)** | **309** MIT-licensed zero-dependency React examples (`147` Components & interactions, `97` Animation & motion, `66` WebGL & shaders) | Real verified code physics: `Inside the lens` (`35 deg` yaw / `12 deg` elevation orthographic projection matrix + `cubic-bezier(0.22, 1, 0.36, 1)` z-axis lens explosion), `Prism carousel` (`k = 155`, exponential damping `exp(-22 * dt)`, velocity shrink `1 - min(0.09, |v|*0.008)`), `Notification deck` (`translateY(expanded ? i*60 : i*10)`, `scale(1 - i*0.04)`), `A softer edge` (`8` stacked gradient-masked `backdropFilter` layers), `Text Scramble`, `3D Text Roll`, `Sentence Diff`, `Approval review`. |
| **[vanta.supply](https://vanta.supply)** | **630** visuals across 4 Vaults: `Materials` (281: Glass 100, Chrome/Iridescent 181), `Filament` (128 code-drawn line graphics across `Wireframe`, `Phase`, `Contour`, `Drift`, `Whirl`, `Optic`, `Aether`), `Shaders` (55 frosted capsules & neon orbs), `Particles` (166 ribbons & mounds) | Parameterized procedural controls (`Strands`, `Wave`, `Grid`, `Pit`, `Glow`, `Ink strength`, `Stream`, `Arms`) separating dark frosted glass surfaces from localized chromatic light sources and hairline wireframe fields. |
| **[60fps.design](https://60fps.design)** | **2,150** production mobile shots across **499** apps and **113** gesture/effect/element filters (`Drag`, `Pinch`, `Scrub`, `Bottom Sheet`, `Shared Element`, `Morph`, `Spring Physics`, `Blur`, `Zoom`) | `Plasma Duo` (#2126: shared-element card morphing smoothly up into a full bottom sheet while background dims & blurs), `Airbnb` (#2150: stacked cards fanning outward via spring physics), `Revolut` (#2118 coachmark border pulse & #2120 modal particle disintegration), `Recollect Pro` (#2091: sheet-to-full-page morph), `Pool` (#2058: grid-to-detail spatial zoom). |
| **[reelfolio.io](https://reelfolio.io)** | **270+** automated showreel templates (`16:9`, `9:16`, `1:1`, `4:5`, `1080p` / `4K`, e.g. `24s · 12 shots`) with `Media scale` + `Motion duration` + `Border radius` tuning | `Comet` (3D curved arc entry over oversized background typography -> sharp hold -> upward blur exit), `Loupe` (liquid glass magnifier sliding over contact sheet until sharp lock), `Unveil` (center-outward popup scale reveal), `Rise` (zoom out hero + rising stacked layers), `Folio` (3D folder fan spill), `Rolodex`, `Reveal`, `VFlip`, `Snap`, `Orbit`. |
| **[motionin.design](https://motionin.design)** | **54** interactive web sections (`Portfolio` 21, `Hero` 10, `Interactive` 8, `Product Showcase` 5, `Immersive` 4; **9 Free** + **45 Paid**) | Live WebM + canvas/Three.js/GSAP sections (`Atlas`, `Pantheon`, `Folio`, `Cinema Reel`, `Momentum Slider`, `Drag Gallery`, `Membrane`, `Shape Trail`, `Liquid Type`); dark `#0a0a0a` editorial aesthetic pairing display type (`Anton`, `Archivo Black`, `Fraunces`) with eased card reveals (`v2-reveal`). |

---

## 2. Deterministic Remotion Choreography Blueprints (16 Archetypes)

Every animation executed inside Remotion MUST be strictly frame-deterministic (`useCurrentFrame()`, `interpolate()`, `spring()`, `evaluateMotionCurve()`). Never use CSS `@keyframes`, CSS `transition`, or unseeded random calls.

### 2.1 3D Cylindrical Carousel Ring (`CarouselRing` / `CircularSlider`)
- **Geometry**: Distribute $N$ cards around a cylinder of radius $R$ with step angle $\Delta\theta = \frac{2\pi}{N}$.
- **Frame Kinematics**:
  - `theta_i = baseAngle_i + (frame * speedDegPerFrame) * (Math.PI / 180)`
  - `depth_i = Math.cos(theta_i)` (`+1` at front center, `-1` at rear back)
  - CSS 3D transform: `translate(-50%, -50%) rotateY(${thetaDeg}deg) translateZ(${radius}px)` inside `perspective: 1200px`.
  - Front spotlighting: scale `interpolate(depth_i, [-1, 1], [0.84, 1.08])`, brightness `interpolate(depth_i, [-1, 1], [0.45, 1.0])`, and rear aperture defocus `Math.max(0, 0.45 - depth_i) * resolveLensFocus(fStop).maxBlurPx`.
- **Template Export**: `Carousel3DRing` in [MotionShowcasePrimitives.tsx](../templates/MotionShowcasePrimitives.tsx).

### 2.2 Semicircular Radial Arc Showcase (`ArcCarousel`)
- **Geometry**: Spread cards evenly across an upper fan arc (`maxSpanDeg ~ 110 deg`) around radius $R$ above a centered context title.
- **Frame Kinematics**: Compute continuous `activePos` across `switchFrames` using `evaluateMotionCurve(t, curve)`. For relative offset `offset = i - activePos`:
  - `angleRad = (offset * angleStepDeg) * Math.PI / 180`
  - `x = Math.sin(angleRad) * arcRadius`
  - `y = (1 - Math.cos(angleRad)) * (arcRadius * 0.48)`
  - `rotateZ = offset * angleStepDeg * 0.85`
- **Template Export**: `ArcFanShowcase` (`variant="arc"`) in [MotionShowcasePrimitives.tsx](../templates/MotionShowcasePrimitives.tsx).

### 2.3 Fanned 3D Card Deck (`FanDeck` / `FanCarousel` / `Airbnb Card Split`)
- **Geometry**: Layer 3 to 5 cards anchored near bottom-center (`transformOrigin: "50% 88%"`) with symmetric lateral offsets (`x = offset * spreadX`, `y = Math.abs(offset) * dropY`) and angular tilt (`rotateZ = offset * 8.5 deg`, `rotateY = -offset * 6.5 deg`).
- **Frame Kinematics**: Cycle `activePos` with `evaluateMotionCurve` and sync active indicator dots below the deck.
- **Template Export**: `ArcFanShowcase` (`variant="fan"`) in [MotionShowcasePrimitives.tsx](../templates/MotionShowcasePrimitives.tsx) and `StackingProductDeck` in [SlideAndStackChoreography.tsx](../templates/SlideAndStackChoreography.tsx).

### 2.4 Spotlight Expanding Accordion Cards (`ExpandedCards` / `SpotlightCarousel`)
- **Geometry**: Horizontal strip of 3 to 5 feature cards inside a dark neutral container (`1px` subtle borders).
- **Frame Kinematics**: Interpolate width allocation weights smoothly between inactive (`brightness: 0.52`) and expanded active card (`flex: 2.3`, crisp brightness, radial spotlight cone). Pairs cleanly with `FocusRegion`.

### 2.5 Layered Numbered Folder & Metric Bookmark Cards (`CardFolder` / `CardBookmark`)
- **Geometry**: Overlapping tabbed cards indexed `01`, `02`, `03` with stepped header tabs or compact metric highlights (`+240%`, revenue milestones, workflow steps).
- **Frame Kinematics**: Trigger staggered upward Y reveals (`translateY(28px -> 0)`) combined with curved numeric count-up (`AnimatedNumber`).

### 2.6 Orbiting Conic Rim Glow & Particle Halo (`GlowRingButton` / `SandHalo`)
- **Mechanism**: Drive perimeter highlight angle directly per frame:
  - `deg = (frame * 3.8) % 360`
  - Rim gradient: `conic-gradient(from ${deg}deg, transparent 0deg, ${accentColor} 58deg, transparent 118deg)`.
- **Template Export**: `MorphStateButton` (`glowRing`) in [MotionShowcasePrimitives.tsx](../templates/MotionShowcasePrimitives.tsx) and `TouchEffectSurface` (`highlighted_animated_prismatic_line`) in [TouchEffectSurface.tsx](../templates/TouchEffectSurface.tsx).

### 2.7 Kinetic Typography Suite (`Text Scramble`, `3D Text Roll`, `Diff Revision`, `Dual Marquee`)
- **Deterministic Text Scramble**: Lock settled prefix count `lockedCount = Math.floor(easedProgress * chars.length)` and pick unlocked glyphs via deterministic hash `((idx * 31 + tick * 17) % glyphs.length)`.
- **3D Text Roll**: Per-character stagger delay `rotateX(-88deg -> 0deg)` inside `perspective: 720px`.
- **Animated Sentence / Diff Revision**: Horizontal strike sweep (`scaleX: 0 -> 1`) over `previousText` while `text` rises cleanly into an accent highlight pill.
- **Template Export**: `KineticTextFX` (`variant="scramble" | "roll3d" | "diff"`) in [MotionShowcasePrimitives.tsx](../templates/MotionShowcasePrimitives.tsx).

### 2.8 60fps Mobile Micro-Interaction Suite (`60fps.design` Patterns)
- **State-Morphing CTA Button**: Sequential `idle -> tactile press dip (0.94) -> circular stroke spinner -> damped error shake (optional) -> spring width/color morph -> SVG checkmark draw`.
- **Shimmer Skeleton -> Data Crystallization**: Sweep a diagonal linear-gradient specular band (`x: -100% -> 200%`) across placeholder rows before resolving crisp live metrics.
- **Template Export**: `MorphStateButton` in [MotionShowcasePrimitives.tsx](../templates/MotionShowcasePrimitives.tsx) and `MobileContextSwitcher` in [MobileContextSwitcher.tsx](../templates/MobileContextSwitcher.tsx).

### 2.9 Generative Ambient Backdrops (`ParticleGlobe` / Fibonacci Point-Cloud)
- **Fibonacci Sphere Projection**: Distribute $N$ points cleanly across sphere surface using golden angle `Math.PI * (3 - Math.sqrt(5))`, pitch by `tiltXDeg`, sort back-to-front by `z`, and modulate dot radius + alpha cleanly in SVG.
- **Template Export**: `ParticleGlobeStage` in [MotionShowcasePrimitives.tsx](../templates/MotionShowcasePrimitives.tsx).

### 2.10 Scroll-Linked 3D Hero Object + Exploded Optical Layers (`Inside the lens`)
- **Choreography**: Project exploded hardware/UI layers along a `35 deg` yaw / `12 deg` elevation axis using `cubic-bezier(0.22, 1, 0.36, 1)`, scaling ground shadow softly as depth separates.

### 2.11 2x2 Split-Screen Contrast Showreel (`reelfolio.io`)
- **Choreography**: Divide `1920x1080` (`gap: 16px`, hairline borders) into 4 synchronized viewports contrasting live UI dimensions simultaneously before diving into a macro detail shot.

### 2.12 Infinite Vertical 3-Column Bento Masonry Reel (`scrolltide.co/components` / `Rolodex`)
- **Choreography**: Glide 3 vertical columns continuously upward via `(frame * pxPerFrame) % loopHeight` at subtly varied column speeds inside a gradient-masked container (`overflow: hidden`) so cards loop endlessly without jarring cuts.

### 2.13 Progressive Multi-Layer Edge Blur (`subframe.com/motion` *A softer edge*)
- **Geometry & Optics**: Stack 6 to 8 full-bleed strip layers over top or bottom safe zones, each applying increasing `backdropFilter: blur(...)` masked through staggered alpha windows (`linear-gradient(transparent -> black -> transparent)`), softening scrolling cards beneath headlines without harsh solid black slabs.
- **Template Export**: `ProgressiveEdgeBlur` in [MotionShowcasePrimitives.tsx](../templates/MotionShowcasePrimitives.tsx).

### 2.14 Macro Close-Up Camera Dive -> Popup / Shared-Element Bottom Sheet (`Parapet` + `Plasma Duo` + `Reelfolio Unveil/Comet`)
- **Two-Beat Choreography (Solves "Camera Too Far / Popup Not Prominent")**:
  1. **Beat 1 (Macro Camera Dive)**: Start in 3D frog/three-quarter tilt (`startTiltX = -14..+12 deg`, `startScale = 1.04x`), then dive via logarithmic `perceptualZoom` (`s0 * (s1/s0)^easedT`) straight to `1.55x - 1.78x` centered directly on `(focusX, focusY)` of the real audited component.
  2. **Beat 2 (Optical Rack Focus + Elevated Popup / Bottom Sheet)**: Pull aperture shallow (`resolveLensFocus(f/1.8)`) to blur and dim the zoomed background canvas while springing a sharp foreground element either out from center Z-space (`popupVariant="center-card"`, like `Reelfolio Unveil` / `FocusCard3D`) or sliding up cleanly from the lower safe edge (`popupVariant="bottom-sheet"`, like `60fps.design Plasma Duo` / `Recollect Pro`).
- **Template Export**: `MacroZoomPopupStage` in [MotionShowcasePrimitives.tsx](../templates/MotionShowcasePrimitives.tsx).

### 2.15 Stacked Toast / Audit Deck Expansion (`subframe.com/motion` *Notification deck*)
- **Frame Kinematics**: Layer $K$ cards stacked compactly at `translateY(i * collapsedGap) scale(1 - i * 0.045)`, then smoothly expand via damped spring at `expandFrame` into spaced readable cards (`translateY(i * expandedGap) scale(1)`), ideal for live sync notifications, multi-warehouse stock allocations, or HPP propagation logs.
- **Template Export**: `StackedPopupDeck` in [MotionShowcasePrimitives.tsx](../templates/MotionShowcasePrimitives.tsx).

### 2.16 Liquid-Fill Finance Metric Cards (`scrolltide.co` *Slosh Pots*)
- **Geometry**: Render a Dark Ocean card partially filled by a dual-frequency SVG sine wave (`y = baseY + A1*sin(kx + w*frame) + A2*cos(1.6*kx - 0.8*w*frame)`) rising cleanly to `fillPercent` so revenue realization, escrow ratio, or target progress feels tangibly alive.
- **Template Export**: `LiquidMetricCard` in [MotionShowcasePrimitives.tsx](../templates/MotionShowcasePrimitives.tsx).

### 2.17 Orbiting Perimeter Beam Card (`subframe.com/motion/border-beam` + `vanta.supply`)
- **Geometry & Layering**: Apply `surfaceBg` and inset hairline box-shadow directly to the card container, wrap children inside an elevated content layer (`zIndex: 1`), and mount the frame-driven `conic-gradient(from deg, ...)` beam strictly on an absolute overlay (`inset: 0`, `padding: borderWidth`) using CSS `maskComposite: "exclude"` / `WebkitMaskComposite: "xor"` so the beam traces only the border outline without ever bleeding into translucent card interiors.
- **Template Export**: `BorderBeamCard` (`--border_beam`) in [MotionShowcasePrimitives.tsx](../templates/MotionShowcasePrimitives.tsx).

### 2.18 Multi-Detent Bottom Sheet (`subframe.com/motion/snap-sheet` + `60fps.design` #2126)
- **Frame Kinematics**: Steps cleanly across `["peek", "half", "full"]` height detents using `spring({ damping: 22, stiffness: 175, mass: 0.9 })` synchronized with background blur/dim (`rgba(2, 6, 23, dim * 0.52)`) and centered drag handle (`38x4px`).
- **Template Export**: `DetentBottomSheet` in [MotionShowcasePrimitives.tsx](../templates/MotionShowcasePrimitives.tsx).

### 2.19 Refractive Liquid-Glass Tab Rail (`scrolltide.co` *Glass Tabs* + `fluid-tab-rail`)
- **Frame Kinematics**: Moves active glass capsule smoothly via `resolveStepPosition`, computing single-frame velocity derivative to drive stretch/squash (`scaleX = 1 + |vel| * 1.4`, `scaleY = 1 - |vel| * 0.68`) and orbiting rim specular glint (`frame * 3.4 deg`).
- **Template Export**: `RefractiveGlassTabs` in [MotionShowcasePrimitives.tsx](../templates/MotionShowcasePrimitives.tsx).

### 2.20 Scrubbed Telemetry Crosshair (`subframe.com/motion/chart-crosshair`)
- **Geometry**: Draws SVG polyline + gradient fill via `clipPath`, then sweeps a dashed vertical hairline guide + ringed focus dot across data points alongside `fontVariantNumeric: "tabular-nums"` numeric readouts.
- **Template Export**: `ChartCrosshairLens` in [MotionShowcasePrimitives.tsx](../templates/MotionShowcasePrimitives.tsx).

### 2.21 Tactile Proximity Gravity Dock (`subframe.com/motion/magnifying-dock`)
- **Frame Kinematics**: Evaluates deterministic linear-proximity magnification `itemSize + maxBoostPx * strength * max(0, 1 - |pointer - center| / influencePx)` while dynamically packing sibling offsets (`preceding - expansion / 2`) inside a proportionally scaled frosted dock shell.
- **Template Export**: `TactileGravityDock` in [MotionShowcasePrimitives.tsx](../templates/MotionShowcasePrimitives.tsx).

---

## 3. Pattern-to-Flag & Template Mapping

| Motion Reference Pattern | Dedicated `--mode_name` & Companion Flags | Primary Template / Component |
| :--- | :--- | :--- |
| 50mm Oblique Macro + Tilt-Shift DOF (`Nijat 3D Camera`) | `--tilt_shift_macro` *(alias `--tilt_zoom`)* + `--smooth_camera --camera_movement=macro-oblique-drift --lens_focus=f/2.0` | `UnifiedPageCamera` (`tiltShiftDof`, `UnifiedPageCamera.tsx`) |
| Macro Close-Up Dive + Popup / Bottom Sheet (`Parapet`, `Plasma Duo`) | `--macro_popup=center-card\|bottom-sheet --camera_movement=frog-to-front --camera_zoom=macro-tight --lens_focus=f/1.8` | `MacroZoomPopupStage` (`MotionShowcasePrimitives.tsx`) & `FocusCard3D` (`UnifiedPageCamera.tsx`) |
| Progressive Optical Edge Blur (`A softer edge`) | `--edge_blur` *(opt-in for scrolling feeds only)* | `ProgressiveEdgeBlur` (`MotionShowcasePrimitives.tsx`) |
| Stacked Toast / Audit Deck (`Notification deck`) | `--stacked_notifications --explainer --highlight-popup` | `StackedPopupDeck` (`MotionShowcasePrimitives.tsx`) |
| Liquid-Fill Metric Cards (`Slosh Pots`) | `--liquid_card --promo --explainer --number_animation` | `LiquidMetricCard` (`MotionShowcasePrimitives.tsx`) |
| Orbiting Perimeter Beam (`border-beam`) | `--border_beam --outline_beam --highlight-popup --touch_mode_effect` | `BorderBeamCard` (`MotionShowcasePrimitives.tsx`) |
| Multi-Detent Bottom Sheet (`snap-sheet`, `#2126`) | `--bottom_sheet=peek\|half\|full --portrait --touch_mode_effect` | `DetentBottomSheet` (`MotionShowcasePrimitives.tsx`) |
| Refractive Liquid Tabs (`Glass Tabs`, `fluid-tab-rail`) | `--glass_tabs --tutorial --cursor_spot --touch_mode_effect` | `RefractiveGlassTabs` (`MotionShowcasePrimitives.tsx`) |
| Scrubbed Chart Crosshair (`chart-crosshair`) | `--chart_crosshair --explainer --chart_animation --number_animation` | `ChartCrosshairLens` (`MotionShowcasePrimitives.tsx`) |
| Proximity Magnifying Dock (`magnifying-dock`) | `--dock_magnify --tutorial --cursor_spot --promo` | `TactileGravityDock` (`MotionShowcasePrimitives.tsx`) |
| `CarouselRing` / `CircularSlider` / `Orbit` | `--carousel_3d --promo --stacking_content` | `Carousel3DRing` (`MotionShowcasePrimitives.tsx`) |
| `ArcCarousel` / `FanDeck` / `Airbnb Card Split` | `--arc_fan=fan\|arc --promo --stacking_content` | `ArcFanShowcase` (`MotionShowcasePrimitives.tsx`) & `StackingProductDeck` (`SlideAndStackChoreography.tsx`) |
| `Text Scramble` / `3D Text Roll` / `Diff` | `--kinetic_text_fx=scramble\|roll3d\|diff --kinetic_scrim --context` | `KineticTextFX` (`MotionShowcasePrimitives.tsx`) & `CinematicKineticText` (`CinematicKineticText.tsx`) |
| `GlowRingButton` / `60fps CTA Morph` | `--morph_button --outline_beam --tutorial --touch_mode_effect --cursor_spot` | `MorphStateButton` (`MotionShowcasePrimitives.tsx`) & `TouchEffectSurface` (`TouchEffectSurface.tsx`) |
| `ParticleGlobe` / Ambient Depth Backdrop | `--particle_globe --explainer --3D_galery_motion --node_animation` | `ParticleGlobeStage` (`MotionShowcasePrimitives.tsx`) & `Gallery3DMotion` (`Gallery3DMotion.tsx`) |
| `ScrollKey` / Tumbled Hardware Centerpiece | `--portrait / --landscape --swipe_action --swipe_use_button` | `Mobile3DMockup` (`Mobile3DMockup.tsx`) & `MobileContextSwitcher` (`MobileContextSwitcher.tsx`) |
| `Subframe SVG Workflow Diagram` | `--explainer --node_animation --chart_animation` | `SynergyNodeGraph` & `CinematicChart` (`DataAndSynergyMotion.tsx`) |
| Sensitive Field Privacy Shield | `--data=mock \| censored \| mock+censored \| real` *(alias `--privacy_blur`)* | `PrivacyBlurMask` (`PrivacyBlurMask.tsx`) |

### Deep Dissection Catalogs & Token-Efficient Query CLI
- List every selectable `--mode_name` flag cleanly: `uv run scripts/motion_catalog_lookup.py --list-modes`
- Full 309-component MIT code, easing curve, shadow, and 10-topic guidance dissection: [subframe-motion-deep-dissection.md](subframe-motion-deep-dissection.md)
- Live public/free audit across `scrolltide.co`, `vanta.supply`, `60fps.design`, `reelfolio.io`, and `motionin.design`: [six-site-styling-and-motion-dissection.md](six-site-styling-and-motion-dissection.md)
- Structured pattern & styling token lookup CLI (`uv run scripts/motion_catalog_lookup.py --query "..." --styling-tokens` over [motion-pattern-index.json](motion-pattern-index.json))

---

## 4. User-First Motion Restraint (Anti-Slop Rule)

Consistent with critique observed in production design communities: flashy 3D shaders and spinning widgets never compensate for unclear UX communication:
- **Clarity Over Flash**: Every macro zoom, popup card, or bottom sheet MUST magnify real extracted JSX layout, real domain data, and real state transitions from the target codebase.
- **Token Inheritance**: Pass exact repository colors (`surfaceBg`, `accentColor`, `borderColor`, `textColor`, `fontFamily`) into every primitive so every element belongs natively to the product.
- **Legible Portrait Pacing**: On `1080x1920`, hold readable macro close-ups and expanded popups (`0.9s+`) cleanly between headline top-hooks and synced bottom captions with zero occlusion.
