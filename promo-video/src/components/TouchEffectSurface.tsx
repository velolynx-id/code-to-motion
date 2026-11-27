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

const EASE_RIPPLE = Easing.bezier(0.16, 1, 0.3, 1);

/**
 * Mode --touch_mode_effect engine. Combine any effects:
 * - codebase / tacticle_touch / tactile_touch: Neumorphic hover lift -> inset sink -> spring rebound
 * - pudding_touch: volume-preserving squash-and-stretch jelly wobble
 * - water_ripple: two concentric liquid rings from the touch origin
 * - highlighted_animated_prismatic_line: strict outline-only rotating conic iridescent border beam
 * - back_glow: breathing volumetric rear aura with press pulse
 */
export const TouchEffectSurface: React.FC<{
  effects: TouchEffectMode[];
  pressFrame?: number;
  active?: boolean;
  borderRadius?: number;
  borderWidth?: number;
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
  borderWidth = 2,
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
  const hoverEase = Easing.bezier(0.22, 1, 0.36, 1);
  const sinkEase = Easing.bezier(0.32, 0, 0.22, 1);

  let translateY = 0;
  let scaleX = 1;
  let scaleY = 1;
  let pressDepth = 0;

  if (hasTactile && pressed && dt >= -6) {
    if (dt < 0) {
      const hoverT = interpolate(dt, [-6, 0], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: hoverEase,
      });
      translateY = -1.5 * hoverT;
      scaleX = 1 + 0.01 * hoverT;
      scaleY = scaleX;
    } else if (dt <= 5) {
      const sinkT = interpolate(dt, [0, 5], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: sinkEase,
      });
      translateY = interpolate(sinkT, [0, 1], [-1.5, 2.0]);
      scaleX = interpolate(sinkT, [0, 1], [1.01, 0.955]);
      scaleY = scaleX;
      pressDepth = sinkT;
    } else {
      const release = spring({ frame: dt - 5, fps, config: { damping: 18, stiffness: 210, mass: 0.78 } });
      translateY = interpolate(release, [0, 1], [2.0, 0]);
      scaleX = interpolate(release, [0, 1], [0.955, 1]);
      scaleY = scaleX;
      pressDepth = Math.max(0, 1 - release);
    }
  }

  if (hasPudding && pressed && dt >= 0 && dt <= 36) {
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

  const tDropA = 0.52 + 0.04 * pressDepth;
  const tDrop1Y = 8 * (1 - 0.68 * pressDepth);
  const tDrop1Blur = 22 * (1 - 0.62 * pressDepth);
  const tDrop2Y = 18 * (1 - 0.72 * pressDepth);
  const tDrop2Blur = 36 * (1 - 0.65 * pressDepth);
  const insetDepthAlpha = 0.85 * pressDepth;
  const insetDepthY = 1 + 1.5 * pressDepth;
  const insetDepthBlur = 2 + 4 * pressDepth;
  const topHighlightAlpha = 0.09 * (1 - 0.56 * pressDepth);

  const tactileShadow = `0 1px 2px rgba(0, 0, 0, ${tDropA.toFixed(3)}), 0 ${tDrop1Y.toFixed(1)}px ${tDrop1Blur.toFixed(1)}px -2px rgba(0, 0, 0, ${(0.65 * (1 - 0.45 * pressDepth)).toFixed(3)}), 0 ${tDrop2Y.toFixed(1)}px ${tDrop2Blur.toFixed(1)}px -6px rgba(0, 0, 0, ${(0.72 * (1 - 0.5 * pressDepth)).toFixed(3)}), inset 0 ${insetDepthY.toFixed(2)}px ${insetDepthBlur.toFixed(2)}px rgba(0, 0, 0, ${insetDepthAlpha.toFixed(3)}), inset 0 1px 0 rgba(255, 255, 255, ${topHighlightAlpha.toFixed(3)})`;

  const ring = (p: number, border: string, maxScale: number, maxOpacity: number, fill?: string) => {
    if (p <= 0.005 || p >= 0.995) return null;
    const enterAlpha = Math.min(1, p / 0.1);
    const fadeOpacity = enterAlpha * Math.pow(1 - p, 1.7) * maxOpacity;
    return (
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
          opacity: fadeOpacity,
        }}
      />
    );
  };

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
          backgroundColor: surfaceBg,
          boxShadow: hasTactile ? tactileShadow : undefined,
          overflow: allowOverflow ? "visible" : "hidden",
          boxSizing: "border-box",
        }}
      >
        {children}

        {hasRipple ? (
          <div style={{ position: "absolute", inset: 0, borderRadius: "inherit", pointerEvents: "none", overflow: "hidden" }}>
            {ring(rippleP, `2.5px solid ${accentColor}`, 1.45, 0.85, `radial-gradient(circle, transparent 42%, ${glowColor} 78%, transparent 100%)`)}
            {ring(rippleP2, "1.5px solid rgba(255, 255, 255, 0.55)", 1.25, 0.52)}
          </div>
        ) : null}

        {/* Strict outline-only traveling conic comet beam (<= 85 deg arc masked strictly to border stroke) */}
        {hasPrismatic && active ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "inherit",
              padding: borderWidth,
              backgroundImage: `conic-gradient(from ${prismAngle.toFixed(1)}deg at 50% 50%, transparent 0deg, transparent 275deg, #38bdf8 312deg, #a78bfa 340deg, #ffffff 352deg, transparent 360deg)`,
              WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
              mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
              pointerEvents: "none",
              zIndex: 5,
              boxSizing: "border-box",
            }}
          />
        ) : null}
      </div>
    </div>
  );
};
