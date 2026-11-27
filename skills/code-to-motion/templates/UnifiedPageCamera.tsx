import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const CINEMATIC_EASE = Easing.bezier(0.16, 1, 0.3, 1);
export const SMOOTH_3D_SWEEP = Easing.bezier(0.38, 0, 0.2, 1);
export const BICUBIC_GLIDE = Easing.bezier(0.22, 1, 0.36, 1);

export type HighlightMode = "inplace" | "popup" | "annotated";

export type TempoMode = "extream_mode" | "extreme_mode" | "regular_mode" | "slow_mode";

export interface TempoPresetConfig {
  mode: TempoMode;
  bpm: number;
  targetWpm: number;
  transitionFrames: number;
  defaultCurve: MotionCurveName;
  zoomMultiplier: number;
  holdRatio: number;
  speedScale: number;
}

const TEMPO_PRESETS: Record<TempoMode, TempoPresetConfig> = {
  extream_mode: {
    mode: "extream_mode",
    bpm: 142,
    targetWpm: 155,
    transitionFrames: 10,
    defaultCurve: "expo-snap",
    zoomMultiplier: 1.18,
    holdRatio: 0.42,
    speedScale: 1.35,
  },
  extreme_mode: {
    mode: "extreme_mode",
    bpm: 142,
    targetWpm: 155,
    transitionFrames: 10,
    defaultCurve: "expo-snap",
    zoomMultiplier: 1.18,
    holdRatio: 0.42,
    speedScale: 1.35,
  },
  regular_mode: {
    mode: "regular_mode",
    bpm: 120,
    targetWpm: 130,
    transitionFrames: 16,
    defaultCurve: "ease-bicubic",
    zoomMultiplier: 1.0,
    holdRatio: 0.6,
    speedScale: 1.0,
  },
  slow_mode: {
    mode: "slow_mode",
    bpm: 96,
    targetWpm: 108,
    transitionFrames: 22,
    defaultCurve: "hermite-c1",
    zoomMultiplier: 0.88,
    holdRatio: 0.78,
    speedScale: 0.78,
  },
};

/**
 * Resolves pacing/BPM/transition defaults for --extream_mode (CTA-first ads),
 * --regular_mode (compact hook + CTA marketing), or --slow_mode (narrative tutorials).
 */
export function resolveTempoPreset(mode: TempoMode = "regular_mode"): TempoPresetConfig {
  return TEMPO_PRESETS[mode] ?? TEMPO_PRESETS.regular_mode;
}

export type MotionCurveName =
  | "smooth-cinematic"
  | "hermite-c1"
  | "ease-bicubic"
  | "expo-snap"
  | "smooth-sweep"
  | "constant"
  | "linear"
  | "spring-settled"
  | { custom: [number, number, number, number] };

export type CameraAnglePreset =
  | "eye-level"
  | "frog-view"
  | "birds-eye"
  | "isometric"
  | "dutch-low"
  | "three-quarter"
  | { rx: number; ry: number; rz: number; perspective?: number };

export type CameraMovementPreset =
  | "frog-to-front"
  | "bird-to-eye"
  | "dolly-push"
  | "dolly-pull"
  | "truck-pan"
  | "orbit-arc"
  | "pedestal-rise"
  | "pedestal-drop"
  | "steadicam-float"
  | "macro-oblique-drift"
  | "macro-frog-sweep"
  | "macro-dutch-glide";

export interface TiltShiftFocalPlaneConfig {
  enabled?: boolean;
  /** Vertical center of the sharp focal plane slit in viewport % (default 52) */
  focalCenterY?: number;
  /** Width of the razor-sharp focal slit in viewport % (default 38) */
  focalBandPct?: number;
  /** Tilt angle in degrees; when omitted auto-tracks camera rotateZ/rotateY */
  focalAngleDeg?: number;
  /** Multiplier over aperture lensSpec.maxBlurPx (default 1.0, mimics AE Aperture 200-250 / Blur 200%) */
  blurMultiplier?: number;
}

export interface UnifiedCameraKeyframe {
  frame: number;
  scale?: number;
  x?: number;
  y?: number;
  rotateX?: number;
  rotateY?: number;
  rotateZ?: number;
  /** Optional segment curve override for interval ending at this keyframe */
  curve?: Exclude<MotionCurveName, "hermite-c1" | "smooth-cinematic">;
}

