import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AGY, AntigravityPrismMark, INTER_FONT } from "./AntigravityIdeStage";
import { S10LogoAndCtaOutro } from "./S10LogoAndCtaOutro";
import { clamp, MONO, type ShowcaseAspect } from "./theme";

/**
 * C1 (3573..3750f): Authentic Antigravity 2.0 Model Selector Tip - pilih Model Rata Kanan!
 * Styled 100% with Antigravity 2.0 neutral dark graphite UI (zero Velolynx navy/Neumorphism leakage).
 */
export const SceneC1ModelRataKananTip: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isPortrait = aspect === "portrait";

  const panelIn = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 17, stiffness: 155 } });
  const slideT = interpolate(frame, [24, 78], [0, 2], clamp);
  const activeSlot = Math.min(2, Math.round(slideT));

  const tiers = [
    { id: "fast", name: "Model Cepat", sub: "Draft kilat", align: "Kiri" },
    { id: "balanced", name: "Model Seimbang", sub: "Task harian", align: "Tengah" },
    { id: "top", name: "Model Rata Kanan", sub: "Audit UI + koreografi 1:1 paling tajam", align: "Rata Kanan" },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: AGY.canvasBg,
        color: AGY.text,
        fontFamily: INTER_FONT,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: isPortrait ? "96px 42px" : "48px 80px",
      }}
    >
      {/* Subtle Antigravity Window Frame Backdrop */}
      <div
        style={{
          width: "100%",
          maxWidth: isPortrait ? 940 : 1080,
          borderRadius: 20,
          backgroundColor: AGY.sidebarBg,
          border: `1px solid ${AGY.borderStrong}`,
          boxShadow: AGY.shadowModal,
          overflow: "hidden",
          opacity: panelIn,
          transform: `translate3d(0, ${(1 - panelIn) * 26}px, 0)`,
        }}
      >
        {/* Minimal Window Header */}
        <div
          style={{
            height: 46,
            padding: "0 20px",
            backgroundColor: AGY.windowBg,
            borderBottom: `1px solid ${AGY.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <AntigravityPrismMark size={18} />
            <span style={{ fontSize: 13.5, fontWeight: 600, color: AGY.text }}>
              Antigravity Composer · Model Selector
            </span>
          </div>
          <span
            style={{
              fontFamily: MONO,
              fontSize: 11.5,
              fontWeight: 600,
              color: AGY.amber,
              backgroundColor: AGY.amberSoftBg,
              border: "1px solid rgba(253, 214, 99, 0.35)",
              padding: "3px 10px",
              borderRadius: 6,
            }}
          >
            TIPS SINGKAT · ANTIGRAVITY 2.0
          </span>
        </div>

        {/* Body */}
        <div style={{ padding: isPortrait ? "26px 24px" : "28px 34px", display: "flex", flexDirection: "column", gap: 22 }}>
          <div>
            <div style={{ fontSize: isPortrait ? 34 : 40, fontWeight: 700, letterSpacing: "-0.025em", lineHeight: 1.15, color: AGY.text }}>
              Pakai Model Rata Kanan!
            </div>
            <div style={{ fontSize: isPortrait ? 17.5 : 19, color: AGY.textMuted, marginTop: 8, lineHeight: 1.45 }}>
              Hasil audit UI/UX source code, konsistensi layout 1:1, dan gerak kamera 50mm-nya jauh lebih presisi.
            </div>
          </div>

          {/* Authentic Flat Graphite Composer + 3-Tier Picker */}
          <div
            style={{
              padding: 12,
              borderRadius: 14,
              backgroundColor: AGY.codeBg,
              border: `1px solid ${AGY.border}`,
              display: "grid",
              gridTemplateColumns: isPortrait ? "1fr" : "1fr 1fr 1.24fr",
              gap: 12,
            }}
          >
            {tiers.map((tier, idx) => {
              const selected = idx === activeSlot;
              const isRight = idx === 2;
              return (
                <div
                  key={tier.id}
                  style={{
                    padding: "16px 18px",
                    borderRadius: 11,
                    backgroundColor: selected
                      ? isRight
                        ? AGY.amberSoftBg
                        : AGY.surfaceHover
                      : AGY.surface,
                    border: selected
                      ? `1.5px solid ${isRight ? AGY.amber : AGY.blue}`
                      : `1px solid ${AGY.border}`,
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span
                      style={{
                        fontFamily: MONO,
                        fontSize: 11,
                        fontWeight: 700,
                        color: isRight && selected ? AGY.amber : AGY.textDim,
                      }}
                    >
                      {tier.align}
                    </span>
                    {isRight && selected ? (
                      <span
                        style={{
                          fontFamily: MONO,
                          fontSize: 10.5,
                          fontWeight: 700,
                          color: AGY.green,
                          backgroundColor: AGY.greenSoftBg,
                          padding: "2px 7px",
                          borderRadius: 5,
                        }}
                      >
                        REKOMENDASI
                      </span>
                    ) : null}
                  </div>
                  <div style={{ fontSize: 17.5, fontWeight: 700, color: AGY.text }}>{tier.name}</div>
                  <div style={{ fontSize: 13.5, color: AGY.textMuted }}>{tier.sub}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const SceneC2LogoAndCtaOutro: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => (
  <S10LogoAndCtaOutro aspect={aspect} />
);
