import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { buildCameraMovementPath, UnifiedPageCamera } from "../components/UnifiedPageCamera";
import { BorderBeamCard, PrivacyBlurMask } from "../components/MotionShowcasePrimitives";
import { VelolynxRealDashboard } from "../ui/VelolynxRealDashboard";
import { AGY, AntigravityIdeStage, AntigravityPrismMark, INTER_FONT } from "./AntigravityIdeStage";
import { FullBleedAppBackdrop } from "./RealCaseChrome";
import { clamp, DISPLAY, MONO, SANS, type ShowcaseAspect, T } from "./theme";

/**
 * A1 (0..210f): Masalah 1 & 2 - Video promo sering memakai mockup generik yg melenceng dari layout asli,
 * sementara rekam layar manual rawan membocorkan data sensitif & HPP.
 */
export const SceneA1PainMismatchAndPrivacy: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isPortrait = aspect === "portrait";

  const cardsIn = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 18, stiffness: 145 } });
  const rightIn = spring({ frame: Math.max(0, frame - 22), fps, config: { damping: 18, stiffness: 150 } });
  const chartProg = interpolate(frame, [28, 120], [0.25, 1], clamp);

  return (
    <AbsoluteFill>
      <FullBleedAppBackdrop
        aspect={aspect}
        durationFrames={210}
        movement="macro-oblique-drift"
        fStop={2.2}
        focusX={-20}
        focusY={16}
        dimAndBlur={0.62}
      />

      <AbsoluteFill
        style={{
          padding: isPortrait ? "420px 40px 56px" : "290px 64px 44px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          color: T.text,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: isPortrait ? 960 : 1460,
            display: "grid",
            gridTemplateColumns: isPortrait ? "1fr" : "0.92fr 1.08fr",
            gap: isPortrait ? 20 : 28,
            alignItems: "stretch",
          }}
        >
          {/* Left: Generic Mockup + Raw PII Exposure Warning */}
          <div
            style={{
              opacity: cardsIn,
              transform: `translate3d(0, ${(1 - cardsIn) * 26}px, 0)`,
              padding: isPortrait ? "20px 22px" : "22px 26px",
              borderRadius: 24,
              backgroundColor: "rgba(17, 22, 34, 0.96)",
              border: `1.5px solid ${T.danger}88`,
              boxShadow: T.shadowFloating,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 14,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
              <span
                style={{
                  fontFamily: MONO,
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#fda4af",
                  padding: "4px 10px",
                  borderRadius: 8,
                  backgroundColor: "rgba(244, 63, 94, 0.22)",
                }}
              >
                MOCKUP GENERIK &amp; DATA BOCOR
              </span>
              <span style={{ fontFamily: MONO, fontSize: 11.5, color: T.textMuted }}>REKAM MANUAL</span>
            </div>

            {/* Generic Unmatched Wireframe */}
            <div
              style={{
                padding: "16px 18px",
                borderRadius: 16,
                backgroundColor: T.surfaceInset,
                boxShadow: T.shadowInset,
                display: "flex",
                flexDirection: "column",
                gap: 10,
                fontFamily: MONO,
                fontSize: 13,
              }}
            >
              <div style={{ color: T.textMuted }}>Layout video meleset dari app asli</div>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, color: T.textMuted }}>
                <span>PIC Gudang</span>
                <span style={{ color: "#fda4af", fontWeight: 700, whiteSpace: "nowrap" }}>Budi R. · +62 812-8841</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, color: T.textMuted }}>
                <span>HPP Pabrik</span>
                <span style={{ color: "#fda4af", fontWeight: 700, whiteSpace: "nowrap" }}>Rp 82.000 (Terekspose)</span>
              </div>
            </div>

            <div style={{ fontFamily: DISPLAY, fontSize: isPortrait ? 20 : 21, fontWeight: 800, color: T.text }}>
              Audiens bingung karena promo beda dari aplikasi.
            </div>
          </div>

          {/* Right: Live 1:1 Miniature VelolynxRealDashboard */}
          <div
            style={{
              opacity: rightIn,
              transform: `translate3d(0, ${(1 - rightIn) * 26}px, 0)`,
              display: "flex",
            }}
          >
            <BorderBeamCard
              width="100%"
              padding="16px 18px"
              borderRadius={24}
              startFrame={18}
              beamColor={T.cyan}
              secondaryBeamColor={T.success}
              surfaceBg="rgba(17, 22, 34, 0.96)"
              baseBorderColor={T.border}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "center" }}>
                <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                  <span
                    style={{
                      fontFamily: MONO,
                      fontSize: 12,
                      fontWeight: 700,
                      color: T.success,
                      padding: "3px 10px",
                      borderRadius: 8,
                      backgroundColor: "rgba(16, 185, 129, 0.16)",
                    }}
                  >
                    1:1 PERSIS SOURCE CODE VELOLYNX
                  </span>
                  <span style={{ fontFamily: MONO, fontSize: 11.5, color: T.warning, fontWeight: 700 }}>
                    PRIVACY BLUR + BETA v0.9
                  </span>
                </div>

                {/* Scaled Authentic 1440x960 Velolynx Dashboard Frame (Exact 3:2 aspect container, zero right gap) */}
                <div
                  style={{
                    position: "relative",
                    width: isPortrait ? 840 : 690,
                    height: isPortrait ? 560 : 460,
                    borderRadius: 16,
                    overflow: "hidden",
                    border: `1px solid ${T.border}`,
                    backgroundColor: T.surfaceBase,
                  }}
                >
                  <div
                    style={{
                      width: 1440,
                      height: 960,
                      transform: isPortrait ? "scale(0.5833)" : "scale(0.4792)",
                      transformOrigin: "top left",
                      position: "relative",
                    }}
                  >
                    <VelolynxRealDashboard
                      privacyMode="censored"
                      animateNumbersFrom={12}
                      chartProgress={chartProg}
                    />
                  </div>
                </div>

                <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: MONO, fontSize: 12, color: T.textMuted }}>
                  <span>Sidebar + Floating Topbar + Metaball Ring + Dot-Matrix</span>
                  <PrivacyBlurMask blurPx={5} variant="inline" showBadge badgeText="AMAN">
                    <span style={{ color: T.text }}>Data Asli</span>
                  </PrivacyBlurMask>
                </div>
              </div>
            </BorderBeamCard>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * A2 (210..390f): Live 1:1 Velolynx Dashboard - grafik, metaball ring, dan KPI Rupiah statis otomatis hidup + BPM Adaptif.
 */
