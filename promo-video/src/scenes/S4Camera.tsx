import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  UnifiedPageCamera,
  buildCameraMovementPath,
  evaluateMotionCurve,
  interpolateFStop,
  type UnifiedCameraKeyframe,
} from "../components/UnifiedPageCamera";
import { VelolynxDesktop } from "../ui/VelolynxDesktop";
import { MONO, SANS, T, clamp, idNumber } from "../theme";

const DURATION = 210;
const CURVE = "expo-snap" as const;

/** Mirrors UnifiedPageCamera's per-segment sampling so the panel readouts match the real rig. */
function sampleRig(frame: number, kfs: UnifiedCameraKeyframe[], key: "scale" | "rotateX", perceptual: boolean): number {
  const xs = kfs.map((k) => k.frame);
  const ys = kfs.map((k) => (k[key] ?? (key === "scale" ? 1 : 0)) as number);
  if (frame <= xs[0]) return ys[0];
  if (frame >= xs[xs.length - 1]) return ys[ys.length - 1];
  let i = 0;
  while (i < xs.length - 2 && frame > xs[i + 1]) i++;
  const t = (frame - xs[i]) / (xs[i + 1] - xs[i]);
  const e = evaluateMotionCurve(t, CURVE);
  if (perceptual && ys[i] > 0 && ys[i + 1] > 0) return ys[i] * Math.pow(ys[i + 1] / ys[i], e);
  return ys[i] + (ys[i + 1] - ys[i]) * e;
}

const Row: React.FC<{ flag: string; value: string; readout?: string; children?: React.ReactNode; delay: number }> = ({ flag, value, readout, children, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 18, stiffness: 170 } });
  return (
    <div style={{ padding: "14px 16px", borderRadius: 16, backgroundColor: T.surfaceInset, boxShadow: T.shadowInset, opacity: s, transform: `translate3d(${(1 - s) * 30}px, 0, 0)` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <span style={{ fontFamily: MONO, fontSize: 15, fontWeight: 700, color: T.primarySoft }}>{flag}</span>
        {readout ? <span style={{ fontFamily: MONO, fontSize: 15, fontWeight: 700, color: T.text, fontVariantNumeric: "tabular-nums" }}>{readout}</span> : null}
      </div>
      <div style={{ fontSize: 15.5, fontWeight: 600, color: T.textMuted, marginTop: 5 }}>{value}</div>
      {children}
    </div>
  );
};

/** --camera_angle + --camera_movement + --camera_zoom + --motion_curve + --lens_focus rack. */
export const S4Camera: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Hold the worm's-eye frog-view through the incoming transition, then run the frog-to-front rig.
  const HOLD = 22;
  const rig = buildCameraMovementPath({
    movement: "frog-to-front",
    durationFrames: DURATION - HOLD,
    anglePreset: "eye-level",
    baseScale: 1.04,
    peakScale: 1.3,
    focusX: -135,
    focusY: -129,
  });
  const keyframes: UnifiedCameraKeyframe[] = [{ ...rig[0], frame: 0 }, ...rig.map((k) => ({ ...k, frame: k.frame + HOLD }))];
  const fStop = frame < 96 ? 1.4 : interpolateFStop(frame, [96, 168], [1.4, 8.0]);
  const scale = sampleRig(frame, keyframes, "scale", true);
  const pitch = sampleRig(frame, keyframes, "rotateX", false);
  const chartFocus = interpolate(frame, [20, 40], [0.2, 1], clamp);

  const panelIn = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 20, stiffness: 140 } });
  const endF = keyframes[keyframes.length - 1].frame;
  const u = Math.max(0, Math.min(1, (frame - HOLD) / (endF - HOLD)));

  const graphW = 400;
  const graphH = 74;
  const curvePath = Array.from({ length: 41 }, (_, k) => {
    const x = k / 40;
    return `${k === 0 ? "M" : "L"}${(x * graphW).toFixed(1)},${(graphH - evaluateMotionCurve(x, CURVE) * (graphH - 6) - 3).toFixed(1)}`;
  }).join(" ");
  const dotX = u * graphW;
  const dotY = graphH - evaluateMotionCurve(u, CURVE) * (graphH - 6) - 3;

  const opening = Math.max(0.12, 1 - (fStop - 1.4) / 7.4);

  return (
    <AbsoluteFill>
      <UnifiedPageCamera
        keyframes={keyframes}
        surfaceBase={T.surfaceBase}
        borderColor="rgba(148, 163, 184, 0.16)"
        fontFamily={SANS}
        motionCurve={CURVE}
        perceptualZoom
        fStop={fStop}
      >
        <VelolynxDesktop
          countFrom={0}
          chartGrow={interpolate(frame, [26, 90], [0, 1], clamp)}
          hl={{
            focus: { chart: chartFocus, kpi0: 0.12, kpi1: 0.12, kpi2: 0.12, kpi3: 0.12, orders: 0.12, sync: 0.12, production: 0.12, attendance: 0.12 },
            fStop,
            sweepFrame: 64,
            accent: T.primary,
          }}
        />
      </UnifiedPageCamera>

      <div
        style={{
          position: "absolute",
          right: 52,
          top: 64,
          width: 470,
          padding: 20,
          boxSizing: "border-box",
          borderRadius: 26,
          backgroundColor: "rgba(17, 22, 34, 0.95)",
          border: `1px solid ${T.borderSoft}`,
          boxShadow: T.shadowFloating,
          fontFamily: SANS,
          color: T.text,
          opacity: panelIn,
          transform: `translate3d(${(1 - panelIn) * 80}px, 0, 0)`,
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-0.02em", padding: "2px 4px 4px" }}>Panel Sutradara</div>
        <Row flag="--camera_angle" value="frog-view ke eye-level" readout={`${idNumber(pitch, 1)}°`} delay={8} />
        <Row flag="--camera_movement" value="frog-to-front" delay={12} />
        <Row flag="--camera_zoom" value="medium-punch" readout={`${idNumber(scale, 2)}x`} delay={16} />
        <Row flag="--motion_curve" value="expo-snap" delay={20}>
          <svg width={graphW} height={graphH} style={{ marginTop: 10, overflow: "visible" }}>
            <line x1={0} y1={graphH - 3} x2={graphW} y2={graphH - 3} stroke="#1e293b" strokeWidth={1.5} />
            <path d={curvePath} fill="none" stroke={T.primary} strokeWidth={3} strokeLinecap="round" />
            <circle cx={dotX} cy={dotY} r={7} fill="#bfdbfe" stroke={T.primary} strokeWidth={3} />
          </svg>
        </Row>
        <Row flag="--lens_focus" value="rack(f1.4 ke f8)" readout={`f/${idNumber(fStop, 1)}`} delay={24}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 10 }}>
            <svg width={46} height={46} viewBox="0 0 46 46">
              <circle cx={23} cy={23} r={21} fill="#0b1220" stroke="#334155" strokeWidth={2} />
              <circle cx={23} cy={23} r={19 * opening} fill="#60a5fa" opacity={0.85} />
            </svg>
            <span style={{ fontSize: 14, color: T.textMuted, fontWeight: 600 }}>
              {fStop < 3 ? "Bokeh dangkal, latar kabur" : "Depth of field dalam, semua tajam"}
            </span>
          </div>
        </Row>
      </div>
    </AbsoluteFill>
  );
};
