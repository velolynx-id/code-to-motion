import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FocusRegion, UnifiedPageCamera, buildCameraMovementPath } from "../components/UnifiedPageCamera";
import { TouchEffectSurface } from "../components/TouchEffectSurface";
import { MONO, SANS, SCENE_FRAMES, SCENE_START, T, TOTAL_FRAMES, clamp, idNumber } from "../theme";
import wave from "../data/waveforms.json";

const TAP = 10;
const LANE_X = 230;
const LANE_W = 1140;

const secToX = (sec: number) => LANE_X + (sec / wave.totalSec) * LANE_W;

/** Buckets peaks so every bar keeps at least ~2px width plus a 1px gap inside short clips. */
const fitPeaks = (peaks: number[], widthPx: number) => {
  const bars = Math.max(6, Math.min(peaks.length, Math.floor(widthPx / 3)));
  return Array.from({ length: bars }, (_, i) => {
    const from = Math.floor((i * peaks.length) / bars);
    const to = Math.max(from + 1, Math.floor(((i + 1) * peaks.length) / bars));
    return Math.max(...peaks.slice(from, to));
  });
};

const Lane: React.FC<{ label: string; meta: string; top: number; height: number; children: React.ReactNode }> = ({ label, meta, top, height, children }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top, height }}>
    <div style={{ position: "absolute", left: 40, top: 0, width: 170, height, display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <div style={{ fontSize: 16, fontWeight: 700 }}>{label}</div>
      <div style={{ fontSize: 13, color: T.textMuted, fontWeight: 600, marginTop: 3 }}>{meta}</div>
    </div>
    <div style={{ position: "absolute", left: LANE_X, top: 0, width: LANE_W, height, borderRadius: 14, backgroundColor: T.surfaceInset, boxShadow: T.shadowInset, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: -LANE_X, top: 0, right: 0, bottom: 0 }}>{children}</div>
    </div>
  </div>
);

/** Audio studio timeline (real VO peaks, sidechain music curve, SFX cues) + --context to --caption switch + --duration budget. */
export const S6Audio: React.FC = () => {
  const frame = useCurrentFrame();
  const globalSec = (SCENE_START[5] + frame) / 30;
  const playX = secToX(globalSec);
  const captionOn = frame >= TAP + 4;
  const narrFocus = interpolate(frame, [TAP + 6, TAP + 24], [0.35, 1], clamp);
  const budgetFocus = interpolate(frame, [96, 118], [0.4, 1], clamp);

  const keyframes = buildCameraMovementPath({
    movement: "steadicam-float",
    durationFrames: 218,
    baseScale: 1.07,
    focusX: 0,
    focusY: -38,
  });

  const musicPath = wave.musicGain
    .map((g, i) => {
      const x = secToX(i * wave.musicStepSec);
      const y = 68 - (g / 0.32) * 54;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <AbsoluteFill>
      <UnifiedPageCamera keyframes={keyframes} canvasHeight={712} surfaceBase={T.surfaceBase} borderColor="rgba(148, 163, 184, 0.16)" fontFamily={SANS} motionCurve="hermite-c1" fStop={5.6}>
        {/* Header */}
        <div style={{ height: 96, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 40px", borderBottom: `1px solid ${T.border}` }}>
          <div>
            <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.02em" }}>Audio Studio</div>
            <div style={{ fontFamily: MONO, fontSize: 14, color: T.textMuted, marginTop: 4, fontWeight: 500 }}>promo_master.wav · 44,1 kHz stereo · 45,0 detik</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ fontSize: 15, fontWeight: 600, color: T.textMuted }}>Teks di layar</span>
            <div style={{ display: "flex", padding: 5, borderRadius: 16, backgroundColor: T.surfaceInset, boxShadow: T.shadowInset, width: 300 }}>
              {[
                { label: "Context", active: !captionOn, press: undefined as number | undefined },
                { label: "Caption", active: captionOn, press: TAP },
              ].map((o) => (
                <div key={o.label} style={{ flex: 1 }}>
                  <TouchEffectSurface effects={["tactile_touch", "water_ripple"]} pressFrame={o.press} borderRadius={12} surfaceBg={o.active ? T.surfaceRaised : "transparent"} accentColor={T.primary}>
                    <div style={{ height: 42, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 700, color: o.active ? T.text : T.textMuted }}>{o.label}</div>
                  </TouchEffectSurface>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div style={{ position: "relative", height: 430 }}>
          {/* Ruler */}
          <div style={{ position: "absolute", left: 0, right: 0, top: 22, height: 24 }}>
            {[0, 5, 10, 15, 20, 25, 30, 35, 40, 45].map((s) => (
              <div key={s} style={{ position: "absolute", left: secToX(s), top: 0, transform: "translateX(-50%)", fontFamily: MONO, fontSize: 12.5, color: T.textDim, fontWeight: 500 }}>
                {s}s
              </div>
            ))}
          </div>

          <FocusRegion focus={narrFocus} fStop={5.6} popScale={1.02} accentColor={T.primary} glowColor="rgba(59,130,246,0.28)" borderRadius={16} style={{ position: "absolute", left: 0, right: 0, top: 58, height: 118 }}>
            <Lane label="Narasi" meta="TTS natural · 1.000x" top={0} height={118}>
              {wave.clips.map((c) => {
                const x0 = secToX(c.startSec);
                const w = secToX(c.startSec + c.durationSec) - x0;
                const active = c.id === "06";
                return (
                  <div key={c.id} style={{ position: "absolute", left: x0, top: 10, width: w, height: 98, borderRadius: 10, backgroundColor: active ? "rgba(59, 130, 246, 0.22)" : "rgba(59, 130, 246, 0.10)", border: `1.5px solid ${active ? T.primarySoft : "rgba(96, 165, 250, 0.32)"}`, overflow: "hidden" }}>
                    <div style={{ position: "absolute", left: 6, top: 4, fontFamily: MONO, fontSize: 11.5, fontWeight: 700, color: active ? "#dbeafe" : T.textMuted }}>S{c.id}</div>
                    <div style={{ position: "absolute", left: 3, right: 3, top: 24, bottom: 6, display: "flex", alignItems: "center", gap: 1 }}>
                      {fitPeaks(c.peaks, w - 6).map((p, i) => (
                        <div key={i} style={{ flex: 1, height: `${Math.max(6, p * 100)}%`, borderRadius: 2, backgroundColor: active ? "#93c5fd" : "#3b82f6", opacity: active ? 1 : 0.7 }} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </Lane>
          </FocusRegion>

          <Lane label="Musik Ambient" meta="Sidechain ducking" top={196} height={76}>
            <svg width={LANE_X + LANE_W} height={76} style={{ position: "absolute", left: 0, top: 0 }}>
              <path d={`${musicPath} L${secToX(wave.totalSec)},76 L${secToX(0)},76 Z`} fill="rgba(167, 139, 250, 0.20)" />
              <path d={musicPath} fill="none" stroke={T.violet} strokeWidth={2.4} />
            </svg>
          </Lane>

          <Lane label="Efek Suara UI" meta="Klik, chime, whoosh" top={292} height={64}>
            {wave.sfx.map((s, i) => (
              <div key={i} style={{ position: "absolute", left: secToX(s.sec) - 1, top: s.type === "whoosh" ? 14 : s.type === "chime" ? 8 : 20, width: s.type === "whoosh" ? 10 : 3, height: s.type === "whoosh" ? 36 : s.type === "chime" ? 48 : 26, borderRadius: 3, backgroundColor: s.type === "chime" ? T.warning : s.type === "whoosh" ? "rgba(34, 211, 238, 0.55)" : T.cyan }} />
            ))}
          </Lane>

          {/* Playhead synced to the real composition time */}
          <div style={{ position: "absolute", left: playX - 1, top: 50, width: 2.5, height: 320, backgroundColor: "#f8fafc", boxShadow: "0 0 12px rgba(248, 250, 252, 0.7)" }}>
            <div style={{ position: "absolute", top: -8, left: -6, width: 14, height: 14, borderRadius: 4, backgroundColor: "#f8fafc" }} />
          </div>
        </div>

        {/* Duration budget */}
        <div style={{ padding: "0 40px" }}>
          <FocusRegion focus={budgetFocus} fStop={5.6} popScale={1.03} accentColor={T.success} glowColor="rgba(16,185,129,0.28)" borderRadius={20} style={{ backgroundColor: T.surfaceRaised, border: `1px solid ${T.border}`, borderRadius: 20, boxShadow: T.shadowRaised, padding: "20px 24px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ fontSize: 18, fontWeight: 800 }}>Budget Durasi</span>
                <span style={{ fontFamily: MONO, fontSize: 15, fontWeight: 700, color: "#6ee7b7", padding: "5px 12px", borderRadius: 10, backgroundColor: T.surfaceInset }}>--duration=45s</span>
              </div>
              <div style={{ display: "flex", gap: 26, fontSize: 15, fontWeight: 700, color: T.textMuted }}>
                <span><span style={{ color: T.text }}>7</span> adegan</span>
                <span><span style={{ color: T.text }}>{idNumber(TOTAL_FRAMES)}</span> frame</span>
                <span><span style={{ color: T.text }}>30</span> fps</span>
                <span><span style={{ color: T.text }}>18</span> frame transisi</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: 4, marginTop: 16, height: 34 }}>
              {SCENE_FRAMES.map((f, i) => (
                <div key={i} style={{ flex: f, borderRadius: 8, backgroundColor: i === 5 ? T.success : T.accentSurface, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontSize: 12.5, fontWeight: 700, color: i === 5 ? "#052e16" : T.textMuted }}>
                  S0{i + 1} · {f}f
                </div>
              ))}
            </div>
          </FocusRegion>
        </div>
      </UnifiedPageCamera>
    </AbsoluteFill>
  );
};
