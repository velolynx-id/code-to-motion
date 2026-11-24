import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  FocusRegion,
  UnifiedPageCamera,
  buildCameraMovementPath,
  evaluateMotionCurve,
  interpolateFStop,
} from "../components/UnifiedPageCamera";
import { ScrollPopupSelect } from "../components/ScrollPopupSelect";
import { TouchEffectSurface } from "../components/TouchEffectSurface";
import { MONO, SANS, T, clamp } from "../theme";

const OPEN = 34;
const LOCK = 124;
const CLOSE = 134;
const TARGET = 2;

const MODES = [
  { value: "promo", label: "Promo & Launch", hint: "--promo", flag: "--promo", accent: T.primary, flow: ["Hook Masalah", "Fitur Live", "CTA"], meta: "15 sampai 45 detik · TikTok, Reels, Product Hunt" },
  { value: "explainer", label: "Feature Explainer", hint: "--explainer", flag: "--explainer", accent: T.cyan, flow: ["Masalah", "Cara Kerja", "KPI Nyata"], meta: "20 sampai 45 detik · Docs, sales deck" },
  { value: "tutorial", label: "Tutorial Langkah demi Langkah", hint: "--tutorial", flag: "--tutorial", accent: T.success, flow: ["Pilih Paket", "Daftar & OTP", "Setup", "Selesai"], meta: "30 sampai 90 detik · Onboarding, Help Center" },
];

const Chevron: React.FC<{ color: string }> = ({ color }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 6l6 6-6 6" />
  </svg>
);

/** --scroll_pop_up + --highlight-inplace + rack(f4.0 -> f1.8): picking the story purpose mode. */
export const S2Purpose: React.FC = () => {
  const frame = useCurrentFrame();

  const rawScroll = interpolate(frame, [OPEN + 12, LOCK], [0, TARGET], clamp);
  const scrollNorm = evaluateMotionCurve(rawScroll / TARGET, "linear") * TARGET;
  const hoverIdx = Math.round(scrollNorm);
  const locked = frame >= LOCK;
  const preOpen = interpolate(frame, [OPEN, OPEN + 12], [0, 1], clamp);
  const fStop = interpolateFStop(frame, [28, 120], [4.0, 1.8]);
  const selectFocus = interpolate(frame, [0, 18, LOCK + 8, LOCK + 30], [0.62, 1, 1, 0.4], clamp);

  const keyframes = buildCameraMovementPath({
    movement: "dolly-push",
    durationFrames: 218,
    baseScale: 1.0,
    peakScale: 1.1,
    focusX: -28,
    focusY: 22,
  });

  const purposeFlag = MODES[Math.min(MODES.length - 1, Math.max(0, hoverIdx))].flag;

  return (
    <AbsoluteFill>
      <UnifiedPageCamera
        keyframes={keyframes}
        surfaceBase={T.surfaceBase}
        borderColor="rgba(148, 163, 184, 0.16)"
        fontFamily={SANS}
        motionCurve="ease-bicubic"
        fStop={fStop}
      >
        {/* Top bar with the live command preview */}
        <div style={{ height: 92, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 48px", borderBottom: `1px solid ${T.border}` }}>
          <div>
            <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.02em" }}>Studio Video</div>
            <div style={{ fontSize: 13.5, color: T.textMuted, marginTop: 3, fontWeight: 500 }}>Sumber: inventory_control_web/src</div>
          </div>
          <div style={{ padding: "12px 18px", borderRadius: 14, backgroundColor: T.surfaceInset, boxShadow: T.shadowInset, fontFamily: MONO, fontSize: 16, fontWeight: 700, whiteSpace: "nowrap" }}>
            <span style={{ color: T.textMuted }}>code-to-motion </span>
            <span style={{ color: MODES[Math.max(0, hoverIdx)].accent }}>{purposeFlag}</span>
            <span style={{ color: T.textMuted }}> --context --landscape --highlight-inplace</span>
          </div>
        </div>

        <div style={{ display: "flex", gap: 52, padding: "48px 48px 0" }}>
          {/* Left: selector and the remaining switches */}
          <FocusRegion focus={selectFocus} fStop={fStop} popScale={1.06} accentColor={T.primary} glowColor="rgba(59,130,246,0.3)" borderRadius={22} style={{ width: 460, padding: 24, boxSizing: "border-box", backgroundColor: T.surfaceRaised, border: `1px solid ${T.border}`, borderRadius: 22, boxShadow: T.shadowRaised }}>
            <ScrollPopupSelect
              label="Mode Cerita"
              options={MODES.map((m) => ({ value: m.value, label: m.label, hint: m.hint }))}
              selectedIndex={TARGET}
              openFrame={OPEN}
              lockFrame={LOCK}
              closeFrame={CLOSE}
              width={412}
              accentColor={T.primary}
              surfaceRaised={T.surfaceInset}
              surfaceMenu="#131b2c"
              fontSans={SANS}
              fontMono={MONO}
              motionCurve="linear"
            />
            <div style={{ marginTop: 196, display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                ["Teks", "Context"],
                ["Format", "Landscape 16:9"],
                ["Sorotan", "Inplace"],
                ["Durasi", "45 detik"],
              ].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "13px 16px", borderRadius: 14, backgroundColor: T.surfaceInset, boxShadow: T.shadowInset, fontSize: 15 }}>
                  <span style={{ color: T.textMuted, fontWeight: 600 }}>{k}</span>
                  <span style={{ fontWeight: 700 }}>{v}</span>
                </div>
              ))}
            </div>
          </FocusRegion>

          {/* Right: purpose cards follow the hovered option */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
            {MODES.map((m, i) => {
              const hover = Math.max(0.12, 1 - Math.abs(scrollNorm - i) * 1.25);
              const focus = 0.3 * (1 - preOpen) + preOpen * hover;
              const isSel = i === TARGET;
              return (
                <FocusRegion key={m.value} focus={focus} fStop={fStop} popScale={1.05} accentColor={m.accent} glowColor={`${m.accent}55`} sweepFrame={isSel ? LOCK + 4 : undefined} borderRadius={22}>
                  <TouchEffectSurface effects={["highlighted_animated_prismatic_line"]} active={isSel && locked} borderRadius={22} surfaceBg={T.surfaceRaised}>
                    <div style={{ height: 200, padding: "24px 28px", boxSizing: "border-box", border: `1px solid ${T.border}`, borderRadius: 22 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.02em" }}>{m.label}</span>
                        <span style={{ fontFamily: MONO, fontSize: 15, fontWeight: 700, color: m.accent, padding: "6px 12px", borderRadius: 10, backgroundColor: T.surfaceInset }}>{m.flag}</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 24 }}>
                        {m.flow.map((step, si) => (
                          <React.Fragment key={step}>
                            <span style={{ fontSize: 16, fontWeight: 700, padding: "9px 14px", borderRadius: 12, backgroundColor: T.surfaceInset, boxShadow: T.shadowInset }}>{step}</span>
                            {si < m.flow.length - 1 ? <Chevron color={T.textDim} /> : null}
                          </React.Fragment>
                        ))}
                      </div>
                      <div style={{ marginTop: 22, fontSize: 15, color: T.textMuted, fontWeight: 600 }}>{m.meta}</div>
                    </div>
                  </TouchEffectSurface>
                </FocusRegion>
              );
            })}
          </div>
        </div>
      </UnifiedPageCamera>
    </AbsoluteFill>
  );
};
