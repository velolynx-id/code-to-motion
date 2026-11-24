import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { UnifiedPageCamera, FocusRegion, RimSweep, SMOOTH_3D_SWEEP } from "./components/UnifiedPageCamera";
import { IPhone3DMockup } from "./components/IPhone3DMockup";
import { CinematicKineticText, type KineticBeat } from "./components/CinematicKineticText";
import { cinemaGlide } from "./components/CinemaTransitions";

const TRANSITION_FRAMES = 18;
const SCENE_1_FRAMES = 88;
const SCENE_2_FRAMES = 80;
export const TOTAL_SAMPLE_FRAMES = SCENE_1_FRAMES + SCENE_2_FRAMES - TRANSITION_FRAMES; // 150f = 5.00s @ 30fps

const FONT_SANS = "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
const FONT_MONO = "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

const BEATS: KineticBeat[] = [
  {
    id: "beat-1-ui",
    startFrame: 2,
    endFrame: 68,
    contextLead: "Extracted React + Tailwind Tokens",
    line1: "Direct Spotlight",
    line2Accent: "In-Place Focus",
    accent: "primary",
    portraitZone: "bottom-impact",
  },
  {
    id: "beat-2-3d",
    startFrame: 72,
    endFrame: 147,
    contextLead: "Hardware-Adaptive WebGL 3D",
    line1: "Real Mobile Flow",
    line2Accent: "GPU Or GitHub CI",
    accent: "success",
    portraitZone: "bottom-impact",
  },
];