export const SceneA2FlowTempoAndStaticUi: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  const frame = useCurrentFrame();
  const isPortrait = aspect === "portrait";
  const chartProg = interpolate(frame, [10, 110], [0.12, 1], clamp);

  return (
    <AbsoluteFill>
      <FullBleedAppBackdrop
        aspect={aspect}
        durationFrames={180}
        screen="dashboard"
        movement="dolly-push"
        fStop={2.2}
        baseScaleOverride={isPortrait ? 1.48 : 1.06}
        peakScaleOverride={isPortrait ? 1.66 : 1.18}
        focusX={isPortrait ? -120 : -40}
        focusY={-30}
        animateNumbersFrom={8}
        chartProgress={chartProg}
        privacyMode="censored"
      />

      {/* Compact Adaptive BPM Overlay Pill in Bottom Corner (zero obstruction of live dashboard KPIs) */}
      <div
        style={{
          position: "absolute",
          bottom: isPortrait ? 52 : 30,
          right: isPortrait ? undefined : 38,
          left: isPortrait ? "50%" : undefined,
          transform: isPortrait ? "translateX(-50%)" : undefined,
          width: isPortrait ? "min(900px, 92%)" : 620,
          padding: "16px 20px",
          borderRadius: 18,
          backgroundColor: "rgba(17, 22, 34, 0.96)",
          border: `1.5px solid ${T.cyan}88`,
          boxShadow: T.shadowFloating,
          backdropFilter: "blur(12px)",
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: MONO, fontSize: 12, fontWeight: 700, color: T.cyan }}>
            NASKAH &amp; UI STATIS OTOMATIS HIDUP · ADAPTIF BPM
          </span>
          <span style={{ fontFamily: MONO, fontSize: 12, color: T.success, fontWeight: 700 }}>
            Auto dari Source Code
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
          {[
            { m: "--slow_mode", bpm: "96 BPM", c: T.cyan },
            { m: "--regular_mode", bpm: "120 BPM", c: T.primarySoft },
            { m: "--extream_mode", bpm: "142 BPM", c: T.danger },
          ].map((b) => (
            <div
              key={b.m}
              style={{
                padding: "9px 12px",
                borderRadius: 11,
                backgroundColor: T.surfaceInset,
                boxShadow: T.shadowInset,
                fontFamily: MONO,
                fontSize: 12,
                display: "flex",
                flexDirection: "column",
                gap: 3,
              }}
            >
              <span style={{ color: T.text }}>{b.m}</span>
              <span style={{ color: b.c, fontWeight: 700 }}>{b.bpm}</span>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * A3 (390..600f): Authentic Graphite Antigravity 2.0 Workspace (Platform Chrome Isolated!).
 */
export const SceneA3AntigravityWorkspacePrompt: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  const frame = useCurrentFrame();
  const isPortrait = aspect === "portrait";
  const showFlagPrompt = frame >= 112;
  const typedChars = showFlagPrompt
    ? Math.round(interpolate(frame, [116, 185], [0, 92], clamp))
    : Math.round(interpolate(frame, [10, 92], [0, 76], clamp));

  const keyframes = buildCameraMovementPath({
    movement: isPortrait ? "dolly-push" : "macro-oblique-drift",
    durationFrames: 210,
    baseScale: isPortrait ? 0.96 : 1.06,
    peakScale: isPortrait ? 1.08 : 1.15,
    panDistanceX: isPortrait ? 24 : 24,
    focusX: isPortrait ? -10 : -10,
    focusY: -6,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: AGY.canvasBg }}>
      <UnifiedPageCamera
        keyframes={keyframes}
        canvasWidth={1440}
        canvasHeight={960}
        surfaceBase={AGY.canvasBg}
        borderColor={AGY.border}
        fontFamily={INTER_FONT}
        motionCurve="smooth-cinematic"
        perceptualZoom
        fStop={2.2}
        fullBleedMacro
        tiltShiftDof={{ enabled: true, focalCenterY: 50, focalBandPct: 48 }}
      >
        <AntigravityIdeStage
          scenario={showFlagPrompt ? "flag-prompt" : "beginner-prompt"}
          typedChars={typedChars}
          dataMode="censored"
        />
      </UnifiedPageCamera>
    </AbsoluteFill>
  );
};

/**
 * A4 (600..780f): Preflight UI/UX Audit inside Authentic Graphite Antigravity 2.0.
 */
export const SceneA4PreflightUiUxAudit: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  const frame = useCurrentFrame();
  const isPortrait = aspect === "portrait";
  const fixApplied = frame >= 88;

  const keyframes = buildCameraMovementPath({
    movement: "dolly-push",
    durationFrames: 180,
    anglePreset: isPortrait ? "eye-level" : "three-quarter",
    baseScale: isPortrait ? 1.22 : 1.12,
    peakScale: isPortrait ? 1.38 : 1.24,
    panDistanceX: 24,
    focusX: isPortrait ? -445 : -110,
    focusY: -8,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: AGY.canvasBg, fontFamily: INTER_FONT }}>
      <UnifiedPageCamera
        keyframes={keyframes}
        canvasWidth={1440}
        canvasHeight={960}
        surfaceBase={AGY.canvasBg}
        borderColor={AGY.border}
        fontFamily={INTER_FONT}
        motionCurve="smooth-cinematic"
        perceptualZoom
        fStop={1.8}
        fullBleedMacro
        tiltShiftDof={{ enabled: true, focalCenterY: 50, focalBandPct: 44 }}
      >
        <AntigravityIdeStage
          scenario="ui-bug-audit"
          fixApplied={fixApplied}
          dataMode="censored"
        />
      </UnifiedPageCamera>

      {/* Matching Antigravity Graphite Callout Card (zero Velolynx navy bleed) */}
      <div
        style={{
          position: "absolute",
          bottom: isPortrait ? 56 : 32,
          right: isPortrait ? undefined : 40,
          left: isPortrait ? "50%" : undefined,
          transform: isPortrait ? "translateX(-50%)" : undefined,
          width: isPortrait ? "min(860px, 90%)" : 680,
          padding: "16px 20px",
          borderRadius: 16,
          backgroundColor: "rgba(24, 25, 29, 0.96)",
          border: `1.5px solid ${fixApplied ? AGY.green : AGY.amber}`,
          boxShadow: AGY.shadowModal,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
          color: AGY.text,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <AntigravityPrismMark size={22} />
          <div>
            <div style={{ fontFamily: MONO, fontSize: 11.5, fontWeight: 700, color: fixApplied ? AGY.green : AGY.amber }}>
              {fixApplied ? "PREFLIGHT UI/UX AUDIT VERIFIED" : "2-LAYER PREFLIGHT AUDIT"}
            </div>
            <div style={{ fontSize: 17, fontWeight: 700, color: AGY.text, marginTop: 2 }}>
              {fixApplied
                ? "Bug Aksesibilitas & Backdrop Siap Dirapikan!"
                : "117 Temuan UI/UX Nyata dari 220 File Velolynx"}
            </div>
          </div>
        </div>
        <div style={{ fontFamily: MONO, fontSize: 12.5, fontWeight: 700, color: fixApplied ? AGY.green : AGY.red, flexShrink: 0 }}>
          {fixApplied ? "SIAP RENDER" : "topup-token-modal"}
        </div>
      </div>
    </AbsoluteFill>
  );
};
