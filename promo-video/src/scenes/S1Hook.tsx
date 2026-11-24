import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CINEMATIC_EASE, UnifiedPageCamera, buildCameraMovementPath } from "../components/UnifiedPageCamera";
import { TouchEffectSurface } from "../components/TouchEffectSurface";
import { VelolynxDesktop } from "../ui/VelolynxDesktop";
import { IconBell, IconCheck } from "../ui/icons";
import { MONO, SANS, T, clamp } from "../theme";

const COMMAND = "code-to-motion --promo --context --landscape";

/** Hook: manual screen recording pain, then the one-line command that replaces it. */
export const S1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const keyframes = buildCameraMovementPath({
    movement: "steadicam-float",
    durationFrames: 170,
    anglePreset: "dutch-low",
    baseScale: 1.0,
    focusX: -40,
    focusY: -70,
  });

  const take = frame < 26 ? 5 : frame < 54 ? 6 : 7;
  const recSec = 41 + Math.floor(frame / 30);
  const recOn = frame % 30 < 18;
  const toast = interpolate(frame, [30, 42, 78, 88], [0, 1, 1, 0], clamp);
  const ruined = interpolate(frame, [34, 46], [0, 1], clamp);

  const termIn = spring({ frame: Math.max(0, frame - 88), fps, config: { damping: 18, stiffness: 150, mass: 0.9 } });
  const typed = Math.floor(interpolate(frame, [100, 136], [0, COMMAND.length], clamp));
  const runP = interpolate(frame, [142, 166], [0, 1], { ...clamp, easing: CINEMATIC_EASE });
  const recorderDim = interpolate(frame, [88, 120], [1, 0.55], clamp);

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: recorderDim }}>
        <UnifiedPageCamera
          keyframes={keyframes}
          canvasWidth={1280}
          canvasHeight={800}
          surfaceBase="#0b0f19"
          borderColor="rgba(148, 163, 184, 0.22)"
          fontFamily={SANS}
          accentGlow="rgba(244, 63, 94, 0.10)"
          motionCurve="smooth-sweep"
        >
          {/* Window chrome */}
          <div style={{ height: 52, display: "flex", alignItems: "center", gap: 10, padding: "0 20px", borderBottom: `1px solid ${T.border}`, backgroundColor: "#0e1320" }}>
            {["#f43f5e", "#f59e0b", "#10b981"].map((c) => (
              <span key={c} style={{ width: 13, height: 13, borderRadius: 9999, backgroundColor: c, opacity: 0.85 }} />
            ))}
            <span style={{ marginLeft: 16, fontSize: 15, fontWeight: 600, color: T.textMuted }}>Perekam Layar · demo-dashboard-final-revisi.mov</span>
            <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10, padding: "6px 14px", borderRadius: 9999, backgroundColor: "rgba(244, 63, 94, 0.14)", border: "1px solid rgba(244, 63, 94, 0.45)" }}>
              <span style={{ width: 11, height: 11, borderRadius: 9999, backgroundColor: T.danger, opacity: recOn ? 1 : 0.25 }} />
              <span style={{ fontFamily: MONO, fontSize: 15, fontWeight: 700, color: "#fecdd3" }}>REC 00:00:{String(recSec).padStart(2, "0")}</span>
            </div>
          </div>

          {/* Recorded content: blurry, desaturated static capture */}
          <div style={{ position: "relative", height: 748, overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: 1440, height: 960, transform: "scale(0.889)", transformOrigin: "0 0", filter: `grayscale(${0.45 + ruined * 0.35}) blur(${1.2 + ruined * 1.4}px) brightness(${0.78 - ruined * 0.12})` }}>
              <VelolynxDesktop />
            </div>

            {/* Notification that ruins the take */}
            <div style={{ position: "absolute", right: 26, top: 22, width: 390, padding: "16px 18px", borderRadius: 18, backgroundColor: "rgba(28, 35, 51, 0.97)", border: `1px solid ${T.borderSoft}`, boxShadow: T.shadowFloating, display: "flex", gap: 14, alignItems: "center", opacity: toast, transform: `translate3d(${(1 - toast) * 40}px, 0, 0)` }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: T.accentSurface, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <IconBell size={20} color={T.warning} />
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700 }}>Notifikasi masuk</div>
                <div style={{ fontSize: 13.5, color: T.textMuted, marginTop: 2 }}>Rekaman terganggu, harus diulang lagi</div>
              </div>
            </div>

            {/* Take counter strip */}
            <div style={{ position: "absolute", left: 24, bottom: 24, display: "flex", gap: 12 }}>
              {[4, 5, 6].map((n) => {
                const show = n < take;
                return (
                  <div key={n} style={{ padding: "10px 16px", borderRadius: 14, backgroundColor: "rgba(12, 16, 26, 0.92)", border: `1px solid ${show ? "rgba(244, 63, 94, 0.5)" : T.border}`, opacity: show ? 1 : 0.35, display: "flex", gap: 10, alignItems: "center" }}>
                    <span style={{ fontSize: 14, fontWeight: 700 }}>Take {n}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: show ? "#fda4af" : T.textDim }}>Ulang</span>
                  </div>
                );
              })}
              <div style={{ padding: "10px 16px", borderRadius: 14, backgroundColor: "rgba(59, 130, 246, 0.16)", border: "1px solid rgba(96, 165, 250, 0.55)", fontSize: 14, fontWeight: 800, color: "#bfdbfe" }}>
                Take {take} sedang merekam
              </div>
            </div>
          </div>
        </UnifiedPageCamera>
      </AbsoluteFill>

      {/* Terminal: the one-line replacement */}
      <div
        style={{
          position: "absolute",
          right: 86,
          top: 560,
          width: 800,
          opacity: termIn,
          transform: `translate3d(${(1 - termIn) * 120}px, ${(1 - termIn) * 24}px, 0) rotateY(${(1 - termIn) * -14}deg)`,
        }}
      >
        <TouchEffectSurface effects={["back_glow"]} active={frame > 136} borderRadius={22} surfaceBg="#0c101a" glowColor="rgba(59, 130, 246, 0.40)">
          <div style={{ padding: "22px 26px", border: "1.5px solid rgba(96, 165, 250, 0.45)", borderRadius: 22, fontFamily: MONO }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
              {[0, 1, 2].map((i) => (
                <span key={i} style={{ width: 11, height: 11, borderRadius: 9999, backgroundColor: "#334155" }} />
              ))}
              <span style={{ marginLeft: 12, fontSize: 13, color: T.textDim, fontWeight: 500 }}>terminal</span>
            </div>
            <div style={{ fontSize: 21, fontWeight: 700, color: T.text, whiteSpace: "nowrap" }}>
              <span style={{ color: T.success }}>$ </span>
              {COMMAND.slice(0, typed)}
              <span style={{ display: "inline-block", width: 11, height: 24, marginLeft: 3, verticalAlign: "-4px", backgroundColor: T.primarySoft, opacity: frame % 20 < 12 ? 1 : 0 }} />
            </div>
            <div style={{ marginTop: 16, opacity: runP, display: "flex", alignItems: "center", gap: 10, fontSize: 15.5, color: "#a7f3d0", fontWeight: 500 }}>
              <IconCheck size={18} color={T.success} strokeWidth={2.6} />
              Membaca rute, komponen, dan token desain dari src/
            </div>
            <div style={{ marginTop: 12, height: 6, borderRadius: 9999, backgroundColor: "#1e293b", opacity: runP }}>
              <div style={{ width: `${runP * 100}%`, height: "100%", borderRadius: 9999, background: "linear-gradient(90deg, #3b82f6, #22d3ee)" }} />
            </div>
          </div>
        </TouchEffectSurface>
      </div>
    </AbsoluteFill>
  );
};
