import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const CINEMATIC_EASE = Easing.bezier(0.16, 1, 0.3, 1);
export const SMOOTH_3D_SWEEP = Easing.bezier(0.38, 0, 0.2, 1);

export type HighlightMode = "inplace" | "popup" | "annotated";

export interface UnifiedCameraKeyframe {
  frame: number;
  scale?: number;
  x?: number;
  y?: number;
  rotateX?: number;
  rotateY?: number;
  rotateZ?: number;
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
 * 3D macro cinema camera across one live application viewport with C1 spline momentum,
 * GPU-composited sub-pixel transforms, and organic Steadicam breathing.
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
  children,
}) => {
  const frame = useCurrentFrame();
  const frames = keyframes.map((k) => k.frame);
  const pick = (key: keyof Omit<UnifiedCameraKeyframe, "frame">, fallback: number) =>
    sampleSmoothSpline(
      frame,
      frames,
      keyframes.map((k) => k[key] ?? fallback)
    );

  const breathY = Math.sin(frame * 0.055) * 1.6;
  const breathRot = Math.cos(frame * 0.04) * 0.18;

  const scale = pick("scale", 1);
  const x = pick("x", 0);
  const y = pick("y", 0) + breathY;
  const rotateX = pick("rotateX", 0) + breathRot;
  const rotateY = pick("rotateY", 0);
  const rotateZ = pick("rotateZ", 0);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "transparent",
        alignItems: "center",
        justifyContent: "center",
        perspective: 1450,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: canvasWidth,
          minHeight: canvasHeight,
          borderRadius: 24,
          backgroundColor: surfaceBase,
          border: `1px solid ${borderColor}`,
          boxShadow: `0 48px 130px rgba(0, 0, 0, 0.92), 0 0 0 1px rgba(255, 255, 255, 0.06), 0 0 80px ${accentGlow}`,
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
 * Mode /highlight-inplace:
 * In-place spotlight pop-out + shallow DOF sibling dimming.
 * Highlighted cards/KPIs visibly pop forward (default popScale 1.075) with luminous key rim,
 * ambient spotlight glow, brightness lift, and top specular sheen while siblings recede cleanly.
 */
export const FocusRegion: React.FC<{
  focus: number;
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
  maxBlur = 5.2,
  popScale = 1.075,
  accentColor,
  glowColor,
  sweepFrame,
  borderRadius = 20,
  style,
  children,
}) => {
  const f = Math.max(0, Math.min(1, focus));
  const blurPx = (1 - f) * maxBlur;
  const opacity = 0.28 + 0.72 * f;
  const brightness = 0.54 + 0.52 * f;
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
 * Mode /highlight-popup & /highlight-annotated:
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
            top: -16,
            left: 24,
            zIndex: 30,
            padding: "6px 14px",
            borderRadius: 10,
            backgroundColor: "#0c1322",
            border: `1.5px solid ${annotationAccent}`,
            boxShadow: `0 12px 26px rgba(0, 0, 0, 0.88), 0 0 18px ${glowColor}`,
            fontSize: 12.5,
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