export interface OpticalLensSpec {
  fStop: number;
  maxBlurPx: number;
  unfocusedOpacity: number;
  unfocusedBrightness: number;
  vignetteOpacity: number;
}

export const CAMERA_ANGLE_PRESETS: Record<
  Exclude<CameraAnglePreset, object>,
  { rx: number; ry: number; rz: number; perspective: number }
> = {
  "eye-level": { rx: 0, ry: 0, rz: 0, perspective: 1450 },
  "frog-view": { rx: -21, ry: 7.5, rz: -1.4, perspective: 1180 },
  "birds-eye": { rx: 24, ry: 0, rz: 0, perspective: 1320 },
  isometric: { rx: 15, ry: -18, rz: 2.0, perspective: 1250 },
  "dutch-low": { rx: 5.5, ry: -9.5, rz: -3.2, perspective: 1300 },
  "three-quarter": { rx: 10, ry: -20, rz: 0, perspective: 1350 },
};

/**
 * Resolves standard or custom 3D camera projection angles cleanly.
 */
export function resolveCameraAngle(preset: CameraAnglePreset): {
  rx: number;
  ry: number;
  rz: number;
  perspective: number;
} {
  if (typeof preset === "string") {
    return CAMERA_ANGLE_PRESETS[preset];
  }
  return {
    rx: preset.rx,
    ry: preset.ry,
    rz: preset.rz,
    perspective: preset.perspective ?? 1380,
  };
}

/**
 * Calibrates UI shallow Depth-of-Field optics from physical aperture f-stop (f/1.4 - f/11).
 * Circle-of-confusion radius scales inversely with aperture f-number.
 */
export function resolveLensFocus(fStop: number = 2.8): OpticalLensSpec {
  const clamped = Math.max(1.2, Math.min(16, fStop));
  const rawCoc = 15.2 / clamped;
  const maxBlurPx = Number(Math.max(0, rawCoc - 0.95).toFixed(2));
  const shallowRatio = Math.max(0, Math.min(1, (8 - clamped) / 6.6));
  return {
    fStop: clamped,
    maxBlurPx,
    unfocusedOpacity: Number((0.88 - 0.66 * shallowRatio).toFixed(3)),
    unfocusedBrightness: Number((0.92 - 0.50 * shallowRatio).toFixed(3)),
    vignetteOpacity: Number((0.36 * Math.pow(shallowRatio, 1.35)).toFixed(3)),
  };
}

/**
 * Smoothly pulls aperture f-stop across frames to execute a cinematic rack focus.
 */
export function interpolateFStop(
  frame: number,
  frameRange: [number, number],
  stops: [number, number]
): number {
  return interpolate(frame, frameRange, stops, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: BICUBIC_GLIDE,
  });
}

/**
 * Evaluates a named enterprise motion velocity curve on normalized progress t in [0, 1].
 */
export function evaluateMotionCurve(t: number, curve: MotionCurveName = "smooth-cinematic"): number {
  const clamped = Math.max(0, Math.min(1, t));
  if (curve === "constant") {
    return clamped >= 1 ? 1 : 0;
  }
  if (curve === "linear") {
    return clamped;
  }
  if (curve === "smooth-cinematic" || curve === "hermite-c1" || curve === "ease-bicubic") {
    return BICUBIC_GLIDE(clamped);
  }
  if (curve === "expo-snap") {
    return CINEMATIC_EASE(clamped);
  }
  if (curve === "smooth-sweep") {
    return SMOOTH_3D_SWEEP(clamped);
  }
  if (curve === "spring-settled") {
    return Easing.spring({ damping: 200 })(clamped);
  }
  const [x1, y1, x2, y2] = curve.custom;
  return Easing.bezier(x1, y1, x2, y2)(clamped);
}

/**
 * Generates multi-knot UnifiedCameraKeyframe choreography from film-style rig presets
 * combining --camera_angle, --camera_movement, and --camera_zoom.
 */
