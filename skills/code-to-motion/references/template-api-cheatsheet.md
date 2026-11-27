# Template API Cheat-Sheet (`skills/code-to-motion/templates/`)

Read this compact reference instead of reading ~140 KB of raw TSX templates. Copy templates into `<remotion-dir>/src/components` with:
```bash
uv run scripts/session_brain.py copy-templates --project-dir <remotion-dir> --dest-subdir src/components --names all
```

## Core Camera & Text
- **`UnifiedPageCamera.tsx`**
  - `UnifiedPageCamera`: `{ keyframes, canvasWidth=1440, canvasHeight=960, surfaceBase, borderColor, textColor, fontFamily, motionCurve="smooth-cinematic", perceptualZoom=true, perspective=920, fStop=2.0, tiltShiftDof={ enabled: true, focalCenterY: 52, focalBandPct: 38 }, fullBleedMacro=false, children }`
  - `buildCameraMovementPath`: `({ movement, durationFrames, anglePreset, baseScale, peakScale, panDistanceX, focusX, focusY }) => UnifiedCameraKeyframe[]`
  - `resolveTempoPreset`: `(mode?: "extream_mode" | "extreme_mode" | "regular_mode" | "slow_mode") => TempoPresetConfig`
  - `FocusRegion`: `{ focus, fStop=2.0, popScale=1.06, accentColor, glowColor, sweepFrame, borderRadius, style, children }`
  - `FocusCard3D`: `{ enterFrame, blurOutFrame, width, surfaceBg, rotateX, rotateY, rotateZ, accentBorder, glowColor, annotationLabel, annotationAccent, annotationFontSize, children }`
  - `RimSweep`: `{ startFrame, durationFrames, accent }`
- **`CinematicKineticText.tsx`**
  - `CinematicKineticText`: `{ beats: KineticBeat[], show=true, showContextLead=false, fontSans, palette }`
  - `KineticBeat`: `{ id, startFrame, endFrame, contextLead?, line1, line2Accent, accent: "primary"|"success"|"danger"|"cyan", portraitZone: "top-hook"|"bottom-impact", landscapeZone?, align? }`
  - `computeProportionalKineticScale(line1, line2, width, height, { align? })`
- **`SyncedCaptionOverlay.tsx`**
  - `SyncedCaptionOverlay`: `{ clips: VoiceoverSceneClip[], show=true, fontSans, accentColor }`

## Transitions, Cursor & Touch
- **`CinemaTransitions.tsx`**
  - `resolveCutScene(mode: CutSceneMode = "mix", options?: { direction?, distance?, accentColor?, secondaryColor?, transitionIndex?, tempo? })`
  - Supported `mode`: `mix | fade | ease_in | ease_out | stinger | whip_pan | zoom_through | iris | light_leak | match_cut | glitch_flash | glide`
- **`TouchEffectSurface.tsx`**
  - `TouchEffectSurface`: `{ effects: TouchEffectMode[], pressFrame, active, borderRadius, surfaceBg, accentColor, glowColor, children }`
  - `TouchEffectMode`: `"codebase" | "tactile_touch" | "pudding_touch" | "water_ripple" | "highlighted_animated_prismatic_line" | "back_glow"`
- **`CursorSpotOverlay.tsx`**
  - `CursorSpotOverlay`: `{ waypoints: Array<{ frame, x, y, click?, label? }>, motionCurve="smooth-cinematic", effect="tactile_touch", spotColor, accentColor, spotRadius, cursorSize, zIndex }`
- **`ScrollPopupSelect.tsx`**
  - `ScrollPopupSelect`: `{ label, options: Array<{ value, label, hint? }>, selectedIndex, openFrame, lockFrame, closeFrame?, width, accentColor, surfaceRaised, surfaceMenu, borderColor, fontSans, fontMono, motionCurve }`

## Mobile Hardware, Slide/Stack & Data Motion
- **`Mobile3DMockup.tsx`** (legacy alias: `IPhone3DMockup.tsx`)
  - `Mobile3DMockup`: `{ width, rotateX?, rotateY?, rotateZ?, screenWidth?, screenHeight?, children }` (`SMOOTH_3D_SWEEP` from `+-50 deg` to dead-flat hold)
- **`MobileContextSwitcher.tsx`**
  - `MobileContextSwitcher`: `{ mode: "swipe_action" | "swipe_use_button", panels: Array<{ id, label, buttonLabel?, accentColor?, content }>, switchFrames, transitionFrames?, motionCurve?, touchEffects?, accentColor?, surfaceBg?, borderColor?, showFingerIndicator?, height?, fontFamily? }`
- **`SlideAndStackChoreography.tsx`**
  - `SlideFocusDeck`: `{ slides: ReactNode[], switchFrames, direction?, transitionFrames?, motionCurve?, fStop?, slideDistance?, tiltDeg?, width?, height?, borderRadius? }`
  - `StackingProductDeck`: `{ cards: ReactNode[], switchFrames, transitionFrames?, motionCurve?, fStop?, maxVisibleBehind?, stackOffsetY?, stackScaleStep?, width?, height? }`
