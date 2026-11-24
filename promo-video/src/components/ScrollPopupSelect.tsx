import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { evaluateMotionCurve, type MotionCurveName } from "./UnifiedPageCamera";

export interface ScrollPopupOption {
  value: string;
  label: string;
  hint?: string;
}

/**
 * Mode --scroll_pop_up (combinable with --highlight-popup, --highlight-inplace, and --highlight-annotated):
 * Renders an authentic tactile selector dropdown interaction: trigger tap -> Z-lifted menu unfold
 * -> calibrated option list scroll along the active --motion_curve -> spring selection lock
 * -> smooth dismiss so camera movement & lens rack focus transition straight to the revealed result.
 */
export const ScrollPopupSelect: React.FC<{
  label: string;
  options: ScrollPopupOption[];
  selectedIndex: number;
  openFrame: number;
  lockFrame: number;
  closeFrame?: number;
  width?: number | string;
  accentColor?: string;
  glowColor?: string;
  surfaceRaised?: string;
  surfaceMenu?: string;
  borderColor?: string;
  fontSans?: string;
  fontMono?: string;
  motionCurve?: MotionCurveName;
}> = ({
  label,
  options,
  selectedIndex,
  openFrame,
  lockFrame,
  closeFrame,
  width = 360,
  accentColor = "#3b82f6",
  glowColor = "rgba(59, 130, 246, 0.36)",
  surfaceRaised = "#111622",
  surfaceMenu = "#131b2c",
  borderColor = "rgba(148, 163, 184, 0.22)",
  fontSans = "Inter, system-ui, sans-serif",
  fontMono = "ui-monospace, SFMono-Regular, Menlo, monospace",
  motionCurve = "ease-bicubic",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const safeTarget = Math.max(0, Math.min(options.length - 1, selectedIndex));
  const rawOpen = interpolate(frame, [openFrame, openFrame + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const closeMix =
    closeFrame !== undefined
      ? interpolate(frame, [closeFrame, closeFrame + 14], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const menuOpen = evaluateMotionCurve(rawOpen, motionCurve) * evaluateMotionCurve(closeMix, motionCurve);

  const rawScroll = interpolate(frame, [openFrame + 12, lockFrame], [0, safeTarget], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scrollNorm =
    safeTarget > 0
      ? evaluateMotionCurve(rawScroll / safeTarget, motionCurve) * safeTarget
      : 0;
  const activeHoverIdx = Math.min(options.length - 1, Math.round(scrollNorm));
  const isLocked = frame >= lockFrame;

  const lockBounce = spring({
    frame: Math.max(0, frame - lockFrame),
    fps,
    config: { damping: 14, stiffness: 220 },
  });

  const tapDip =
    frame >= openFrame - 4 && frame < openFrame + 6
      ? interpolate(frame, [openFrame - 4, openFrame, openFrame + 6], [1, 0.96, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  const displayed = isLocked ? options[safeTarget] : options[0];
  const itemRowHeight = 46;
  const maxVisibleRows = Math.min(4, options.length);
  const scrollTranslateY = Math.max(
    0,
    Math.min(
      Math.max(0, (options.length - maxVisibleRows) * itemRowHeight),
      (scrollNorm - 1.2) * itemRowHeight
    )
  );

  return (
    <div style={{ position: "relative", width, fontFamily: fontSans, zIndex: 45 }}>
      <div
        style={{
          fontSize: 12,
          fontWeight: 700,
          color: "#94a3b8",
          marginBottom: 8,
          letterSpacing: "0.02em",
        }}
      >
        {label}
      </div>

      <div
        style={{
          padding: "12px 16px",
          borderRadius: 14,
          backgroundColor: surfaceRaised,
          border: `1.5px solid ${menuOpen > 0.1 || isLocked ? accentColor : borderColor}`,
          boxShadow:
            menuOpen > 0.1 || isLocked
              ? `inset 2px 2px 6px rgba(0,0,0,0.62), 0 0 24px ${glowColor}`
              : "inset 2px 2px 6px rgba(0,0,0,0.62)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transform: `scale(${(tapDip * (isLocked ? 1 + 0.025 * Math.sin(lockBounce * Math.PI) : 1)).toFixed(4)})`,
        }}
      >
        <span style={{ fontSize: 15, fontWeight: 700, color: "#f8fafc" }}>{displayed?.label}</span>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke={isLocked ? accentColor : "#94a3b8"}
          strokeWidth="2.4"
          style={{
            transform: `rotate(${(menuOpen * 180).toFixed(1)}deg)`,
          }}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>

      {menuOpen > 0.02 ? (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            marginTop: 8,
            borderRadius: 16,
            backgroundColor: surfaceMenu,
            border: `1.5px solid ${accentColor}`,
            boxShadow: `0 28px 65px rgba(0, 0, 0, 0.92), 0 0 36px ${glowColor}`,
            overflow: "hidden",
            height: maxVisibleRows * itemRowHeight + 12,
            padding: 6,
            boxSizing: "border-box",
            opacity: menuOpen,
            transform: `translate3d(0, ${((1 - menuOpen) * -12).toFixed(2)}px, 0) scale(${(0.95 + 0.05 * menuOpen).toFixed(4)})`,
            transformOrigin: "top center",
          }}
        >
          <div
            style={{
              transform: `translate3d(0, -${scrollTranslateY.toFixed(2)}px, 0)`,
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            {options.map((opt, idx) => {
              const active = idx === activeHoverIdx;
              return (
                <div
                  key={opt.value}
                  style={{
                    height: itemRowHeight - 2,
                    padding: "0 14px",
                    borderRadius: 11,
                    backgroundColor: active ? accentColor : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    color: active ? "#ffffff" : "#cbd5e1",
                  }}
                >
                  <span style={{ fontSize: 14, fontWeight: active ? 700 : 500 }}>{opt.label}</span>
                  {opt.hint ? (
                    <span
                      style={{
                        fontFamily: fontMono,
                        fontSize: 11.5,
                        color: active ? "#e0f2fe" : "#64748b",
                      }}
                    >
                      {opt.hint}
                    </span>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
};