export function buildCameraMovementPath(options: {
  movement: CameraMovementPreset;
  durationFrames: number;
  anglePreset?: CameraAnglePreset;
  baseScale?: number;
  peakScale?: number;
  panDistanceX?: number;
  focusX?: number;
  focusY?: number;
}): UnifiedCameraKeyframe[] {
  const {
    movement,
    durationFrames,
    anglePreset,
    baseScale = 1.06,
    peakScale = 1.34,
    panDistanceX = 180,
    focusX = 0,
    focusY = 0,
  } = options;
  const endF = Math.max(24, durationFrames - 6);
  const midF = Math.round(endF * 0.45);
  const customEndAngle = anglePreset ? resolveCameraAngle(anglePreset) : null;

  switch (movement) {
    case "frog-to-front": {
      const start = resolveCameraAngle("frog-view");
      const target = customEndAngle ?? resolveCameraAngle("eye-level");
      return [
        { frame: 0, scale: baseScale, x: focusX * 0.4, y: focusY + 78, rotateX: start.rx, rotateY: start.ry, rotateZ: start.rz },
        { frame: midF, scale: (baseScale + peakScale) * 0.52, x: focusX * 0.85, y: focusY + 14, rotateX: target.rx + 2, rotateY: target.ry },
        { frame: endF, scale: peakScale, x: focusX, y: focusY, rotateX: target.rx, rotateY: target.ry, rotateZ: target.rz },
      ];
    }
    case "bird-to-eye": {
      const start = resolveCameraAngle("birds-eye");
      const target = customEndAngle ?? { rx: 2, ry: 0, rz: 0, perspective: 1450 };
      return [
        { frame: 0, scale: baseScale, x: 0, y: -64, rotateX: start.rx, rotateY: 0, rotateZ: 0 },
        { frame: midF, scale: peakScale * 0.94, x: focusX * 0.85, y: focusY * 0.85, rotateX: target.rx + 4, rotateY: target.ry },
        { frame: endF, scale: peakScale, x: focusX, y: focusY, rotateX: target.rx, rotateY: target.ry, rotateZ: target.rz },
      ];
    }
    case "dolly-pull": {
      const ang = customEndAngle ?? { rx: 2.2, ry: 0, rz: 0, perspective: 1450 };
      return [
        { frame: 0, scale: peakScale, x: focusX, y: focusY, rotateX: ang.rx, rotateY: ang.ry, rotateZ: ang.rz },
        { frame: endF, scale: baseScale, x: 0, y: 0, rotateX: ang.rx * 0.5, rotateY: 0, rotateZ: 0 },
      ];
    }
    case "truck-pan": {
      const ang = customEndAngle ?? { rx: 2.0, ry: -2.0, rz: 0, perspective: 1450 };
      return [
        { frame: 0, scale: peakScale * 0.94, x: panDistanceX, y: focusY, rotateX: ang.rx, rotateY: ang.ry - 2.5 },
        { frame: midF, scale: peakScale, x: 0, y: focusY, rotateX: ang.rx, rotateY: ang.ry },
        { frame: endF, scale: peakScale * 0.96, x: -panDistanceX, y: focusY, rotateX: ang.rx, rotateY: ang.ry + 2.5 },
      ];
    }
    case "orbit-arc": {
      const ang = customEndAngle ?? { rx: 6.0, ry: 0, rz: 0, perspective: 1380 };
      return [
        { frame: 0, scale: baseScale, x: focusX + 40, y: focusY + 12, rotateX: ang.rx + 5, rotateY: -16, rotateZ: -1.2 },
        { frame: midF, scale: peakScale, x: focusX, y: focusY, rotateX: ang.rx, rotateY: 0, rotateZ: 0 },
        { frame: endF, scale: peakScale * 0.98, x: focusX - 36, y: focusY - 8, rotateX: Math.max(0, ang.rx - 3), rotateY: 14, rotateZ: 0.8 },
      ];
    }
    case "pedestal-rise":
      return [
        { frame: 0, scale: peakScale * 0.95, x: focusX, y: focusY + 140, rotateX: 3 },
        { frame: endF, scale: peakScale, x: focusX, y: focusY - 60, rotateX: 1.5 },
      ];
    case "pedestal-drop":
      return [
        { frame: 0, scale: peakScale * 0.95, x: focusX, y: focusY - 120, rotateX: 2 },
        { frame: endF, scale: peakScale, x: focusX, y: focusY + 90, rotateX: 3.5 },
      ];
    case "steadicam-float": {
      const ang = customEndAngle ?? { rx: 2.5, ry: -1.5, rz: 0, perspective: 1450 };
      return [
        { frame: 0, scale: baseScale, x: focusX, y: focusY, rotateX: ang.rx, rotateY: ang.ry, rotateZ: ang.rz },
        { frame: endF, scale: baseScale + 0.06, x: focusX - 18, y: focusY - 10, rotateX: ang.rx * 0.7, rotateY: -ang.ry * 0.5, rotateZ: ang.rz },
      ];
    }
    case "macro-oblique-drift": {
      return [
        { frame: 0, scale: startScaleOrBase(baseScale, 1.48), x: focusX + 55, y: focusY - 12, rotateX: 22, rotateY: -26, rotateZ: -8.5 },
        { frame: midF, scale: peakScale * 1.18, x: focusX + 16, y: focusY + 4, rotateX: 17.5, rotateY: -19, rotateZ: -5.5 },
        { frame: endF, scale: peakScale * 1.24, x: focusX - 16, y: focusY + 12, rotateX: 13, rotateY: -12, rotateZ: -2.5 },
      ];
    }
    case "macro-frog-sweep": {
      return [
        { frame: 0, scale: Math.max(1.62, baseScale * 1.48), x: focusX - 24, y: focusY + 34, rotateX: 32, rotateY: 10, rotateZ: 3.0 },
        { frame: midF, scale: peakScale * 1.18, x: focusX, y: focusY + 14, rotateX: 26.5, rotateY: 2, rotateZ: 0.5 },
        { frame: endF, scale: peakScale * 1.24, x: focusX + 16, y: focusY - 6, rotateX: 21, rotateY: -6, rotateZ: -2.0 },
      ];
    }
    case "macro-dutch-glide": {
      return [
        { frame: 0, scale: Math.max(1.62, baseScale * 1.48), x: focusX - 44, y: focusY - 10, rotateX: 18, rotateY: 24, rotateZ: 7.5 },
        { frame: midF, scale: peakScale * 1.18, x: focusX - 12, y: focusY + 4, rotateX: 14, rotateY: 16, rotateZ: 4.5 },
        { frame: endF, scale: peakScale * 1.24, x: focusX + 16, y: focusY + 12, rotateX: 10, rotateY: 9, rotateZ: 2.0 },
      ];
    }
    case "dolly-push":
    default: {
      const ang = customEndAngle ?? { rx: 3.0, ry: -2.0, rz: 0, perspective: 1450 };
      return [
        { frame: 0, scale: baseScale, x: focusX * 0.4, y: focusY * 0.4, rotateX: ang.rx, rotateY: ang.ry, rotateZ: ang.rz },
        { frame: midF, scale: (baseScale + peakScale) * 0.55, x: focusX * 0.88, y: focusY * 0.88, rotateX: ang.rx * 0.6, rotateY: ang.ry * 0.5 },
        { frame: endF, scale: peakScale, x: focusX, y: focusY, rotateX: ang.rx * 0.35, rotateY: 0, rotateZ: 0 },
      ];
    }
  }
}

