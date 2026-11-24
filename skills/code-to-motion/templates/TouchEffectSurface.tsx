import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export type TouchEffectMode =
  | "codebase"
  | "tacticle_touch"
  | "tactile_touch"
  | "pudding_touch"
  | "water_ripple"
  | "highlighted_animated_prismatic_line"
  | "back_glow";

// Mirrors --ease-tactile from the audited codebase (globals.css)
const EASE_TACTILE = Easing.bezier(0.2, 0.8, 0.2, 1);
const EASE_RIPPLE = Easing.bezier(0.16, 1, 0.3, 1);

/**
 * Mode --touch_mode_effect engine. Combine any effects:
 * - codebase / tacticle_touch / tactile_touch: Neumorphic hover lift -> inset sink -> spring rebound
 * - pudding_touch: volume-preserving squash-and-stretch jelly wobble
 * - water_ripple: two concentric liquid rings from the touch origin
 * - highlighted_animated_prismatic_line: rotating conic iridescent border beam
 * - back_glow: breathing volumetric rear aura with press pulse
 */
export const TouchEffectSurface: React.FC<{
  effects: TouchEffectMode[];
  pressFrame?: number;
  active?: boolean;
  borderRadius?: number;
  surfaceBg?: string;
  accentColor?: string;
  glowColor?: string;
  rippleOriginX?: string;
  rippleOriginY?: string;
  prismaticSpeedDegPerFrame?: number;
  allowOverflow?: boolean;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({
  effects,
  pressFrame = -999,
  active = true,
  borderRadius = 18,
  surfaceBg = "#111622",
  accentColor = "#3b82f6",
  glowColor = "rgba(59, 130, 246, 0.42)",
  rippleOriginX = "50%",
  rippleOriginY = "50%",
  prismaticSpeedDegPerFrame = 4.2,
  allowOverflow = false,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hasTactile =
    effects.includes("tacticle_touch") ||
    effects.includes("tactile_touch") ||
    effects.includes("codebase");
  const hasPudding = effects.includes("pudding_touch");
  const hasRipple = effects.includes("water_ripple");
  const hasPrismatic = effects.includes("highlighted_animated_prismatic_line");
  const hasBackGlow = effects.includes("back_glow");

  const dt = frame - pressFrame;
  const pressed = pressFrame >= 0;

  let translateY = 0;
  let scaleX = 1;
  let scaleY = 1;
  let pressDepth = 0;

  if (hasTactile && pressed && dt >= -4 && dt <= 36) {
    if (dt < 0) {
      const hoverT = interpolate(dt, [-4, 0], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      translateY = -2 * hoverT;
    } else if (dt <= 6) {
      const sinkT = interpolate(dt, [0, 6], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE_TACTILE,
      });
      translateY = interpolate(sinkT, [0, 1], [-2, 1.8]);
      scaleX = interpolate(sinkT, [0, 1], [1, 0.976]);
      scaleY = scaleX;
      pressDepth = sinkT;
    } else {
      const release = spring({ frame: dt - 6, fps, config: { damping: 16, stiffness: 220, mass: 0.72 } });
      translateY = interpolate(release, [0, 1], [1.8, 0]);
      scaleX = interpolate(release, [0, 1], [0.976, 1]);
      scaleY = scaleX;
      pressDepth = Math.max(0, 1 - release);
    }
  }

  if (hasPudding && pressed && dt >= 0 && dt <= 34) {
    const tSec = dt / fps;
    const squash = 0.095 * Math.sin(tSec * 22) * Math.exp(-tSec * 5.8);
    scaleX *= 1 + squash;
    scaleY *= 1 - squash * 0.92;
  }

  const ringProgress = (start: number) =>
    hasRipple && pressed
      ? interpolate(dt, [start, start + 26], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_RIPPLE,
        })
      : 0;
  const rippleP = ringProgress(0);
  const rippleP2 = ringProgress(5);

  const prismAngle = (frame * prismaticSpeedDegPerFrame) % 360;

  const glowBoost = pressed && dt >= 0 && dt <= 24 ? Math.sin((dt / 24) * Math.PI) * 0.35 : 0;
  const backGlowOpacity = active ? Math.min(0.95, 0.46 + Math.sin(frame * 0.08) * 0.12 + glowBoost) : 0.08;

  const tactileShadow =
    pressDepth > 0.08
      ? "0 1px 2px rgba(0, 0, 0, 0.55), inset 0 2.5px 6px rgba(0, 0, 0, 0.85), inset 0 -1px 0 rgba(255, 255, 255, 0.04)"
      : "0 1px 2px rgba(0, 0, 0, 0.5), 0 8px 22px -2px rgba(0, 0, 0, 0.65), 0 18px 36px -6px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.09)";

  const ring = (p: number, border: string, maxScale: number, maxOpacity: number, fill?: string) =>
    p > 0.01 && p < 0.99 ? (
      <div
        style={{
          position: "absolute",
          left: rippleOriginX,
          top: rippleOriginY,
          width: 420,
          height: 420,
          marginLeft: -210,
          marginTop: -210,
          borderRadius: 9999,
          border,
          background: fill,
          transform: `scale(${(0.05 + p * maxScale).toFixed(4)})`,
          opacity: (1 - p) * maxOpacity,
        }}
      />
    ) : null;

  return (
    <div
      style={{
        position: "relative",
        borderRadius,
        transform: `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)})`,
        willChange: "transform",
        ...style,
      }}
    >
      {hasBackGlow ? (
        <div
          style={{
            position: "absolute",
            inset: -14,
            borderRadius: borderRadius + 14,
            background: `radial-gradient(circle at 50% 50%, ${glowColor} 0%, transparent 72%)`,
            filter: "blur(26px)",
            opacity: backGlowOpacity,
            pointerEvents: "none",
          }}
        />
      ) : null}

      <div
        style={{
          position: "relative",
          height: "100%",
          borderRadius,
          padding: hasPrismatic && active ? 2 : 0,
          background:
            hasPrismatic && active
              ? `conic-gradient(from ${prismAngle.toFixed(1)}deg at 50% 50%, #38bdf8 0deg, #818cf8 90deg, #f472b6 180deg, #34d399 270deg, #38bdf8 360deg)`
              : "transparent",
          boxShadow: hasTactile ? tactileShadow : undefined,
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            position: "relative",
            height: "100%",
            borderRadius: hasPrismatic && active ? Math.max(0, borderRadius - 2) : borderRadius,
            backgroundColor: surfaceBg,
            overflow: allowOverflow ? "visible" : "hidden",
          }}
        >
          {children}
          {hasRipple ? (
            <div style={{ position: "absolute", inset: 0, borderRadius: "inherit", pointerEvents: "none", overflow: "hidden" }}>
              {ring(rippleP, `2.5px solid ${accentColor}`, 1.45, 0.85, `radial-gradient(circle, transparent 42%, ${glowColor} 78%, transparent 100%)`)}
              {ring(rippleP2, "1.5px solid rgba(255, 255, 255, 0.55)", 1.25, 0.52)}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
