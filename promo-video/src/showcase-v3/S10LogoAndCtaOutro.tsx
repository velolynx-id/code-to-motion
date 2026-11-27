import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CodeToMotionLogo } from "../components/CodeToMotionLogo";
import { BorderBeamCard, MorphStateButton } from "../components/MotionShowcasePrimitives";
import { clamp, DISPLAY, idNumber, MONO, SANS, type ShowcaseAspect, T } from "./theme";

const StarVectorIcon: React.FC<{ size?: number }> = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-label="GitHub Star">
    <path
      d="M12 2.5L14.95 8.48L21.55 9.44L16.77 14.1L17.9 20.68L12 17.58L6.1 20.68L7.23 14.1L2.45 9.44L9.05 8.48L12 2.5Z"
      fill="#f59e0b"
      stroke="#fde68a"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
  </svg>
);

const CendolCupIcon: React.FC<{ size?: number }> = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-label="Traktir Cendol">
    <path d="M7 9H17L15.6 20.5H8.4L7 9Z" fill="#064e3b" stroke="#10b981" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M5.5 9H18.5" stroke="#34d399" strokeWidth="2" strokeLinecap="round" />
    <path d="M13 3L11.5 9" stroke="#f43f5e" strokeWidth="2" strokeLinecap="round" />
    <circle cx="10.5" cy="14" r="1.4" fill="#34d399" />
    <circle cx="13.8" cy="15.5" r="1.4" fill="#10b981" />
    <circle cx="11.8" cy="17.8" r="1.2" fill="#f59e0b" />
  </svg>
);