function startScaleOrBase(baseScale: number, factor: number): number {
  return Math.max(1.62, baseScale * factor);
}

/**
 * C1 Monotone Cubic Hermite (Fritsch-Carlson) spline interpolator.
 * Guarantees continuous velocity through every keyframe with zero stop-start stutters
 * and zero cubic overshoot.
 */
function sampleSmoothSpline(frame: number, xs: number[], ys: number[]): number {
  const n = xs.length;
  if (n === 0) return 0;
  if (n === 1 || frame <= xs[0]) return ys[0];
  if (frame >= xs[n - 1]) return ys[n - 1];

  let i = 0;
  for (let k = 0; k < n - 1; k++) {
    if (frame >= xs[k] && frame <= xs[k + 1]) {
      i = k;
      break;
    }
  }

  const d: number[] = [];
  for (let k = 0; k < n - 1; k++) {
    const dx = Math.max(1e-6, xs[k + 1] - xs[k]);
    d.push((ys[k + 1] - ys[k]) / dx);
  }

  const m: number[] = new Array(n).fill(0);
  m[0] = d[0] * 0.65;
  m[n - 1] = d[n - 2] * 0.65;
  for (let k = 1; k < n - 1; k++) {
    if (d[k - 1] * d[k] <= 0) {
      m[k] = 0;
    } else {
      const hPrev = xs[k] - xs[k - 1];
      const hNext = xs[k + 1] - xs[k];
      const w1 = 2 * hNext + hPrev;
      const w2 = hNext + 2 * hPrev;
      m[k] = (w1 + w2) / (w1 / d[k - 1] + w2 / d[k]);
    }
  }

  const h = Math.max(1e-6, xs[i + 1] - xs[i]);
  const t = (frame - xs[i]) / h;
  const t2 = t * t;
  const t3 = t2 * t;

  return (
    (2 * t3 - 3 * t2 + 1) * ys[i] +
    (t3 - 2 * t2 + t) * h * m[i] +
    (-2 * t3 + 3 * t2) * ys[i + 1] +
    (t3 - t2) * h * m[i + 1]
  );
}