const SceneDashboardSpotlight: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const focusMix = interpolate(frame, [16, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const confirmClick = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  const cardFocus = 0.25 + 0.75 * focusMix;
  const siblingFocus = 1 - focusMix * 0.92;

  return (
    <UnifiedPageCamera
      canvasWidth={1440}
      canvasHeight={960}
      surfaceBase="#0b101b"
      borderColor="rgba(148, 163, 184, 0.16)"
      fontFamily={FONT_SANS}
      accentGlow="rgba(59, 130, 246, 0.14)"
      keyframes={[
        { frame: 0, scale: 1.04, x: -380, y: 120, rotateX: 3.5, rotateY: -3.2 },
        { frame: 32, scale: 1.36, x: -585, y: 110, rotateX: 1.5, rotateY: 1.8 },
        { frame: 87, scale: 1.40, x: -598, y: 105, rotateX: 1.0, rotateY: 1.0 },
      ]}
    >
      <div style={{ padding: "34px 40px", display: "flex", flexDirection: "column", gap: 26 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(148, 163, 184, 0.12)",
            paddingBottom: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: "linear-gradient(135deg, #2563eb 0%, #0ea5e9 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 8px 24px rgba(37, 99, 235, 0.38)",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.4">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 700, color: "#f8fafc", letterSpacing: "-0.02em" }}>
                CodeToMotion Live Console
              </div>
              <div style={{ fontSize: 13, color: "#94a3b8" }}>
                Omnichannel Margin & Stock Sync Monitor
              </div>
            </div>
          </div>

          <div
            style={{
              padding: "8px 16px",
              borderRadius: 10,
              backgroundColor: "rgba(16, 185, 129, 0.12)",
              border: "1px solid rgba(16, 185, 129, 0.35)",
              color: "#34d399",
              fontSize: 13,
              fontWeight: 600,
              fontFamily: FONT_MONO,
            }}
          >
            SYNC ACTIVE
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1.15fr", gap: 22 }}>
          <FocusRegion focus={siblingFocus} borderRadius={18}>
            <div
              style={{
                padding: 24,
                borderRadius: 18,
                backgroundColor: "#111827",
                border: "1px solid rgba(148, 163, 184, 0.14)",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 600, color: "#94a3b8" }}>Active Warehouses</div>
              <div style={{ fontSize: 34, fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.03em" }}>
                4 Zones
              </div>
              <div style={{ fontSize: 13, color: "#64748b" }}>Zero manual CSV edits</div>
            </div>
          </FocusRegion>

          <FocusRegion focus={siblingFocus} borderRadius={18}>
            <div
              style={{
                padding: 24,
                borderRadius: 18,
                backgroundColor: "#111827",
                border: "1px solid rgba(148, 163, 184, 0.14)",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 600, color: "#94a3b8" }}>Daily Shipments</div>
              <div style={{ fontSize: 34, fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.03em" }}>
                1,284 Orders
              </div>
              <div style={{ fontSize: 13, color: "#64748b" }}>Auto-reserved via API</div>
            </div>
          </FocusRegion>

          <FocusRegion
            focus={cardFocus}
            popScale={1.08}
            accentColor="rgba(59, 130, 246, 0.92)"
            glowColor="rgba(59, 130, 246, 0.42)"
            sweepFrame={28}
            borderRadius={18}
          >
            <div
              style={{
                padding: 24,
                borderRadius: 18,
                background: "linear-gradient(155deg, #13213c 0%, #0f172a 100%)",
                border: "1px solid rgba(96, 165, 250, 0.42)",
                display: "flex",
                flexDirection: "column",
                gap: 12,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <RimSweep startFrame={28} durationFrames={32} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: "#93c5fd" }}>
                  Anti-Oversell Protection
                </span>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    fontFamily: FONT_MONO,
                    padding: "4px 10px",
                    borderRadius: 8,
                    backgroundColor: "rgba(16, 185, 129, 0.16)",
                    color: "#34d399",
                  }}
                >
                  99.98%
                </span>
              </div>
              <div style={{ fontSize: 36, fontWeight: 800, color: "#ffffff", letterSpacing: "-0.03em" }}>
                Rp 184.500.000
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 4 }}>
                <span style={{ fontSize: 13, color: "#cbd5e1" }}>Protected net revenue</span>
                <div
                  style={{
                    padding: "7px 14px",
                    borderRadius: 10,
                    backgroundColor: confirmClick > 0.5 ? "#10b981" : "#2563eb",
                    color: "#ffffff",
                    fontSize: 12,
                    fontWeight: 700,
                    transform: `scale(${(0.95 + 0.05 * confirmClick).toFixed(3)})`,
                  }}
                >
                  {confirmClick > 0.5 ? "Synced Live" : "Verify Quota"}
                </div>
              </div>
            </div>
          </FocusRegion>
        </div>

        <FocusRegion focus={siblingFocus} borderRadius={18}>
          <div
            style={{
              padding: 24,
              borderRadius: 18,
              backgroundColor: "#0e1525",
              border: "1px solid rgba(148, 163, 184, 0.12)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#e2e8f0" }}>
                Master SKU Allocation Queue
              </div>
              <div style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>
                Physical warehouse barcodes mapped dynamically across channels
              </div>
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              {["SKU-A102", "SKU-B440", "SKU-K812"].map((code) => (
                <div
                  key={code}
                  style={{
                    padding: "8px 14px",
                    borderRadius: 10,
                    backgroundColor: "#162033",
                    border: "1px solid rgba(148, 163, 184, 0.16)",
                    fontFamily: FONT_MONO,
                    fontSize: 13,
                    color: "#cbd5e1",
                  }}
                >
                  {code}
                </div>
              ))}
            </div>
          </div>
        </FocusRegion>
      </div>
    </UnifiedPageCamera>
  );
};

const SceneMobileWebGL: React.FC = () => {
  const frame = useCurrentFrame();
  const sweepT = interpolate(frame, [0, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SMOOTH_3D_SWEEP,
  });

  const rotateY = interpolate(sweepT, [0, 1], [-42, 4]) + Math.sin(frame * 0.06) * 1.4;
  const rotateX = interpolate(sweepT, [0, 1], [16, 4]);
  const scale = interpolate(sweepT, [0, 1], [0.84, 0.92]);
  const translateY = -125 + Math.cos(frame * 0.05) * 4;

  const scanVerified = frame >= 36;

  return (
    <IPhone3DMockup
      width={440}
      rotateX={rotateX}
      rotateY={rotateY}
      scale={scale}
      translateY={translateY}
      glareStartFrame={18}
      glareDuration={28}
      accentColor="#10b981"
      screenBg="#080d18"
      fontFamily={FONT_SANS}
      showStatusBar
    >
      <div
        style={{
          height: "100%",
          width: "100%",
          padding: "76px 26px 40px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(180deg, #0b1220 0%, #050912 100%)",
          color: "#f8fafc",
          boxSizing: "border-box",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.02em" }}>
              Warehouse Scanner
            </span>
            <span
              style={{
                padding: "5px 12px",
                borderRadius: 9999,
                backgroundColor: scanVerified
                  ? "rgba(16, 185, 129, 0.18)"
                  : "rgba(59, 130, 246, 0.18)",
                color: scanVerified ? "#34d399" : "#60a5fa",
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              {scanVerified ? "Verified" : "Scanning..."}
            </span>
          </div>

          <div
            style={{
              height: 220,
              borderRadius: 22,
              backgroundColor: "#0e172a",
              border: `1.5px solid ${
                scanVerified ? "rgba(16, 185, 129, 0.65)" : "rgba(59, 130, 246, 0.45)"
              }`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
              boxShadow: scanVerified
                ? "0 0 36px rgba(16, 185, 129, 0.24)"
                : "0 0 28px rgba(59, 130, 246, 0.18)",
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 700, color: "#f8fafc" }}>
              82EBS-M-BLK
            </div>
            <div style={{ fontSize: 14, color: "#94a3b8" }}>
              Stock Deducted: -1 Unit (Rak B-04)
            </div>
          </div>

          <div
            style={{
              padding: 18,
              borderRadius: 18,
              backgroundColor: "#111a2e",
              border: "1px solid rgba(148, 163, 184, 0.16)",
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            <div style={{ fontSize: 13, color: "#94a3b8" }}>Marketplace Sync Status</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#34d399" }}>
              Updated Across Channels
            </div>
          </div>
        </div>

        <div
          style={{
            padding: "16px 20px",
            borderRadius: 16,
            background: scanVerified
              ? "linear-gradient(90deg, #10b981 0%, #059669 100%)"
              : "linear-gradient(90deg, #2563eb 0%, #1d4ed8 100%)",
            textAlign: "center",
            fontSize: 15,
            fontWeight: 700,
            color: "#ffffff",
            boxShadow: "0 12px 28px rgba(16, 185, 129, 0.28)",
          }}
        >
          {scanVerified ? "Confirm Next Package" : "Locking Barcode..."}
        </div>
      </div>
    </IPhone3DMockup>
  );
};

export const SampleScene: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 24%, #111c33 0%, #070b14 56%, #03050a 100%)",
      }}
    >
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={SCENE_1_FRAMES}>
          <SceneDashboardSpotlight />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={cinemaGlide({ direction: "left", distance: 64 })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_2_FRAMES}>
          <SceneMobileWebGL />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <CinematicKineticText
        beats={BEATS}
        show
        showContextLead
        fontSans={FONT_SANS}
      />
    </AbsoluteFill>
  );
};