export const S10LogoAndCtaOutro: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isPortrait = aspect === "portrait";

  const logoIn = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 16, stiffness: 145 } });
  const cardsIn = spring({ frame: Math.max(0, frame - 36), fps, config: { damping: 17, stiffness: 155 } });
  const btnIn = spring({ frame: Math.max(0, frame - 70), fps, config: { damping: 16, stiffness: 160 } });
  const starCount = Math.round(interpolate(frame, [42, 140], [1, 128], clamp));

  return (
    <AbsoluteFill
      style={{
        padding: isPortrait ? "92px 38px 206px" : "44px 72px 118px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: isPortrait ? 24 : 28,
        fontFamily: SANS,
        color: T.text,
      }}
    >
      {/* Latest CodeToMotionLogo Hero + Public Beta Badge */}
      <div
        style={{
          display: "flex",
          flexDirection: isPortrait ? "column" : "row",
          alignItems: "center",
          gap: isPortrait ? 18 : 28,
          opacity: logoIn,
          transform: `translate3d(0, ${(1 - logoIn) * 32}px, 0) scale(${(0.9 + 0.1 * logoIn).toFixed(4)})`,
        }}
      >
        <CodeToMotionLogo size={isPortrait ? 114 : 124} progress={logoIn} />
        <div style={{ textAlign: isPortrait ? "center" : "left" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: isPortrait ? "center" : "flex-start", gap: 10, flexWrap: "wrap" }}>
            <span style={{ fontFamily: MONO, fontSize: 13.5, fontWeight: 700, color: T.cyan, letterSpacing: "0.08em" }}>
              MOTION FROM YOUR SOURCE CODE · ANTIGRAVITY SKILL
            </span>
            <span
              style={{
                fontFamily: MONO,
                fontSize: 12.5,
                fontWeight: 700,
                color: T.warning,
                padding: "4px 11px",
                borderRadius: 9999,
                backgroundColor: "rgba(245, 158, 11, 0.16)",
                border: "1px solid rgba(245, 158, 11, 0.45)",
              }}
            >
              PUBLIC BETA · v1.0
            </span>
          </div>
          <div
            style={{
              fontFamily: DISPLAY,
              fontSize: isPortrait ? 62 : 84,
              fontWeight: 800,
              letterSpacing: "-0.045em",
              lineHeight: 1.0,
              marginTop: 8,
              background: "linear-gradient(180deg, #ffffff 18%, #bfdbfe 70%, #60a5fa 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            code-to-motion
          </div>
          <div style={{ fontSize: isPortrait ? 18 : 21, color: T.textMuted, marginTop: 10, fontWeight: 500 }}>
            Versi Beta · Terbuka untuk PR, isu, &amp; kontribusi fitur dari developer
          </div>
        </div>
      </div>

      {/* Dual CTA Cards: GitHub Star + Traktir Cendol */}
      <div
        style={{
          width: "100%",
          maxWidth: isPortrait ? 860 : 1220,
          display: "grid",
          gridTemplateColumns: isPortrait ? "1fr" : "1fr 1fr",
          gap: isPortrait ? 16 : 24,
          opacity: cardsIn,
          transform: `translate3d(0, ${(1 - cardsIn) * 26}px, 0)`,
        }}
      >
        <BorderBeamCard
          width="100%"
          padding={isPortrait ? "18px 20px" : "22px 26px"}
          borderRadius={22}
          startFrame={36}
          beamColor={T.warning}
          secondaryBeamColor={T.primary}
          surfaceBg={T.surfaceRaised}
          baseBorderColor={T.border}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 52, height: 52, borderRadius: 16, backgroundColor: T.surfaceInset, boxShadow: T.shadowInset, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <StarVectorIcon size={30} />
              </div>
              <div>
                <div style={{ fontFamily: DISPLAY, fontSize: isPortrait ? 20 : 22, fontWeight: 800 }}>
                  Kasih Bintang &amp; Ikut Kontribusi
                </div>
                <div style={{ fontFamily: MONO, fontSize: 14.5, fontWeight: 700, color: T.cyan, marginTop: 4, whiteSpace: "nowrap" }}>
                  github.com/velolynx-id/code-to-motion
                </div>
              </div>
            </div>
            <div style={{ padding: "8px 14px", borderRadius: 12, backgroundColor: T.surfaceInset, fontFamily: MONO, fontSize: 15, fontWeight: 700, color: T.warning, whiteSpace: "nowrap", flexShrink: 0 }}>
              +{idNumber(starCount)} Star
            </div>
          </div>
        </BorderBeamCard>

        <BorderBeamCard
          width="100%"
          padding={isPortrait ? "18px 20px" : "22px 26px"}
          borderRadius={22}
          startFrame={46}
          beamColor={T.success}
          secondaryBeamColor={T.cyan}
          surfaceBg={T.surfaceRaised}
          baseBorderColor={T.border}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 52, height: 52, borderRadius: 16, backgroundColor: T.surfaceInset, boxShadow: T.shadowInset, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <CendolCupIcon size={30} />
              </div>
              <div>
                <div style={{ fontFamily: DISPLAY, fontSize: isPortrait ? 20 : 21, fontWeight: 800 }}>
                  Traktir Segelas Cendol
                </div>
                <div style={{ fontFamily: MONO, fontSize: isPortrait ? 14 : 14.5, color: T.success, marginTop: 4, whiteSpace: "nowrap" }}>
                  Link donasi tersedia di repo GitHub
                </div>
              </div>
            </div>
            <div style={{ padding: "8px 14px", borderRadius: 12, backgroundColor: "rgba(16,185,129,0.14)", fontFamily: MONO, fontSize: 13.5, fontWeight: 700, color: T.success, whiteSpace: "nowrap", flexShrink: 0 }}>
              Dukung Open Source
            </div>
          </div>
        </BorderBeamCard>
      </div>

      {/* Bottom Interactive Install Command + Morph CTA */}
      <div
        style={{
          display: "flex",
          flexDirection: isPortrait ? "column" : "row",
          alignItems: "center",
          gap: 18,
          opacity: btnIn,
          transform: `translate3d(0, ${(1 - btnIn) * 20}px, 0)`,
        }}
      >
        <div
          style={{
            padding: "12px 22px",
            borderRadius: 16,
            backgroundColor: T.surfaceInset,
            border: `1px solid ${T.border}`,
            boxShadow: T.shadowInset,
            fontFamily: MONO,
            fontSize: isPortrait ? 14 : 16,
            color: T.text,
          }}
        >
          Use code-to-motion --promo --regular_mode --landscape
        </div>
        <MorphStateButton
          idleLabel="Coba Beta di Antigravity"
          loadingLabel="Auditing..."
          successLabel="Siap Render!"
          pressFrame={115}
          loadingFrames={30}
          glowRing
          accentColor={T.primary}
          successColor={T.success}
          surfaceBg={T.surfaceRaised}
          textColor={T.text}
          fontFamily={DISPLAY}
          width={255}
          height={50}
        />
      </div>
    </AbsoluteFill>
  );
};
