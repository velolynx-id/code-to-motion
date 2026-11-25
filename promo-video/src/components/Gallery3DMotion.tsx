import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  evaluateMotionCurve,
  resolveCameraAngle,
  resolveLensFocus,
  type CameraAnglePreset,
  type MotionCurveName,
} from "./UnifiedPageCamera";

export interface Gallery3DFeatureItem {
  id: string;
  label: string;
  subtitle?: string;
  accentColor?: string;
  glowColor?: string;
  icon: React.ReactNode;
}

/**
 * Mode --3D_galery_motion (also --3D_gallery_motion):
 * General-purpose, context-adaptive 3D orbital feature summary with radial explode entry,
 * continuous flying orbit, Z-depth sorting around a central product/brand hub, and optical DOF focus.
 */
export const Gallery3DMotion: React.FC<{
  centerContent: React.ReactNode;
  features: Gallery3DFeatureItem[];
  explodeFrame?: number;
  focusIndex?: number;
  orbitSpeedDegPerFrame?: number;
  orbitRadiusX?: number;
  orbitRadiusY?: number;
  orbitTiltDeg?: number;
  fStop?: number;
  cameraAngle?: CameraAnglePreset;
  motionCurve?: MotionCurveName;
  width?: number;
  height?: number;
  cardWidth?: number;
  ringColor?: string;
  surfaceBg?: string;
  borderColor?: string;
  fontFamily?: string;
  style?: React.CSSProperties;
}> = ({
  centerContent,
  features,
  explodeFrame = 10,
  focusIndex,
  orbitSpeedDegPerFrame = 0.7,
  orbitRadiusX = 330,
  orbitRadiusY = 148,
  orbitTiltDeg = 14,
  fStop = 2.4,
  cameraAngle = "eye-level",
  motionCurve = "expo-snap",
  width = 880,
  height = 560,
  cardWidth = 204,
  ringColor = "rgba(96, 165, 250, 0.28)",
  surfaceBg = "rgba(15, 23, 42, 0.92)",
  borderColor = "rgba(148, 163, 184, 0.26)",
  fontFamily = "Inter, system-ui, sans-serif",
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lens = resolveLensFocus(fStop);
  const angle = resolveCameraAngle(cameraAngle);

  const explodeRaw = interpolate(frame, [explodeFrame, explodeFrame + 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const explodeT = evaluateMotionCurve(explodeRaw, motionCurve);

  const hubSpring = spring({
    frame: Math.max(0, frame - Math.max(0, explodeFrame - 6)),
    fps,
    config: { damping: 16, stiffness: 190, mass: 0.8 },
  });

  const n = Math.max(1, features.length);
  const orbitAngleRad = ((frame - explodeFrame) * orbitSpeedDegPerFrame * Math.PI) / 180;
  const tiltRad = (orbitTiltDeg * Math.PI) / 180;
  const hasFocus = focusIndex !== undefined && focusIndex >= 0 && focusIndex < features.length;

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        perspective: angle.perspective,
        fontFamily,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          transform: `rotateX(${angle.rx.toFixed(2)}deg) rotateY(${angle.ry.toFixed(2)}deg) rotateZ(${angle.rz.toFixed(2)}deg)`,
        }}
      >
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            opacity: explodeT * 0.9,
          }}
        >
          <ellipse
            cx={width / 2}
            cy={height / 2}
            rx={orbitRadiusX * explodeT}
            ry={orbitRadiusY * explodeT}
            fill="none"
            stroke={ringColor}
            strokeWidth="1.6"
            strokeDasharray="8 8"
            transform={`rotate(${-orbitTiltDeg * 0.45} ${width / 2} ${height / 2})`}
          />
          <ellipse
            cx={width / 2}
            cy={height / 2}
            rx={orbitRadiusX * 0.68 * explodeT}
            ry={orbitRadiusY * 0.68 * explodeT}
            fill="none"
            stroke={ringColor}
            strokeOpacity={0.55}
            strokeWidth="1.2"
          />
        </svg>

        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: `translate(-50%, -50%) scale(${(0.75 + 0.25 * hubSpring).toFixed(4)})`,
            zIndex: 40,
          }}
        >
          {centerContent}
        </div>

        {features.map((feat, idx) => {
          const baseTheta = (Math.PI * 2 * idx) / n + orbitAngleRad;
          const rawX = Math.cos(baseTheta) * orbitRadiusX;
          const flatY = Math.sin(baseTheta) * orbitRadiusY;
          const x = rawX * explodeT;
          const y = (flatY * Math.cos(tiltRad) - rawX * 0.14 * Math.sin(tiltRad)) * explodeT;
          const depth = Math.sin(baseTheta);

          const isSpotlight = hasFocus && focusIndex === idx;
          const depthScale = interpolate(depth, [-1, 1], [0.76, 1.12]);
          const cardScale = (0.28 + 0.72 * explodeT) * depthScale * (isSpotlight ? 1.12 : 1);

          const rawBlur = isSpotlight
            ? 0
            : Math.max(0, (0.55 - depth) * 0.55 * lens.maxBlurPx) +
              (hasFocus && !isSpotlight ? lens.maxBlurPx * 0.35 : 0);

          const cardOpacity =
            explodeT < 0.03
              ? 0
              : Math.min(
                  1,
                  explodeT *
                    interpolate(depth, [-1, 1], [0.56, 1]) *
                    (hasFocus && !isSpotlight ? 0.68 : 1)
                );

          const cardZ = isSpotlight ? 90 : Math.round(40 + depth * 30);
          const itemAccent = feat.accentColor ?? "#60a5fa";
          const itemGlow = feat.glowColor ?? "rgba(59, 130, 246, 0.34)";
          const cardRotateY = -Math.cos(baseTheta) * 14 * explodeT;

          return (
            <div
              key={feat.id}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: cardWidth,
                marginLeft: -cardWidth / 2,
                marginTop: -44,
                zIndex: cardZ,
                opacity: cardOpacity,
                transform: `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${(depth * 90).toFixed(1)}px) scale(${cardScale.toFixed(4)}) rotateY(${cardRotateY.toFixed(2)}deg)`,
                filter: rawBlur > 0.15 ? `blur(${rawBlur.toFixed(2)}px)` : undefined,
              }}
            >
              <div
                style={{
                  padding: "13px 15px",
                  borderRadius: 18,
                  backgroundColor: surfaceBg,
                  border: `1.5px solid ${isSpotlight ? itemAccent : borderColor}`,
                  boxShadow: isSpotlight
                    ? `0 22px 54px rgba(0, 0, 0, 0.85), 0 0 32px ${itemGlow}`
                    : "0 18px 40px rgba(0, 0, 0, 0.72)",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  backdropFilter: "blur(10px)",
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    backgroundColor: `${itemAccent}22`,
                    border: `1px solid ${itemAccent}66`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: itemAccent,
                    flexShrink: 0,
                  }}
                >
                  {feat.icon}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 800,
                      color: "#f8fafc",
                      lineHeight: 1.2,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {feat.label}
                  </div>
                  {feat.subtitle ? (
                    <div
                      style={{
                        fontSize: 11.5,
                        color: "#94a3b8",
                        marginTop: 2,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {feat.subtitle}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
