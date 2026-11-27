import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { evaluateMotionCurve, type MotionCurveName } from "./UnifiedPageCamera";
import type { TouchEffectMode } from "./TouchEffectSurface";

export interface CursorWaypoint {
  frame: number;
  x: number;
  y: number;
  click?: boolean;
  label?: string;
}

const CLICK_RIPPLE_EASE = Easing.bezier(0.16, 1, 0.3, 1);
const CLICK_DIP_EASE = Easing.bezier(0.32, 0, 0.22, 1);

/**
 * Mode --cursor_spot engine:
 * Animates a precision pointer with soft ambient spotlight and synchronizes click bursts
 * at clickable UI coordinates with the chosen --touch_mode_effect visual cue.
 */
export const CursorSpotOverlay: React.FC<{
  waypoints: CursorWaypoint[];
  motionCurve?: MotionCurveName;
  effect?: TouchEffectMode;
  spotColor?: string;
  accentColor?: string;
  spotRadius?: number;
  cursorSize?: number;
  show?: boolean;
  zIndex?: number;
}> = ({
  waypoints,
  motionCurve = "smooth-cinematic",
  effect = "water_ripple",
  spotColor = "rgba(59, 130, 246, 0.24)",
  accentColor = "#60a5fa",
  spotRadius = 58,
  cursorSize = 30,
  show = true,
  zIndex = 65,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!show || waypoints.length === 0) return null;
  const safeRadius = Math.min(92, Math.max(36, spotRadius));
  const tipX = (4.5 * cursorSize) / 28;
  const tipY = (3.2 * cursorSize) / 28;

  const sorted = [...waypoints].sort((a, b) => a.frame - b.frame);
  let curX = sorted[0].x;
  let curY = sorted[0].y;
  let activeLabel: string | undefined;

  if (frame <= sorted[0].frame) {
    curX = sorted[0].x;
    curY = sorted[0].y;
    activeLabel = sorted[0].label;
  } else if (frame >= sorted[sorted.length - 1].frame) {
    const last = sorted[sorted.length - 1];
    curX = last.x;
    curY = last.y;
    activeLabel = last.label;
  } else {
    for (let i = 0; i < sorted.length - 1; i++) {
      const a = sorted[i];
      const b = sorted[i + 1];
      if (frame >= a.frame && frame <= b.frame) {
        const span = Math.max(1, b.frame - a.frame);
        const eased = evaluateMotionCurve((frame - a.frame) / span, motionCurve);
        curX = a.x + (b.x - a.x) * eased;
        curY = a.y + (b.y - a.y) * eased;
        activeLabel = eased > 0.72 ? b.label : a.label;
        break;
      }
    }
  }

  let clickDip = 1;
  let nearestClickDt = 999;
  for (const wp of sorted) {
    if (!wp.click) continue;
    const dt = frame - wp.frame;
    if (dt >= -4 && dt < 0) {
      const dipT = interpolate(dt, [-4, 0], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: CLICK_DIP_EASE,
      });
      clickDip = interpolate(dipT, [0, 1], [1, 0.84]);
    } else if (dt >= 0 && dt <= 24) {
      const rebound = spring({
        frame: dt,
        fps,
        config: { damping: 17, stiffness: 240, mass: 0.7 },
      });
      clickDip = interpolate(rebound, [0, 1], [0.84, 1]);
    }
    if (dt >= 0 && dt < nearestClickDt) {
      nearestClickDt = dt;
    }
  }

  const rippleActive = nearestClickDt >= 0 && nearestClickDt <= 26;
  const rippleT = rippleActive
    ? interpolate(nearestClickDt, [0, 26], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: CLICK_RIPPLE_EASE,
      })
    : 0;
  const secondaryRippleT =
    nearestClickDt >= 4 && nearestClickDt <= 26
      ? interpolate(nearestClickDt, [4, 26], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: CLICK_RIPPLE_EASE,
        })
      : 0;

  const enterFade = interpolate(
    frame,
    [sorted[0].frame - 8, sorted[0].frame],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const prismSpin = (frame * 8) % 360;
  const spotScaleX = effect === "pudding_touch" && rippleActive ? 1 + Math.sin(rippleT * Math.PI * 3) * 0.22 * (1 - rippleT) : 1;
  const spotScaleY = effect === "pudding_touch" && rippleActive ? 1 - Math.sin(rippleT * Math.PI * 3) * 0.16 * (1 - rippleT) : 1;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex,
        opacity: enterFade,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: curX - safeRadius,
          top: curY - safeRadius,
          width: safeRadius * 2,
          height: safeRadius * 2,
          borderRadius: 9999,
          background: `radial-gradient(circle, ${spotColor} 0%, transparent 65%)`,
          opacity: effect === "back_glow" ? 0.28 : 0.18,
          filter: "blur(14px)",
          transform: `scale(${spotScaleX.toFixed(3)}, ${spotScaleY.toFixed(3)})`,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: curX - 12,
          top: curY - 12,
          width: 24,
          height: 24,
          borderRadius: 9999,
          border: `1.5px solid ${accentColor}`,
          opacity: 0.48,
          transform: `scale(${clickDip.toFixed(3)})`,
        }}
      />

      {rippleActive ? (
        <>
          <div
            style={{
              position: "absolute",
              left: curX - 42,
              top: curY - 42,
              width: 84,
              height: 84,
              borderRadius: 9999,
              border:
                effect === "highlighted_animated_prismatic_line"
                  ? "3px solid transparent"
                  : `2.2px solid ${accentColor}`,
              background:
                effect === "highlighted_animated_prismatic_line"
                  ? `conic-gradient(from ${prismSpin}deg, #38bdf8, #818cf8, #f472b6, #34d399, #38bdf8)`
                  : effect === "water_ripple"
                  ? `radial-gradient(circle, transparent 52%, ${spotColor} 88%, transparent 100%)`
                  : "transparent",
              WebkitMask:
                effect === "highlighted_animated_prismatic_line"
                  ? "radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px))"
                  : undefined,
              opacity: Math.pow(1 - rippleT, 1.65) * 0.9,
              transform: `scale(${(0.22 + rippleT * 1.05).toFixed(4)})`,
            }}
          />
          {effect === "water_ripple" && nearestClickDt >= 4 ? (
            <div
              style={{
                position: "absolute",
                left: curX - 42,
                top: curY - 42,
                width: 84,
                height: 84,
                borderRadius: 9999,
                border: "1.6px solid rgba(255, 255, 255, 0.55)",
                opacity: Math.pow(1 - secondaryRippleT, 1.65) * 0.65,
                transform: `scale(${(0.18 + secondaryRippleT * 0.9).toFixed(4)})`,
              }}
            />
          ) : null}
        </>
      ) : null}

      <div
        style={{
          position: "absolute",
          left: curX - tipX,
          top: curY - tipY,
          transform: `scale(${clickDip.toFixed(3)})`,
          transformOrigin: `${tipX.toFixed(1)}px ${tipY.toFixed(1)}px`,
          filter: "drop-shadow(0 6px 12px rgba(0, 0, 0, 0.72))",
        }}
      >
        <svg width={cursorSize} height={cursorSize} viewBox="0 0 28 28" fill="none">
          <path
            d="M4.5 3.2L12.6 24.4L15.8 15.8L24.4 12.6L4.5 3.2Z"
            fill="#ffffff"
            stroke="#0b101b"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {activeLabel ? (
        <div
          style={{
            position: "absolute",
            left: curX + 24,
            top: curY + 22,
            padding: "5px 11px",
            borderRadius: 9999,
            backgroundColor: "rgba(9, 13, 22, 0.92)",
            border: `1px solid ${accentColor}`,
            color: "#f8fafc",
            fontSize: 12.5,
            fontWeight: 700,
            whiteSpace: "nowrap",
            boxShadow: "0 8px 20px rgba(0, 0, 0, 0.65)",
          }}
        >
          {activeLabel}
        </div>
      ) : null}
    </div>
  );
};