/**
 * Evaluates piecewise curved segments between keyframes (constant, linear, bicubic,
 * expo-snap, smooth-sweep, spring-settled, custom bezier) or logarithmic perceptual scale.
 */
function sampleSegmentCurve(
  frame: number,
  xs: number[],
  ys: number[],
  defaultCurve: MotionCurveName,
  segmentCurves: Array<MotionCurveName | undefined>,
  perceptualScale: boolean
): number {
  if (
    (defaultCurve === "smooth-cinematic" || defaultCurve === "hermite-c1") &&
    segmentCurves.every((c) => !c)
  ) {
    if (perceptualScale && ys.every((v) => v > 0)) {
      const logYs = ys.map((v) => Math.log(v));
      return Math.exp(sampleSmoothSpline(frame, xs, logYs));
    }
    return sampleSmoothSpline(frame, xs, ys);
  }
  const n = xs.length;
  if (n === 0) return 0;
  if (n === 1 || frame <= xs[0]) return ys[0];
  if (frame >= xs[n - 1]) return ys[n - 1];

  let i = 0;
  for (let k = 0; k < n - 1; k++) {
    if (frame >= xs[k] && frame <= xs[k + 1]) {
      i = k;
      break;
    }
  }
  const span = Math.max(1e-6, xs[i + 1] - xs[i]);
  const rawT = (frame - xs[i]) / span;
  const segCurve = segmentCurves[i + 1] ?? defaultCurve;
  const eased =
    segCurve === "smooth-cinematic" || segCurve === "hermite-c1"
      ? BICUBIC_GLIDE(rawT)
      : evaluateMotionCurve(rawT, segCurve);

  if (perceptualScale && ys[i] > 0 && ys[i + 1] > 0) {
    return ys[i] * Math.pow(ys[i + 1] / ys[i], eased);
  }
  return ys[i] + (ys[i + 1] - ys[i]) * eased;
}

/**
 * 3D macro cinema camera across one live application viewport with selectable velocity curves
 * (--motion_curve), camera projection angles (--camera_angle), optical lens vignette (--lens_focus),
 * and organic Steadicam breathing. Continuous C1 log-space smooth-cinematic glide, perceptualZoom,
 * and f/2.0 optical aperture lens blur are active by default.
 */
