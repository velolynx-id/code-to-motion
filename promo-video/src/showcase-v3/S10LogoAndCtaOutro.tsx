import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CodeToMotionLogo } from "../components/CodeToMotionLogo";
import { BorderBeamCard, MorphStateButton } from "../components/MotionShowcasePrimitives";
import { DISPLAY, MONO, SANS, type ShowcaseAspect, type ShowcaseLang, T } from "./theme";

const StarVectorIcon: React.FC<{ size?: number }> = ({ size = 26 }) => (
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

const CendolCupIcon: React.FC<{ size?: number }> = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-label="Traktir Segelas Cendol">
    <path d="M7 9H17L15.6 20.5H8.4L7 9Z" fill="#064e3b" stroke="#10b981" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M5.5 9H18.5" stroke="#34d399" strokeWidth="2" strokeLinecap="round" />
    <path d="M13 3L11.5 9" stroke="#f43f5e" strokeWidth="2" strokeLinecap="round" />
    <circle cx="10.5" cy="14" r="1.4" fill="#34d399" />
    <circle cx="13.8" cy="15.5" r="1.4" fill="#10b981" />
    <circle cx="11.8" cy="17.8" r="1.2" fill="#f59e0b" />
  </svg>
);

export const S10LogoAndCtaOutro: React.FC<{
  aspect: ShowcaseAspect;
  pressFrame?: number;
  lang?: ShowcaseLang;
}> = ({ aspect, pressFrame = 92, lang = "id" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isPortrait = aspect === "portrait";
  const isEn = lang === "en";

  const logoIn = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 16, stiffness: 145 } });
  const cardsIn = spring({ frame: Math.max(0, frame - 26), fps, config: { damping: 17, stiffness: 155 } });
  const btnIn = spring({ frame: Math.max(0, frame - 48), fps, config: { damping: 16, stiffness: 160 } });

  return (
    <AbsoluteFill
      style={{
        padding: isPortrait ? "96px 40px 110px" : "48px 72px 64px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: isPortrait ? 26 : 30,
        fontFamily: SANS,
        color: T.text,
      }}
    >
      {/* Hero Brand Mark & Restrained Wordmark (Zero eyebrow slop pills) */}
      <div
        style={{
          display: "flex",
          flexDirection: isPortrait ? "column" : "row",
          alignItems: "center",
          gap: isPortrait ? 18 : 28,
          opacity: logoIn,
          transform: `translate3d(0, ${(1 - logoIn) * 28}px, 0) scale(${(0.92 + 0.08 * logoIn).toFixed(4)})`,
        }}
      >
        <CodeToMotionLogo size={isPortrait ? 108 : 118} progress={logoIn} />

        <div style={{ textAlign: isPortrait ? "center" : "left" }}>
          <div
            style={{
              fontFamily: DISPLAY,
              fontSize: isPortrait ? 60 : 82,
              fontWeight: 800,
              letterSpacing: "-0.045em",
              lineHeight: 1.0,
              color: "#f8fafc",
            }}
          >
            code-to-motion
          </div>
          <div style={{ fontFamily: MONO, fontSize: isPortrait ? 14 : 15.5, color: T.textMuted, marginTop: 10, fontWeight: 500 }}>
            v1.0.0-beta · github.com/velolynx-id/code-to-motion
          </div>
          <div style={{ fontSize: isPortrait ? 16 : 18.5, color: T.textMuted, marginTop: 6, fontWeight: 500 }}>
            {isEn
              ? "Open for PRs, issues, and motion template contributions."
              : "Terbuka untuk PR, isu, dan kontribusi motion template."}
          </div>
        </div>
      </div>

      {/* Dual Balanced CTA Cards (GitHub Contribution + Traktir Segelas Cendol) */}
      <div
        style={{
          width: "100%",
          maxWidth: isPortrait ? 840 : 1140,
          display: "grid",
          gridTemplateColumns: isPortrait ? "1fr" : "1fr 1fr",
          gap: isPortrait ? 16 : 24,
          opacity: cardsIn,
          transform: `translate3d(0, ${(1 - cardsIn) * 22}px, 0)`,
        }}
      >
        <BorderBeamCard
          width="100%"
          padding={isPortrait ? "18px 20px" : "22px 26px"}
          borderRadius={20}
          startFrame={28}
          beamColor={T.warning}
          secondaryBeamColor={T.primary}
          surfaceBg={T.surfaceRaised}
          baseBorderColor={T.border}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, backgroundColor: T.surfaceInset, boxShadow: T.shadowInset, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <StarVectorIcon size={26} />
              </div>
              <div>
                <div style={{ fontFamily: DISPLAY, fontSize: isPortrait ? 19 : 20.5, fontWeight: 800, color: T.text }}>
                  {isEn ? "Star & Contribute" : "Kasih Bintang & Kontribusi"}
                </div>
                <div style={{ fontFamily: MONO, fontSize: 13.5, fontWeight: 600, color: T.cyan, marginTop: 4, whiteSpace: "nowrap" }}>
                  github.com/velolynx-id/code-to-motion
                </div>
              </div>
            </div>
            <div style={{ fontFamily: MONO, fontSize: 12, fontWeight: 600, color: T.textMuted, whiteSpace: "nowrap", flexShrink: 0 }}>
              Open Source
            </div>
          </div>
        </BorderBeamCard>

        <BorderBeamCard
          width="100%"
          padding={isPortrait ? "18px 20px" : "22px 26px"}
          borderRadius={20}
          startFrame={36}
          beamColor={T.success}
          secondaryBeamColor={T.cyan}
          surfaceBg={T.surfaceRaised}
          baseBorderColor={T.border}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, backgroundColor: T.surfaceInset, boxShadow: T.shadowInset, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <CendolCupIcon size={26} />
              </div>
              <div>
                <div style={{ fontFamily: DISPLAY, fontSize: isPortrait ? 19 : 20, fontWeight: 800, color: T.text }}>
                  {isEn ? "Treat a Cup of Cendol" : "Traktir Segelas Cendol"}
                </div>
                <div style={{ fontFamily: MONO, fontSize: 13.5, color: T.success, marginTop: 4, whiteSpace: "nowrap" }}>
                  {isEn ? "Support link in the GitHub README" : "Link donasi tersedia di repo GitHub"}
                </div>
              </div>
            </div>
            <div style={{ fontFamily: MONO, fontSize: 12, fontWeight: 600, color: T.textMuted, whiteSpace: "nowrap", flexShrink: 0 }}>
              {isEn ? "Optional" : "Sukarela"}
            </div>
          </div>
        </BorderBeamCard>
      </div>

      {/* Bottom Interactive Install Command + Tactile Morph CTA */}
      <div
        style={{
          display: "flex",
          flexDirection: isPortrait ? "column" : "row",
          alignItems: "center",
          gap: 16,
          opacity: btnIn,
          transform: `translate3d(0, ${(1 - btnIn) * 18}px, 0)`,
        }}
      >
        <div
          style={{
            padding: "13px 20px",
            borderRadius: 12,
            backgroundColor: T.surfaceInset,
            border: `1px solid ${T.border}`,
            boxShadow: T.shadowInset,
            fontFamily: MONO,
            fontSize: isPortrait ? 13 : 14.5,
            color: T.text,
          }}
        >
          Use code-to-motion --promo --regular_mode --landscape
        </div>
        <MorphStateButton
          idleLabel={isEn ? "Copy Prompt" : "Salin Prompt"}
          loadingLabel={isEn ? "Copying..." : "Menyalin..."}
          successLabel={isEn ? "Prompt Copied" : "Prompt Tersalin"}
          pressFrame={pressFrame}
          loadingFrames={26}
          glowRing
          borderRadius={12}
          baseShadow={T.shadowRaised}
          accentColor="#60a5fa"
          successColor="#34d399"
          surfaceBg={T.surfaceRaised}
          textColor={T.text}
          fontFamily={DISPLAY}
          width={235}
          height={48}
          style={{ border: "1px solid rgba(59, 130, 246, 0.38)" }}
        />
      </div>
    </AbsoluteFill>
  );
};