- **`Gallery3DMotion.tsx`**
  - `Gallery3DMotion`: `{ centerContent, features: Array<{ id, label, subtitle?, accentColor?, glowColor?, icon }>, explodeFrame, focusIndex?, orbitSpeedDegPerFrame?, orbitRadiusX?, orbitRadiusY?, orbitTiltDeg?, fStop?, cameraAngle?, width, height, cardWidth? }`
- **`DataAndSynergyMotion.tsx`**
  - `AnimatedNumber`: `{ value, from=0, startFrame=0, durationFrames=26, decimals=0, locale="id-ID", prefix="", suffix="", highlightPop=true, style? }`
  - `CinematicChart`: `{ variant: "bar" | "line" | "area" | "donut", data: Array<{ label, value, color? }>, startFrame, durationFrames, width, height, accentColor, secondaryColor, textColor, mutedColor, valuePrefix?, valueSuffix? }`
  - `SynergyNodeGraph`: `{ nodes: Array<{ id, xPct, yPct, label, subtitle?, accentColor?, icon? }>, edges: Array<{ from, to, label?, color?, activeAtFrame? }>, width, height, activeNodeId?, cameraAngle?, fStop?, surfaceBg?, borderColor?, fontFamily? }`

## 6-Site Showcase Primitives, Privacy & Mode Registry (`MotionShowcasePrimitives.tsx`)
- `Carousel3DRing`: `{ items: Array<{ id, content }>, radius?, cardWidth?, cardHeight?, speedDegPerFrame?, startAngleDeg?, tiltXDeg?, fStop?, width, height, surfaceBg, borderColor, accentColor }`
- `ArcFanShowcase`: `{ items: Array<{ id, title?, content }>, variant: "arc" | "fan", switchFrames?, cardWidth?, cardHeight?, arcRadius?, accentColor, surfaceBg, borderColor, textColor, fontFamily, showDots? }`
- `KineticTextFX`: `{ variant: "scramble" | "roll3d" | "diff", text, previousText?, startFrame?, durationFrames?, accentColor, textColor, mutedColor, fontSize, fontFamily, fontWeight? }`
- `MorphStateButton`: `{ idleLabel, loadingLabel?, successLabel?, pressFrame?, loadingFrames?, glowRing?, accentColor, successColor, surfaceBg, textColor, fontFamily, width?, height? }`
- `BorderBeamCard`: `{ children, width?, padding?, borderRadius?, borderWidth?, startFrame?, speedDegPerFrame?, beamArcDeg?, beamColor, secondaryBeamColor?, surfaceBg, baseBorderColor }`
- `LiquidMetricCard`: `{ label, value, fillPercent, sublabel?, startFrame?, durationFrames?, accentColor, surfaceBg, borderColor, textColor, mutedColor, width?, height?, fontFamily }`
- `StackedPopupDeck`: `{ items: Array<{ id, badge?, title, subtitle?, metric?, accentColor? }>, expandFrame?, itemHeight?, expandedGap?, collapsedGap?, width?, surfaceBg, borderColor, textColor, mutedColor, fontFamily }`
- `DetentBottomSheet`: `{ children, detents?, switchFrames?, heightsPx?, backgroundContent?, sheetBg, borderColor, handleColor?, width?, height? }`
- `RefractiveGlassTabs`: `{ tabs: Array<{ id, label, icon? }>, switchFrames?, transitionFrames?, curve?, tabWidth?, tabHeight?, trackBg?, lensBg?, accentColor, activeTextColor?, mutedTextColor?, fontFamily }`
- `ChartCrosshairLens`: `{ title, unitLabel?, data: Array<{ label, value }>, valuePrefix?, startFrame?, sweepFrames?, width, height, accentColor, surfaceBg, borderColor, textColor, mutedColor, fontFamily }`
- `TactileGravityDock`: `{ items: Array<{ id, label, accentColor?, icon }>, sweepStartFrame?, sweepDurationFrames?, itemSize?, maxBoostPx?, gap?, influencePx?, shellBg?, shellBorderColor? }`
- `ParticleGlobeStage`: `{ size?, pointCount?, speedDegPerFrame?, tiltXDeg?, dotColor?, highlightColor?, showRings? }`
- `ProgressiveEdgeBlur`: `{ edge: "top" | "bottom", height?, layers?, maxBlurPx?, tint?, zIndex? }` (use only over scrolling feeds, never over 3D phones/popups)
- `MacroZoomPopupStage`: `{ children, popup?, popupVariant?: "center-card" | "bottom-sheet", popupAlign?, zoomStartFrame?, zoomDuration?, startScale?, peakScale?, focusX?, focusY? }`
- `PrivacyBlurMask` (also re-exported from `PrivacyBlurMask.tsx`): `{ children, blurPx=6.5, variant="field"|"inline"|"photo", showBadge?, badgeText? }`
- `MOTION_SHOWCASE_MODES` & `resolveMotionShowcaseMode(rawFlag)`
