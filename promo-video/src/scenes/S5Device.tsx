import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CINEMATIC_EASE, SMOOTH_3D_SWEEP, UnifiedPageCamera, type UnifiedCameraKeyframe } from "../components/UnifiedPageCamera";
import { IPhone3DMockup } from "../components/IPhone3DMockup";
import { TouchEffectSurface } from "../components/TouchEffectSurface";
import { VelolynxDesktop } from "../ui/VelolynxDesktop";
import { MobileDashboard } from "../ui/MobileDashboard";
import { MONO, SANS, T, clamp } from "../theme";

const TAP = 118;

/** --landscape web stage + WebGL 3D iPhone sweep, then switching the layout to --portrait. */
export const S5Device: React.FC = () => {
  const frame = useCurrentFrame();

  const sweep = interpolate(frame, [0, 64], [0, 1], { ...clamp, easing: SMOOTH_3D_SWEEP });
  const toPortrait = interpolate(frame, [TAP + 4, TAP + 34], [0, 1], { ...clamp, easing: CINEMATIC_EASE });
  const orbit = Math.sin(interpolate(frame, [TAP + 4, 214], [0, Math.PI], clamp)) * -9;

  const webKeyframes: UnifiedCameraKeyframe[] = [
    { frame: 0, scale: 0.62, x: -330, y: 0, rotateY: 8, rotateX: 3 },
    { frame: 110, scale: 0.66, x: -310, y: -10, rotateY: 4, rotateX: 2 },
  ];

  const frameGuide = interpolate(frame, [TAP + 16, TAP + 40], [0, 1], clamp);
  const guideW = 540;
  const guideH = 960;

  return (
    <AbsoluteFill>
      {/* Landscape web stage */}
      <AbsoluteFill style={{ opacity: 1 - toPortrait, transform: `translate3d(${(-toPortrait * 260).toFixed(1)}px, 0, 0)` }}>
        <UnifiedPageCamera keyframes={webKeyframes} surfaceBase={T.surfaceBase} borderColor="rgba(148, 163, 184, 0.18)" fontFamily={SANS} motionCurve="hermite-c1">
          <VelolynxDesktop countFrom={6} />
        </UnifiedPageCamera>
      </AbsoluteFill>

      {/* 9:16 safe-frame guide for portrait output */}
      {frameGuide > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: 960 + 40 - guideW / 2,
            top: 540 - guideH / 2 + 10,
            width: guideW,
            height: guideH,
            borderRadius: 34,
            border: "2px dashed rgba(96, 165, 250, 0.65)",
            opacity: frameGuide,
            transform: `scale(${(0.94 + 0.06 * frameGuide).toFixed(4)})`,
          }}
        >
          <div style={{ position: "absolute", top: -18, left: 24, padding: "6px 14px", borderRadius: 10, backgroundColor: "#0c1322", border: `1.5px solid ${T.primarySoft}`, fontFamily: MONO, fontSize: 15, fontWeight: 700, color: T.text }}>
            1080 × 1920
          </div>
        </div>
      ) : null}

      <IPhone3DMockup
        width={360}
        rotateX={interpolate(sweep, [0, 1], [14, 0]) + orbit * 0.15}
        rotateY={interpolate(sweep, [0, 1], [-50, 0]) + orbit}
        translateX={interpolate(toPortrait, [0, 1], [470, 40])}
        translateY={-20}
        glareStartFrame={46}
        accentColor={T.primary}
        screenBg={T.surfaceBase}
        fontFamily={SANS}
      >
        <MobileDashboard countFrom={20} tapFrame={78} />
      </IPhone3DMockup>

      {/* Aspect switch */}
      <div style={{ position: "absolute", left: 120, top: 56, width: 560 }}>
        <div style={{ display: "flex", padding: 6, borderRadius: 18, backgroundColor: T.surfaceInset, boxShadow: T.shadowInset, fontFamily: SANS }}>
          {[
            { label: "Landscape", meta: "16:9", active: toPortrait < 0.5 },
            { label: "Portrait", meta: "9:16", active: toPortrait >= 0.5 },
          ].map((opt, i) => (
            <div key={opt.label} style={{ flex: 1 }}>
              <TouchEffectSurface
                effects={i === 1 ? ["pudding_touch", "water_ripple", "tactile_touch"] : ["tactile_touch"]}
                pressFrame={i === 1 ? TAP : undefined}
                borderRadius={14}
                surfaceBg={opt.active ? T.surfaceRaised : "transparent"}
                accentColor={T.primary}
                glowColor="rgba(59, 130, 246, 0.35)"
              >
                <div style={{ height: 52, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, fontSize: 18, fontWeight: 700, color: opt.active ? T.text : T.textMuted }}>
                  {opt.label}
                  <span style={{ fontFamily: MONO, fontSize: 14, color: opt.active ? T.primarySoft : T.textDim }}>{opt.meta}</span>
                </div>
              </TouchEffectSurface>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
