import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CINEMATIC_EASE, FocusRegion, UnifiedPageCamera, buildCameraMovementPath } from "../components/UnifiedPageCamera";
import { TouchEffectSurface } from "../components/TouchEffectSurface";
import { IconCheck, IconChip, IconCloud } from "../ui/icons";
import { MONO, SANS, T, clamp, idNumber } from "../theme";

const PRESS = 22;
const OUTRO = 96;

const TERMINAL = [
  { t: "$ uv run scripts/render_director.py detect", c: T.text, at: 2 },
  { t: "GPU    NVIDIA GeForce GTX 1650 Ti", c: "#a7f3d0", at: 8 },
  { t: "RAM    15,4 GB · 16 thread", c: T.textMuted, at: 12 },
  { t: "Mode   local-gpu  --gl=angle", c: "#bfdbfe", at: 16 },
];

export const BrandMark: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 64 64">
    <defs>
      <linearGradient id="ctm-g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#60a5fa" />
        <stop offset="100%" stopColor="#22d3ee" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="60" height="60" rx="17" fill="#0c1322" stroke="url(#ctm-g)" strokeWidth="2.5" />
    <path d="M22 21 12 32l10 11" fill="none" stroke="#93c5fd" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M30 21.5v21l17-10.5z" fill="url(#ctm-g)" />
  </svg>
);