export const UnifiedPageCamera: React.FC<{
  keyframes: UnifiedCameraKeyframe[];
  canvasWidth?: number;
  canvasHeight?: number;
  surfaceBase?: string;
  borderColor?: string;
  textColor?: string;
  fontFamily?: string;
  accentGlow?: string;
  motionCurve?: MotionCurveName;
  perceptualZoom?: boolean;
  perspective?: number;
  fStop?: number;
  tiltShiftDof?: TiltShiftFocalPlaneConfig | false;
  fullBleedMacro?: boolean;
  breathingAmplitude?: number;
  children: React.ReactNode;
}> = ({
  keyframes,
  canvasWidth = 1440,
  canvasHeight = 960,
  surfaceBase = "#090d16",
  borderColor = "rgba(255, 255, 255, 0.14)",
  textColor = "#f8fafc",
  fontFamily = "Inter, system-ui, sans-serif",
  accentGlow = "rgba(59, 130, 246, 0.12)",
  motionCurve = "smooth-cinematic",
  perceptualZoom = true,
  perspective = 1450,
  fStop = 2.0,
  tiltShiftDof,
  fullBleedMacro = false,
  breathingAmplitude = 1.0,
  children,
}) => {
  const frame = useCurrentFrame();
  const frames = keyframes.map((k) => k.frame);
  const segCurves = keyframes.map((k) => k.curve);
  const pick = (key: keyof Omit<UnifiedCameraKeyframe, "frame" | "curve">, fallback: number, isScale = false) =>
    sampleSegmentCurve(
      frame,
      frames,
      keyframes.map((k) => k[key] ?? fallback),
      motionCurve,
      segCurves,
      isScale && perceptualZoom
    );

  const isHardConstant = motionCurve === "constant";
  const breathY = isHardConstant ? 0 : Math.sin(frame * 0.055) * 1.6 * breathingAmplitude;
  const breathRot = isHardConstant ? 0 : Math.cos(frame * 0.04) * 0.18 * breathingAmplitude;

  const scale = pick("scale", 1, true);
  const x = pick("x", 0);
  const y = pick("y", 0) + breathY;
  const rotateX = pick("rotateX", 0) + breathRot;
  const rotateY = pick("rotateY", 0);
  const rotateZ = pick("rotateZ", 0);

  const lensSpec = fStop !== undefined ? resolveLensFocus(fStop) : null;
  const tiltCfg: TiltShiftFocalPlaneConfig | null =
    tiltShiftDof === false
      ? null
      : tiltShiftDof
        ? tiltShiftDof
        : fStop <= 4.0
          ? { enabled: true, focalCenterY: 52, focalBandPct: 38, blurMultiplier: 1.0 }
          : null;
  const showTiltShift =
    tiltCfg !== null &&
    tiltCfg.enabled !== false &&
    lensSpec !== null &&
    lensSpec.maxBlurPx > 0.5;

  const clampPct = (v: number) => Math.max(0, Math.min(100, v));
  const focalCenter = tiltCfg?.focalCenterY ?? 52;
  const focalBand = tiltCfg?.focalBandPct ?? 38;
  const focalAngle = tiltCfg?.focalAngleDeg ?? rotateZ * 1.15 - rotateY * 0.22;
  const baseBlur = lensSpec ? Math.min(16, lensSpec.maxBlurPx * (tiltCfg?.blurMultiplier ?? 1.0)) : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "transparent",
        alignItems: "center",
        justifyContent: "center",
        perspective,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: canvasWidth,
          minHeight: canvasHeight,
          borderRadius: fullBleedMacro ? 0 : 24,
          backgroundColor: surfaceBase,
          border: fullBleedMacro ? "none" : `1px solid ${borderColor}`,
          boxShadow: fullBleedMacro
            ? "none"
            : `0 48px 130px rgba(0, 0, 0, 0.92), 0 0 0 1px rgba(255, 255, 255, 0.06), 0 0 80px ${accentGlow}`,
          transform: `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)}) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(2)}deg)`,
          transformStyle: "preserve-3d",
          willChange: "transform",
          overflow: "hidden",
          fontFamily,
          color: textColor,
          position: "relative",
        }}
      >
        {children}
      </div>

      {/* 2-Layer Progressive Optical Tilt-Shift Focal-Plane Bokeh (modeled on 50mm f/1.4-2.0 camera DOF) */}
      {showTiltShift ? (
        <>
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              zIndex: 6,
              backdropFilter: `blur(${(baseBlur * 0.48).toFixed(2)}px)`,
              WebkitBackdropFilter: `blur(${(baseBlur * 0.48).toFixed(2)}px)`,
              maskImage: `linear-gradient(${(180 + focalAngle).toFixed(1)}deg, #000 0%, #000 ${clampPct(focalCenter - focalBand * 0.88).toFixed(1)}%, transparent ${clampPct(focalCenter - focalBand * 0.34).toFixed(1)}%, transparent ${clampPct(focalCenter + focalBand * 0.34).toFixed(1)}%, #000 ${clampPct(focalCenter + focalBand * 0.88).toFixed(1)}%, #000 100%)`,
              WebkitMaskImage: `linear-gradient(${(180 + focalAngle).toFixed(1)}deg, #000 0%, #000 ${clampPct(focalCenter - focalBand * 0.88).toFixed(1)}%, transparent ${clampPct(focalCenter - focalBand * 0.34).toFixed(1)}%, transparent ${clampPct(focalCenter + focalBand * 0.34).toFixed(1)}%, #000 ${clampPct(focalCenter + focalBand * 0.88).toFixed(1)}%, #000 100%)`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              zIndex: 6,
              backdropFilter: `blur(${(baseBlur * 1.05).toFixed(2)}px)`,
              WebkitBackdropFilter: `blur(${(baseBlur * 1.05).toFixed(2)}px)`,
              maskImage: `linear-gradient(${(180 + focalAngle).toFixed(1)}deg, #000 0%, #000 ${clampPct(focalCenter - focalBand * 1.25).toFixed(1)}%, transparent ${clampPct(focalCenter - focalBand * 0.65).toFixed(1)}%, transparent ${clampPct(focalCenter + focalBand * 0.65).toFixed(1)}%, #000 ${clampPct(focalCenter + focalBand * 1.25).toFixed(1)}%, #000 100%)`,
              WebkitMaskImage: `linear-gradient(${(180 + focalAngle).toFixed(1)}deg, #000 0%, #000 ${clampPct(focalCenter - focalBand * 1.25).toFixed(1)}%, transparent ${clampPct(focalCenter - focalBand * 0.65).toFixed(1)}%, transparent ${clampPct(focalCenter + focalBand * 0.65).toFixed(1)}%, #000 ${clampPct(focalCenter + focalBand * 1.25).toFixed(1)}%, #000 100%)`,
            }}
          />
        </>
      ) : null}

      {lensSpec && lensSpec.vignetteOpacity > 0.02 ? (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 7,
            background: `radial-gradient(ellipse at 50% 46%, transparent 52%, rgba(2, 4, 9, ${lensSpec.vignetteOpacity}) 100%)`,
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

/**
 * Diagonal specular glass light sweep across a focused card or modal.
 */
export const RimSweep: React.FC<{
  startFrame: number;
  durationFrames?: number;
  accent?: string;
}> = ({
  startFrame,
  durationFrames = 36,
  accent = "rgba(147, 197, 253, 0.16)",
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(
    frame,
    [startFrame, startFrame + durationFrames],
    [-40, 145],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: CINEMATIC_EASE,
    }
  );
  const opacity = interpolate(
    frame,
    [
      startFrame,
      startFrame + 8,
      startFrame + durationFrames - 8,
      startFrame + durationFrames,
    ],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  if (opacity <= 0.01) return null;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        borderRadius: "inherit",
        overflow: "hidden",
        opacity,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-25%",
          bottom: "-25%",
          width: "34%",
          left: `${progress}%`,
          transform: "skewX(-22deg)",
          background: `linear-gradient(90deg, transparent 0%, ${accent} 50%, transparent 100%)`,
        }}
      />
    </div>
  );
};

