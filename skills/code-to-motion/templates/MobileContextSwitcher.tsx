import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { TouchEffectSurface, type TouchEffectMode } from "./TouchEffectSurface";
import { evaluateMotionCurve, type MotionCurveName } from "./UnifiedPageCamera";

export interface MobileContextPanel {
  id: string;
  label: string;
  buttonLabel?: string;
  accentColor?: string;
  content: React.ReactNode;
}

export type MobileContextSwitcherMode = "swipe_action" | "swipe_use_button";

/**
 * Mode --swipe_action & --swipe_use_button engine:
 * - swipe_action: simulates mobile finger drag swipe gesture with motion trail & horizontal card glide.
 * - swipe_use_button: renders tactile buttons wrapped in TouchEffectSurface that press and switch panels.
 * - bleedFullScreen: renders 1:1 edge-to-edge mobile screens inside Mobile3DMockup without extra card chrome
 *   or top collision against the status bar / Dynamic Island, docking compact controls above the bottom dock.
 */
export const MobileContextSwitcher: React.FC<{
  mode: MobileContextSwitcherMode;
  panels: MobileContextPanel[];
  switchFrames: number[];
  transitionFrames?: number;
  motionCurve?: MotionCurveName;
  touchEffects?: TouchEffectMode[];
  accentColor?: string;
  surfaceBg?: string;
  borderColor?: string;
  showFingerIndicator?: boolean;
  height?: number | string;
  fontFamily?: string;
  bleedFullScreen?: boolean;
  switcherBottomOffset?: number;
  style?: React.CSSProperties;
}> = ({
  mode,
  panels,
  switchFrames,
  transitionFrames = 20,
  motionCurve = "expo-snap",
  touchEffects = ["tactile_touch", "water_ripple", "back_glow"],
  accentColor = "#3b82f6",
  surfaceBg = "#111622",
  borderColor = "rgba(148, 163, 184, 0.2)",
  showFingerIndicator = true,
  height = 460,
  fontFamily = "Inter, system-ui, sans-serif",
  bleedFullScreen = false,
  switcherBottomOffset = 86,
  style,
}) => {
  const frame = useCurrentFrame();

  let activePos = 0;
  let activeSwitchIndex = 0;
  for (let i = 0; i < switchFrames.length; i++) {
    const sf = switchFrames[i];
    if (frame <= sf) break;
    const raw = Math.min(1, (frame - sf) / Math.max(1, transitionFrames));
    activePos += evaluateMotionCurve(raw, motionCurve);
    if (frame >= sf) activeSwitchIndex = i + 1;
  }

  const clampedIdx = Math.min(panels.length - 1, Math.round(activePos));
  const activeAccent = panels[clampedIdx]?.accentColor ?? accentColor;

  let activeSwipeT = -1;
  if (mode === "swipe_action" && showFingerIndicator) {
    for (const sf of switchFrames) {
      if (frame >= sf - 6 && frame <= sf + transitionFrames + 4) {
        activeSwipeT = interpolate(
          frame,
          [sf - 6, sf + transitionFrames + 4],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );
        break;
      }
    }
  }

  const dragTilt =
    activeSwipeT >= 0 && activeSwipeT <= 1 ? -Math.sin(activeSwipeT * Math.PI) * 2.2 : 0;

  if (bleedFullScreen) {
    return (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          fontFamily,
          ...style,
        }}
      >
        {panels.map((p, idx) => {
          const offsetPct = (idx - activePos) * 100;
          if (Math.abs(offsetPct) > 105) return null;
          return (
            <div
              key={p.id}
              style={{
                position: "absolute",
                inset: 0,
                padding: 0,
                boxSizing: "border-box",
                transform: `translate3d(${offsetPct.toFixed(2)}%, 0, 0) rotateZ(${(dragTilt * 0.4).toFixed(2)}deg)`,
              }}
            >
              {p.content}
            </div>
          );
        })}

        {mode === "swipe_use_button" ? (
          <div
            style={{
              position: "absolute",
              left: 16,
              right: 16,
              bottom: switcherBottomOffset,
              zIndex: 58,
              display: "grid",
              gridTemplateColumns: `repeat(${Math.min(4, Math.max(1, panels.length))}, 1fr)`,
              gap: 6,
              padding: 4,
              borderRadius: 14,
              backgroundColor: "rgba(12, 16, 26, 0.90)",
              border: "1px solid rgba(148, 163, 184, 0.18)",
              backdropFilter: "blur(8px)",
            }}
          >
            {panels.map((p, idx) => {
              const isSelected = idx === Math.min(panels.length - 1, activeSwitchIndex);
              const triggerFrame = idx === 0 ? -999 : switchFrames[idx - 1] ?? -999;
              const pillAccent = p.accentColor ?? accentColor;
              return (
                <TouchEffectSurface
                  key={p.id}
                  effects={touchEffects}
                  pressFrame={triggerFrame}
                  active={isSelected}
                  borderRadius={10}
                  surfaceBg={isSelected ? pillAccent : surfaceBg}
                  accentColor={pillAccent}
                  glowColor={`${pillAccent}55`}
                >
                  <div
                    style={{
                      padding: "6px 8px",
                      textAlign: "center",
                      fontSize: 11,
                      fontWeight: 700,
                      color: isSelected ? "#ffffff" : "#94a3b8",
                      border: isSelected ? "none" : `1px solid ${borderColor}`,
                      borderRadius: 10,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {p.buttonLabel ?? p.label}
                  </div>
                </TouchEffectSurface>
              );
            })}
          </div>
        ) : null}

        {activeSwipeT >= 0 ? (
          <>
            <div
              style={{
                position: "absolute",
                left: `${(76 - evaluateMotionCurve(activeSwipeT, motionCurve) * 52).toFixed(2)}%`,
                bottom: switcherBottomOffset + 22,
                width: 68,
                height: 12,
                borderRadius: 9999,
                background: `linear-gradient(90deg, ${activeAccent}88, transparent)`,
                opacity: Math.sin(activeSwipeT * Math.PI) * 0.85,
                pointerEvents: "none",
                zIndex: 60,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: `${(76 - evaluateMotionCurve(activeSwipeT, motionCurve) * 52).toFixed(2)}%`,
                bottom: switcherBottomOffset + 12,
                width: 34,
                height: 34,
                marginLeft: -17,
                borderRadius: 9999,
                backgroundColor: "rgba(255, 255, 255, 0.92)",
                border: `2.5px solid ${activeAccent}`,
                boxShadow: `0 6px 20px ${activeAccent}`,
                opacity: Math.sin(activeSwipeT * Math.PI),
                transform: `scale(${(0.88 + 0.14 * Math.sin(activeSwipeT * Math.PI)).toFixed(3)})`,
                pointerEvents: "none",
                zIndex: 60,
              }}
            />
          </>
        ) : null}
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 14,
        width: "100%",
        fontFamily,
        ...style,
      }}
    >
      {mode === "swipe_use_button" ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${Math.min(4, Math.max(1, panels.length))}, 1fr)`,
            gap: 10,
          }}
        >
          {panels.map((p, idx) => {
            const isSelected = idx === Math.min(panels.length - 1, activeSwitchIndex);
            const triggerFrame = idx === 0 ? -999 : switchFrames[idx - 1] ?? -999;
            return (
              <TouchEffectSurface
                key={p.id}
                effects={touchEffects}
                pressFrame={triggerFrame}
                active={isSelected}
                borderRadius={14}
                surfaceBg={isSelected ? p.accentColor ?? accentColor : surfaceBg}
                accentColor={p.accentColor ?? accentColor}
                glowColor={`${p.accentColor ?? accentColor}55`}
              >
                <div
                  style={{
                    padding: "11px 10px",
                    textAlign: "center",
                    fontSize: 13.5,
                    fontWeight: 700,
                    color: isSelected ? "#ffffff" : "#94a3b8",
                    border: isSelected ? "none" : `1px solid ${borderColor}`,
                    borderRadius: 14,
                  }}
                >
                  {p.buttonLabel ?? p.label}
                </div>
              </TouchEffectSurface>
            );
          })}
        </div>
      ) : null}

      <div
        style={{
          position: "relative",
          width: "100%",
          height,
          overflow: "hidden",
          borderRadius: 22,
          border: `1px solid ${borderColor}`,
          backgroundColor: surfaceBg,
          transform: `rotateZ(${dragTilt.toFixed(2)}deg)`,
        }}
      >
        {panels.map((p, idx) => {
          const offsetPct = (idx - activePos) * 100;
          if (Math.abs(offsetPct) > 105) return null;
          return (
            <div
              key={p.id}
              style={{
                position: "absolute",
                inset: 0,
                padding: 18,
                boxSizing: "border-box",
                transform: `translate3d(${offsetPct.toFixed(2)}%, 0, 0)`,
              }}
            >
              {p.content}
            </div>
          );
        })}

        {activeSwipeT >= 0 ? (
          <>
            <div
              style={{
                position: "absolute",
                left: `${(76 - evaluateMotionCurve(activeSwipeT, motionCurve) * 52).toFixed(2)}%`,
                bottom: 52,
                width: 68,
                height: 12,
                borderRadius: 9999,
                background: `linear-gradient(90deg, ${activeAccent}88, transparent)`,
                opacity: Math.sin(activeSwipeT * Math.PI) * 0.85,
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: `${(76 - evaluateMotionCurve(activeSwipeT, motionCurve) * 52).toFixed(2)}%`,
                bottom: 42,
                width: 34,
                height: 34,
                marginLeft: -17,
                borderRadius: 9999,
                backgroundColor: "rgba(255, 255, 255, 0.92)",
                border: `2.5px solid ${activeAccent}`,
                boxShadow: `0 6px 20px ${activeAccent}`,
                opacity: Math.sin(activeSwipeT * Math.PI),
                transform: `scale(${(0.88 + 0.14 * Math.sin(activeSwipeT * Math.PI)).toFixed(3)})`,
                pointerEvents: "none",
              }}
            />
          </>
        ) : null}
      </div>

      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 8 }}>
        {panels.map((p, idx) => {
          const dist = Math.min(1, Math.abs(idx - activePos));
          const dotW = interpolate(dist, [0, 1], [24, 8]);
          return (
            <div
              key={p.id}
              style={{
                width: dotW,
                height: 8,
                borderRadius: 9999,
                backgroundColor: dist < 0.45 ? p.accentColor ?? accentColor : "rgba(148, 163, 184, 0.32)",
              }}
            />
          );
        })}
      </div>
    </div>
  );
};