/** Render routing (local GPU vs GitHub Actions) and the brand CTA outro. */
export const S7Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = interpolate(frame, [PRESS + 4, OUTRO - 6], [0, 1], { ...clamp, easing: (t) => t * t * (3 - 2 * t) });
  const exit = interpolate(frame, [OUTRO - 8, OUTRO + 12], [0, 1], { ...clamp, easing: CINEMATIC_EASE });
  const gpuFocus = interpolate(frame, [10, 24, 48, 60], [0.5, 1, 1, 0.5], clamp);
  const cloudFocus = interpolate(frame, [46, 60], [0.5, 1], clamp);

  const keyframes = buildCameraMovementPath({ movement: "dolly-push", durationFrames: OUTRO + 10, baseScale: 1.08, peakScale: 1.16, focusX: 0, focusY: -70 });

  const brandIn = spring({ frame: Math.max(0, frame - OUTRO), fps, config: { damping: 17, stiffness: 150, mass: 0.85 } });
  const tagIn = spring({ frame: Math.max(0, frame - OUTRO - 10), fps, config: { damping: 18, stiffness: 150 } });
  const ctaIn = spring({ frame: Math.max(0, frame - OUTRO - 20), fps, config: { damping: 16, stiffness: 160 } });

  return (
    <AbsoluteFill>
      {exit < 0.99 ? (
        <AbsoluteFill style={{ opacity: 1 - exit, transform: `scale(${(1 + exit * 0.06).toFixed(4)})`, filter: exit > 0.02 ? `blur(${(exit * 8).toFixed(2)}px)` : undefined }}>
          <UnifiedPageCamera keyframes={keyframes} canvasWidth={1500} canvasHeight={420} surfaceBase={T.surfaceBase} borderColor="rgba(148, 163, 184, 0.16)" fontFamily={SANS} motionCurve="ease-bicubic" fStop={2.8}>
            <div style={{ display: "flex", gap: 28, padding: 36 }}>
              {/* render_director detect output */}
              <div style={{ width: 640, padding: "24px 26px", borderRadius: 22, backgroundColor: "#0b0f19", border: `1px solid ${T.border}`, fontFamily: MONO, boxShadow: T.shadowInset }}>
                {TERMINAL.map((l) => (
                  <div key={l.t} style={{ fontSize: 18, fontWeight: 700, color: l.c, whiteSpace: "pre", marginBottom: 14, opacity: interpolate(frame, [l.at, l.at + 6], [0, 1], clamp) }}>
                    {l.t}
                  </div>
                ))}
                <div style={{ marginTop: 22, fontFamily: SANS, fontSize: 15, fontWeight: 700, color: T.textMuted, display: "flex", justifyContent: "space-between" }}>
                  <span>Render promo_landscape.mp4</span>
                  <span style={{ fontFamily: MONO, color: T.text, fontVariantNumeric: "tabular-nums" }}>{idNumber(Math.round(progress * 1350))} / 1.350 frame</span>
                </div>
                <div style={{ marginTop: 10, height: 12, borderRadius: 9999, backgroundColor: "#1e293b" }}>
                  <div style={{ width: `${progress * 100}%`, height: "100%", borderRadius: 9999, background: "linear-gradient(90deg, #3b82f6, #22d3ee)" }} />
                </div>
                <div style={{ marginTop: 22, width: 200 }}>
                  <TouchEffectSurface effects={["tactile_touch", "water_ripple"]} pressFrame={PRESS} borderRadius={14} surfaceBg={T.primary} accentColor="#bfdbfe" glowColor="rgba(191, 219, 254, 0.45)">
                    <div style={{ height: 50, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontSize: 18, fontWeight: 800, color: "#ffffff" }}>Render</div>
                  </TouchEffectSurface>
                </div>
              </div>

              {/* Route cards */}
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
                {[
                  { title: "GPU Lokal", Icon: IconChip, flag: "--gl=angle", stat: "27,1 detik", bar: 27.1 / 205, note: "NVIDIA atau Apple Silicon terdeteksi", focus: gpuFocus, color: T.success },
                  { title: "GitHub Actions", Icon: IconCloud, flag: "--gl=swangle", stat: "205 detik", bar: 1, note: "Untuk laptop tanpa GPU, tanpa beban CPU", focus: cloudFocus, color: T.primarySoft },
                ].map((r) => (
                  <FocusRegion key={r.title} focus={r.focus} fStop={2.8} popScale={1.04} accentColor={r.color} glowColor={`${r.color}44`} borderRadius={22} style={{ padding: "22px 24px", borderRadius: 22, backgroundColor: T.surfaceRaised, border: `1px solid ${T.border}`, boxShadow: T.shadowRaised }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <r.Icon size={26} color={r.color} />
                        <span style={{ fontSize: 23, fontWeight: 800 }}>{r.title}</span>
                      </div>
                      <span style={{ fontFamily: MONO, fontSize: 15, fontWeight: 700, color: r.color }}>{r.flag}</span>
                    </div>
                    <div style={{ fontSize: 15, color: T.textMuted, fontWeight: 600, marginTop: 8 }}>{r.note}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 16 }}>
                      <div style={{ flex: 1, height: 10, borderRadius: 9999, backgroundColor: T.surfaceInset, boxShadow: T.shadowInset }}>
                        <div style={{ width: `${r.bar * 100}%`, height: "100%", borderRadius: 9999, backgroundColor: r.color }} />
                      </div>
                      <span style={{ fontFamily: MONO, fontSize: 16, fontWeight: 700, minWidth: 110, textAlign: "right" }}>{r.stat}</span>
                    </div>
                  </FocusRegion>
                ))}
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: T.textDim, fontWeight: 600 }}>
                  <IconCheck size={16} color={T.textDim} />
                  Benchmark sampel 5 detik, 1080 × 1920 dengan iPhone 3D
                </div>
              </div>
            </div>
          </UnifiedPageCamera>
        </AbsoluteFill>
      ) : null}

      {/* Brand outro */}
      {frame >= OUTRO - 2 ? (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", fontFamily: SANS, color: T.text }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: -40 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 28, opacity: brandIn, transform: `translate3d(0, ${(1 - brandIn) * 40}px, 0) scale(${(0.92 + 0.08 * brandIn).toFixed(4)})`, filter: brandIn < 0.98 ? `blur(${((1 - brandIn) * 8).toFixed(2)}px)` : undefined }}>
              <BrandMark size={118} />
              <span style={{ fontSize: 118, fontWeight: 800, letterSpacing: "-0.045em", background: "linear-gradient(180deg, #ffffff 20%, #bfdbfe 70%, #60a5fa 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                code-to-motion
              </span>
            </div>
            <div style={{ marginTop: 18, fontSize: 34, fontWeight: 600, color: "#cbd5e1", letterSpacing: "-0.01em", opacity: tagIn, transform: `translate3d(0, ${(1 - tagIn) * 22}px, 0)` }}>
              Video produk sinematik, langsung dari kode aplikasi Anda
            </div>
            <div style={{ marginTop: 46, display: "flex", gap: 18, alignItems: "center", opacity: ctaIn, transform: `translate3d(0, ${(1 - ctaIn) * 24}px, 0)` }}>
              <TouchEffectSurface effects={["back_glow", "highlighted_animated_prismatic_line"]} borderRadius={18} surfaceBg="#0c1322" glowColor="rgba(59, 130, 246, 0.45)">
                <div style={{ padding: "18px 28px", fontFamily: MONO, fontSize: 26, fontWeight: 700, color: T.text }}>github.com/velolynx-id/code-to-motion</div>
              </TouchEffectSurface>
            </div>
            <div style={{ marginTop: 22, fontFamily: MONO, fontSize: 19, fontWeight: 500, color: T.textMuted, opacity: ctaIn }}>
              React · Next.js · Tailwind CSS · Remotion
            </div>
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