/**
 * Mode --highlight-inplace (+ real optical --lens_focus f-stop physics):
 * Keeps the highlighted KPI/card/input docked inside its real DOM grid while popping forward
 * with luminous key rim, ambient glow, and specular sheen as unfocused siblings recede
 * according to the configured camera aperture (e.g. f/1.4 shallow bokeh vs f/5.6 deep tutorial sharp).
 */
export const FocusRegion: React.FC<{
  focus: number;
  fStop?: number;
  maxBlur?: number;
  popScale?: number;
  accentColor?: string;
  glowColor?: string;
  sweepFrame?: number;
  borderRadius?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({
  focus,
  fStop = 2.0,
  maxBlur,
  popScale = 1.075,
  accentColor,
  glowColor,
  sweepFrame,
  borderRadius = 20,
  style,
  children,
}) => {
  const lens = fStop !== undefined ? resolveLensFocus(fStop) : null;
  const resolvedBlur = maxBlur ?? (lens ? lens.maxBlurPx : 5.2);
  const baseOp = lens ? lens.unfocusedOpacity : 0.28;
  const baseBr = lens ? lens.unfocusedBrightness : 0.54;

  const f = Math.max(0, Math.min(1, focus));
  const blurPx = (1 - f) * resolvedBlur;
  const opacity = baseOp + (1 - baseOp) * f;
  const brightness = baseBr + (1.06 - baseBr) * f;
  const scale = 0.955 + (popScale - 0.955) * f;
  const ringOpacity = Math.max(0, Math.min(1, (f - 0.55) / 0.35));
  const halo = glowColor ?? accentColor;

  return (
    <div
      style={{
        position: "relative",
        borderRadius,
        filter: `${blurPx > 0.05 ? `blur(${blurPx.toFixed(2)}px) ` : ""}brightness(${brightness.toFixed(3)})`,
        opacity,
        transform: `scale(${scale.toFixed(4)})`,
        boxShadow:
          ringOpacity > 0.05 && accentColor
            ? `0 34px 78px rgba(0, 0, 0, 0.9), 0 0 0 2px ${accentColor}, 0 0 42px ${halo}, inset 0 1px 0 rgba(255, 255, 255, 0.22)`
            : undefined,
        zIndex: f > 0.65 ? 20 : 1,
        ...style,
      }}
    >
      {children}
      {ringOpacity > 0.1 && accentColor ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "inherit",
            pointerEvents: "none",
            background:
              "linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, transparent 40%)",
            opacity: ringOpacity,
          }}
        />
      ) : null}
      {sweepFrame !== undefined && f > 0.65 ? (
        <RimSweep startFrame={sweepFrame} durationFrames={32} />
      ) : null}
    </div>
  );
};

