import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  UnifiedPageCamera,
  FocusRegion,
  RimSweep,
  SMOOTH_3D_SWEEP,
  buildCameraMovementPath,
  interpolateFStop,
} from "./components/UnifiedPageCamera";
import { ScrollPopupSelect } from "./components/ScrollPopupSelect";
import { IPhone3DMockup } from "./components/IPhone3DMockup";
import { CinematicKineticText, type KineticBeat } from "./components/CinematicKineticText";
import { cinemaGlide } from "./components/CinemaTransitions";

const TRANSITION_FRAMES = 18;
const SCENE_1_FRAMES = 100;
const SCENE_2_FRAMES = 80;
export const TOTAL_SAMPLE_FRAMES = SCENE_1_FRAMES + SCENE_2_FRAMES - TRANSITION_FRAMES; // 162f = 5.40s @ 30fps

const FONT_SANS = "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
const FONT_MONO = "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

const BEATS: KineticBeat[] = [
  {
    id: "beat-1-optics",
    startFrame: 2,
    endFrame: 80,
    contextLead: "Frog-View To Front + f/1.8 Optical DOF",
    line1: "Scroll Popup Select",
    line2Accent: "Optical Rack Focus",
    accent: "primary",
    portraitZone: "bottom-impact",
  },
  {
    id: "beat-2-3d",
    startFrame: 84,
    endFrame: 158,
    contextLead: "Perceptual Expo-Snap + WebGL 3D",
    line1: "Pro Cinematography",
    line2Accent: "From Your Codebase",
    accent: "success",
    portraitZone: "bottom-impact",
  },
];

const SceneProCameraAndScrollPopup: React.FC = () => {
  const frame = useCurrentFrame();

  const rackFStop = interpolateFStop(frame, [16, 62], [1.8, 3.0]);
  const dropdownFocus = interpolate(frame, [8, 22, 66, 78], [0.4, 1, 1, 0.38], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const metricFocus = interpolate(frame, [48, 68], [0.32, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const keyframes = buildCameraMovementPath({
    movement: "frog-to-front",
    durationFrames: SCENE_1_FRAMES,
    baseScale: 1.04,
    peakScale: 1.24,
    focusX: 0,
    focusY: 65,
  });

  return (
    <UnifiedPageCamera
      canvasWidth={1440}
      canvasHeight={960}
      surfaceBase="#0b101b"
      borderColor="rgba(148, 163, 184, 0.16)"
      fontFamily={FONT_SANS}
      accentGlow="rgba(59, 130, 246, 0.16)"
      motionCurve="expo-snap"
      perceptualZoom
      perspective={1180}
      fStop={rackFStop}
      keyframes={keyframes}
    >
      <div
        style={{
          padding: "46px 320px",
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(148, 163, 184, 0.14)",
            paddingBottom: 16,
          }}
        >
          <div>
            <div style={{ fontSize: 19, fontWeight: 800, color: "#f8fafc" }}>
              Plan & Role Guardrails
            </div>
            <div style={{ fontSize: 12.5, color: "#94a3b8", marginTop: 2 }}>
              --camera_movement=frog-to-front | --motion_curve=expo-snap
            </div>
          </div>
          <span
            style={{
              padding: "6px 12px",
              borderRadius: 10,
              backgroundColor: "rgba(59, 130, 246, 0.16)",
              border: "1px solid rgba(96, 165, 250, 0.34)",
              fontFamily: FONT_MONO,
              fontSize: 12,
              fontWeight: 700,
              color: "#93c5fd",
            }}
          >
            f/{rackFStop.toFixed(1)}
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "350px 1fr", gap: 22, alignItems: "start" }}>
          <FocusRegion
            focus={dropdownFocus}
            fStop={rackFStop}
            popScale={1.03}
            accentColor={frame < 68 ? "rgba(59, 130, 246, 0.85)" : undefined}
            glowColor="rgba(59, 130, 246, 0.34)"
            borderRadius={18}
          >
            <div
              style={{
                padding: 20,
                borderRadius: 18,
                backgroundColor: "#111827",
                border: "1px solid rgba(148, 163, 184, 0.18)",
              }}
            >
              <ScrollPopupSelect
                label="Subscription Tier (--scroll_pop_up)"
                width="100%"
                openFrame={12}
                lockFrame={50}
                closeFrame={66}
                selectedIndex={2}
                motionCurve="ease-bicubic"
                options={[
                  { value: "basic", label: "Starter Store", hint: "Rp 149k" },
                  { value: "pro", label: "Pro Omnichannel", hint: "Rp 349k" },
                  { value: "business", label: "Business ERP", hint: "Rp 699k" },
                  { value: "enterprise", label: "Enterprise Shield", hint: "Custom" },
                ]}
              />
            </div>
          </FocusRegion>

          <FocusRegion
            focus={metricFocus}
            fStop={rackFStop}
            popScale={1.07}
            accentColor={frame >= 54 ? "rgba(16, 185, 129, 0.90)" : undefined}
            glowColor="rgba(16, 185, 129, 0.36)"
            sweepFrame={58}
            borderRadius={18}
          >
            <div
              style={{
                padding: 24,
                borderRadius: 18,
                background: "linear-gradient(155deg, #102826 0%, #0f172a 100%)",
                border: "1px solid rgba(52, 211, 153, 0.42)",
                display: "flex",
                flexDirection: "column",
                gap: 10,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <RimSweep startFrame={58} durationFrames={30} accent="rgba(52, 211, 153, 0.24)" />
              <div style={{ fontSize: 12.5, fontWeight: 700, color: "#34d399" }}>
                UNLOCKED WORKFLOW CAPABILITY
              </div>
              <div style={{ fontSize: 28, fontWeight: 800, color: "#ffffff" }}>
                {frame >= 50 ? "Business ERP" : "Pending Tier..."}
              </div>
              <div style={{ fontSize: 13.5, color: "#cbd5e1", lineHeight: 1.45 }}>
                Multi-warehouse anti-oversell lock + automated COGS broadcast active.
              </div>
            </div>
          </FocusRegion>
        </div>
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

  const rotateY = interpolate(sweepT, [0, 1], [-44, 4]) + Math.sin(frame * 0.06) * 1.4;
  const rotateX = interpolate(sweepT, [0, 1], [16, 3]);
  const scale = interpolate(sweepT, [0, 1], [0.85, 0.92]);
  const translateY = -125 + Math.cos(frame * 0.05) * 4;
  const scanVerified = frame >= 34;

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
            <span style={{ fontSize: 18, fontWeight: 700 }}>Warehouse Scanner</span>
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
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 700, color: "#f8fafc" }}>
              82EBS-M-BLK
            </div>
            <div style={{ fontSize: 14, color: "#94a3b8" }}>Stock Deducted: -1 Unit (Rak B-04)</div>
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
          <SceneProCameraAndScrollPopup />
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