/**
 * Mode --highlight-popup & --highlight-annotated:
 * Detached Z-space magnified overlay card with optical blur-to-sharp entrance,
 * 3D perspective tilt, and optional card-attached pointer callout (no top screen badges).
 */
export const FocusCard3D: React.FC<{
  children: React.ReactNode;
  enterFrame: number;
  blurOutFrame?: number;
  blurOutAmount?: number;
  width: number | string;
  surfaceBg?: string;
  rotateX?: number;
  rotateY?: number;
  rotateZ?: number;
  accentBorder?: string;
  glowColor?: string;
  sweepFrame?: number;
  annotationLabel?: string;
  annotationAccent?: string;
  annotationFontSize?: number;
  annotationPadding?: string;
  style?: React.CSSProperties;
}> = ({
  children,
  enterFrame,
  blurOutFrame,
  blurOutAmount = 5,
  width,
  surfaceBg = "#111622",
  rotateX = 3,
  rotateY = -4,
  rotateZ = 0,
  accentBorder = "rgba(96, 165, 250, 0.85)",
  glowColor = "rgba(59, 130, 246, 0.36)",
  sweepFrame,
  annotationLabel,
  annotationAccent = "#60a5fa",
  annotationFontSize = 15,
  annotationPadding = "7px 16px",
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = interpolate(frame, [enterFrame, enterFrame + 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CINEMATIC_EASE,
  });

  const popSpring = spring({
    frame: Math.max(0, frame - enterFrame),
    fps,
    config: { damping: 16, stiffness: 185, mass: 0.8 },
  });

  const blurIn = interpolate(enterProgress, [0, 1], [10, 0]);
  const blurOut =
    blurOutFrame !== undefined
      ? interpolate(frame, [blurOutFrame, blurOutFrame + 18], [0, blurOutAmount], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: CINEMATIC_EASE,
        })
      : 0;
  const scaleOut =
    blurOutFrame !== undefined
      ? interpolate(frame, [blurOutFrame, blurOutFrame + 18], [1, 0.94], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: CINEMATIC_EASE,
        })
      : 1;
  const dimOut =
    blurOutFrame !== undefined
      ? interpolate(frame, [blurOutFrame, blurOutFrame + 18], [1, 0.72], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  const translateY = interpolate(popSpring, [0, 1], [54, 0]);
  const scaleIn = interpolate(popSpring, [0, 1], [0.88, 1.04]);
  const totalBlur = blurIn + blurOut;

  return (
    <div style={{ position: "relative", width }}>
      {annotationLabel ? (
        <div
          style={{
            position: "absolute",
            top: -18,
            left: 24,
            zIndex: 30,
            padding: annotationPadding,
            borderRadius: 11,
            backgroundColor: "#0c1322",
            border: `1.5px solid ${annotationAccent}`,
            boxShadow: `0 12px 26px rgba(0, 0, 0, 0.88), 0 0 18px ${glowColor}`,
            fontSize: annotationFontSize,
            fontWeight: 800,
            color: "#ffffff",
            letterSpacing: "0.02em",
            opacity: enterProgress * (1 - blurOut / Math.max(1, blurOutAmount)),
            transform: `translate3d(0, ${(1 - popSpring) * 14}px, 0)`,
          }}
        >
          {annotationLabel}
        </div>
      ) : null}

      <div
        style={{
          position: "relative",
          width: "100%",
          backgroundColor: surfaceBg,
          borderRadius: 24,
          border: `1.8px solid ${accentBorder}`,
          boxShadow: `0 40px 105px rgba(0, 0, 0, 0.92), 0 0 44px ${glowColor}, inset 0 1px 0 rgba(255, 255, 255, 0.18)`,
          opacity: enterProgress,
          transform: `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${(scaleIn * scaleOut).toFixed(4)}) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
          filter: `blur(${totalBlur.toFixed(2)}px) brightness(${dimOut.toFixed(2)})`,
          overflow: "hidden",
          ...style,
        }}
      >
        {children}
        {sweepFrame !== undefined ? <RimSweep startFrame={sweepFrame} /> : null}
      </div>
    </div>
  );
};
