import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { KineticVisibilityScrim, MaskedCinemaLine } from "../components/CinematicKineticText";
import { CursorSpotOverlay, type CursorWaypoint } from "../components/CursorSpotOverlay";
import { SynergyNodeGraph } from "../components/DataAndSynergyMotion";
import { BorderBeamCard, ChartCrosshairLens, KineticTextFX, PrivacyBlurMask } from "../components/MotionShowcasePrimitives";
import { ScrollPopupSelect } from "../components/ScrollPopupSelect";
import { SyncedCaptionOverlay } from "../components/SyncedCaptionOverlay";
import { TouchEffectSurface } from "../components/TouchEffectSurface";
import { UnifiedPageCamera } from "../components/UnifiedPageCamera";
import { AGY, AntigravityIdeStage, type IdeFocusScenario } from "./AntigravityIdeStage";
import { DirectorModeStrip, FloatingHeroFrame, StudioStageBackdrop } from "./RealCaseChrome";
import {
  clamp,
  DISPLAY,
  getSceneWindow,
  localCue,
  MONO,
  rupiah,
  SANS,
  type ShowcaseAspect,
  T,
  VOICEOVER_CLIPS,
} from "./theme";

/* -------------------------------------------------------------------------- */
/* S01: Pain Hook + Kinetic Scrim + Live Data Privacy Mask                    */
/* -------------------------------------------------------------------------- */
export const S01_HookAndPrivacy: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const win = getSceneWindow("S01_HookAndPrivacy");
  const isPortrait = aspect === "portrait";

  const manualCue = localCue(win, "manual", 125);
  const dataCue = localCue(win, "data", 150);
  const maskStrength = interpolate(frame, [dataCue - 6, dataCue + 14], [0, 1], clamp);
  const splitEnter = spring({ frame: Math.max(0, frame - 18), fps, config: { damping: 18, stiffness: 155 } });

  return (
    <AbsoluteFill>
      <StudioStageBackdrop variant="obsidian-grid" accent={T.danger} />
      <KineticVisibilityScrim
        isPortrait={isPortrait}
        zone={isPortrait ? "top-center" : "top-left"}
        showBottomCaptionScrim={false}
        zIndex={1}
        opacity={0.78}
      />

      <FloatingHeroFrame
        aspect={aspect}
        topOffsetPortrait={132}
        topOffsetLandscape={56}
        maxWidthPortrait={930}
        maxWidthLandscape={1340}
        zIndex={20}
      >
        <div style={{ textAlign: isPortrait ? "center" : "left", width: "100%", marginBottom: isPortrait ? 32 : 24 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 9999, backgroundColor: "rgba(244, 63, 94, 0.14)", border: "1px solid rgba(244, 63, 94, 0.42)", marginBottom: 14 }}>
            <span style={{ fontFamily: MONO, fontSize: 13, fontWeight: 700, color: T.danger }}>
              REAL SOURCE CODE · ZERO MOCKUP PALSU
            </span>
          </div>
          <div>
            <MaskedCinemaLine
              text="Promo Sering Beda Dari Aplikasi Asli."
              localFrame={frame}
              baseDelay={4}
              fps={fps}
              fontSans={DISPLAY}
              textColor="#ffffff"
              fontSize={isPortrait ? 52 : 58}
              letterSpacingEm={-0.04}
              justify={isPortrait ? "center" : "flex-start"}
            />
          </div>
          <div style={{ marginTop: 8 }}>
            <MaskedCinemaLine
              text="Rekam Layar Manual Bikin Data Bocor."
              localFrame={frame}
              baseDelay={Math.max(24, manualCue - 18)}
              fps={fps}
              fontSans={DISPLAY}
              textColor={T.cyan}
              fontSize={isPortrait ? 38 : 42}
              letterSpacingEm={-0.03}
              justify={isPortrait ? "center" : "flex-start"}
            />
          </div>
        </div>

        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: isPortrait ? "1fr" : "1fr 1fr",
            gap: isPortrait ? 20 : 28,
            opacity: splitEnter,
            transform: `translate3d(0, ${(1 - splitEnter) * 28}px, 0)`,
          }}
        >
          {/* Left: Manual Screen Record Risk */}
          <div
            style={{
              padding: isPortrait ? 24 : 26,
              borderRadius: 22,
              backgroundColor: T.surfaceRaised,
              border: `1.5px solid ${T.danger}66`,
              boxShadow: T.shadowRaised,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <span style={{ fontFamily: MONO, fontSize: 13, fontWeight: 700, color: T.danger }}>
                REKAM LAYAR MANUAL · RAW PII
              </span>
              <span style={{ fontFamily: MONO, fontSize: 12, padding: "4px 10px", borderRadius: 8, backgroundColor: "rgba(244,63,94,0.16)", color: T.danger }}>
                DATA RENTAN BOCOR
              </span>
            </div>
            <div style={{ padding: 18, borderRadius: 16, backgroundColor: T.surfaceInset, boxShadow: T.shadowInset, display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16 }}>
                <span style={{ color: T.textMuted }}>Pelanggan</span>
                <span style={{ fontFamily: MONO, fontWeight: 700, color: "#fca5a5" }}>Nadia Putri (0812-8891-4420)</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16 }}>
                <span style={{ color: T.textMuted }}>Margin Toko</span>
                <span style={{ fontFamily: MONO, fontWeight: 700, color: "#fca5a5" }}>{rupiah(148500000)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16 }}>
                <span style={{ color: T.textMuted }}>Alamat Gudang</span>
                <span style={{ fontFamily: MONO, fontWeight: 700, color: "#fca5a5" }}>Jl. Kebon Jeruk No. 88</span>
              </div>
            </div>
          </div>

          {/* Right: --data=censored Protected Live Mask */}
          <BorderBeamCard
            width="100%"
            padding={isPortrait ? 24 : 26}
            borderRadius={22}
            startFrame={dataCue - 14}
            beamColor={T.success}
            secondaryBeamColor={T.cyan}
            surfaceBg={T.surfaceRaised}
            baseBorderColor={`${T.success}66`}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <span style={{ fontFamily: MONO, fontSize: 13, fontWeight: 700, color: T.success }}>
                CODE-TO-MOTION · --data=censored
              </span>
              <span style={{ fontFamily: MONO, fontSize: 12, padding: "4px 10px", borderRadius: 8, backgroundColor: "rgba(16,185,129,0.16)", color: T.success }}>
                {maskStrength > 0.5 ? "OTOMATIS TERSENSOR" : "SIAP PROTEKSI"}
              </span>
            </div>
            <div style={{ padding: 18, borderRadius: 16, backgroundColor: T.surfaceInset, boxShadow: T.shadowInset, display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 16 }}>
                <span style={{ color: T.textMuted }}>Pelanggan</span>
                <PrivacyBlurMask
                  blurPx={maskStrength > 0.25 ? 11 * maskStrength : 0}
                  showBadge={false}
                  style={{ borderRadius: 8, padding: "2px 8px" }}
                >
                  <span style={{ fontFamily: MONO, fontWeight: 700, color: T.text }}>Nadia Putri (0812-8891-4420)</span>
                </PrivacyBlurMask>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 16 }}>
                <span style={{ color: T.textMuted }}>Margin Toko</span>
                <PrivacyBlurMask
                  blurPx={maskStrength > 0.25 ? 11 * maskStrength : 0}
                  showBadge={false}
                  style={{ borderRadius: 8, padding: "2px 8px" }}
                >
                  <span style={{ fontFamily: MONO, fontWeight: 700, color: T.success }}>{rupiah(148500000)}</span>
                </PrivacyBlurMask>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 16 }}>
                <span style={{ color: T.textMuted }}>Alamat Gudang</span>
                <PrivacyBlurMask
                  blurPx={maskStrength > 0.25 ? 11 * maskStrength : 0}
                  showBadge={false}
                  style={{ borderRadius: 8, padding: "2px 8px" }}
                >
                  <span style={{ fontFamily: MONO, fontWeight: 700, color: T.cyan }}>Jl. Kebon Jeruk No. 88</span>
                </PrivacyBlurMask>
              </div>
            </div>
          </BorderBeamCard>
        </div>
      </FloatingHeroFrame>

      <DirectorModeStrip
        sceneId="01"
        title="Hook & Otomatisasi Privasi Data"
        modes={[
          { flag: "--context", activeFrom: 4 },
          { flag: "--kinetic_scrim", activeFrom: manualCue - 12 },
          { flag: "--data", activeFrom: dataCue },
        ]}
        accent={T.danger}
        durationFrames={win.durationInFrames}
        aspect={aspect}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* S02: Native Antigravity 2.0 Workbench + UI Audit + Session Brain + Reuse   */
/* -------------------------------------------------------------------------- */
export const S02_AntigravityWorkbench: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  const frame = useCurrentFrame();
  const win = getSceneWindow("S02_AntigravityWorkbench");
  const isPortrait = aspect === "portrait";

  const bugCue = localCue(win, "bug", 48);
  const sessionCue = localCue(win, "Session", 120);
  const ulangCue = localCue(win, "ulang", 190);

  let scenario: IdeFocusScenario = "beginner-prompt";
  if (frame >= ulangCue - 10) {
    scenario = "reuse-skills";
  } else if (frame >= sessionCue - 10) {
    scenario = "session-brain";
  } else if (frame >= bugCue - 14) {
    scenario = "ui-bug-audit";
  }
  const fixApplied = frame >= bugCue + 30;
  const typedChars = Math.round(interpolate(frame, [4, Math.max(24, bugCue - 16)], [10, 96], clamp));

  return (
    <AbsoluteFill>
      <StudioStageBackdrop variant="antigravity-graphite" accent={AGY.blue} />

      <UnifiedPageCamera
        keyframes={[
          {
            frame: 0,
            scale: isPortrait ? 1.06 : 1.02,
            x: 0,
            y: isPortrait ? -42 : -22,
            rotateX: 4,
            rotateY: -5,
          },
          {
            frame: Math.round(win.durationInFrames * 0.5),
            scale: isPortrait ? 1.15 : 1.08,
            x: isPortrait ? -28 : -16,
            y: isPortrait ? -28 : -18,
            rotateX: 1,
            rotateY: 3,
          },
          {
            frame: win.durationInFrames,
            scale: isPortrait ? 1.12 : 1.05,
            x: 0,
            y: isPortrait ? -34 : -22,
            rotateX: 2,
            rotateY: -2,
          },
        ]}
        canvasWidth={1440}
        canvasHeight={960}
        surfaceBase={AGY.windowBg}
        borderColor="rgba(255,255,255,0.12)"
        fontFamily={SANS}
        fStop={6.4}
        perceptualZoom
      >
        <AntigravityIdeStage
          scenario={scenario}
          typedChars={typedChars}
          dataMode="censored"
          fixApplied={fixApplied}
        />
      </UnifiedPageCamera>

      <DirectorModeStrip
        sceneId="02"
        title="Antigravity 2.0 · Preflight Audit, Session Brain & Reuse"
        modes={[
          { flag: "--preflight_ui_audit", activeFrom: bugCue - 14 },
          { flag: "--session_brain", activeFrom: sessionCue - 10 },
          { flag: "--reuse_skills", activeFrom: ulangCue - 10 },
          { flag: "--reuse_remotion", activeFrom: ulangCue },
          { flag: "--duration", activeFrom: 4 },
        ]}
        accent={AGY.blue}
        durationFrames={win.durationInFrames}
        aspect={aspect}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* S03: --promo / --promotion (142 BPM Extreme) + Kinetic FX + Outline Beam   */
/* -------------------------------------------------------------------------- */
export const S03_ModePromotionExtreme: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const win = getSceneWindow("S03_ModePromotionExtreme");
  const isPortrait = aspect === "portrait";

  const promoCue = localCue(win, "promotion", 34);
  const bpmCue = localCue(win, "BPM", 92);
  const kinetikCue = localCue(win, "kinetik", 150);
  const tepiCue = localCue(win, "tepi", 215);

  // Beat pulse strictly synced to 142 BPM (~12.68 frames/beat)
  const beatPhase = (frame % 13) / 13;
  const beatPulse = Math.exp(-beatPhase * 4.5);
  const enter = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 210 } });

  return (
    <AbsoluteFill>
      <StudioStageBackdrop variant="editorial-spotlight" accent={T.danger} />

      <FloatingHeroFrame
        aspect={aspect}
        topOffsetPortrait={165}
        topOffsetLandscape={76}
        maxWidthPortrait={920}
        maxWidthLandscape={1320}
        zIndex={20}
      >
        {/* Top Mode & Tempo Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            flexWrap: "wrap",
            justifyContent: "center",
            marginBottom: 22,
            transform: `scale(${(1 + 0.028 * beatPulse).toFixed(4)})`,
          }}
        >
          <span style={{ fontFamily: MONO, fontSize: 15, fontWeight: 700, padding: "8px 16px", borderRadius: 9999, backgroundColor: "rgba(244,63,94,0.18)", border: `1.5px solid ${T.danger}`, color: "#fecdd3" }}>
            --promo &amp; --promotion
          </span>
          <span style={{ fontFamily: MONO, fontSize: 15, fontWeight: 700, padding: "8px 16px", borderRadius: 9999, backgroundColor: frame >= bpmCue ? T.danger : T.surfaceRaised, color: "#ffffff", border: `1px solid ${T.danger}` }}>
            142 BPM · --extream_mode
          </span>
        </div>

        {/* High-energy Kinetic Headline */}
        <div style={{ textAlign: "center", marginBottom: isPortrait ? 34 : 30 }}>
          <KineticTextFX
            variant="scramble"
            text="AKSELERASI KONVERSI +42%"
            startFrame={Math.max(4, promoCue - 12)}
            durationFrames={26}
            fontSize={isPortrait ? 46 : 64}
            fontFamily={DISPLAY}
            accentColor={T.danger}
            textColor="#ffffff"
          />
          <div style={{ marginTop: 12 }}>
            <KineticTextFX
              variant="roll3d"
              text="CUT 10 FRAME · ZERO FULL-BEAM NOISE"
              startFrame={Math.max(24, kinetikCue - 20)}
              durationFrames={26}
              fontSize={isPortrait ? 24 : 28}
              fontFamily={MONO}
              accentColor={T.cyan}
              textColor={T.textMuted}
            />
          </div>
        </div>

        {/* Two Clean Stroke-Only Outline Beam Buttons + RimSweep Card */}
        <div
          style={{
            width: "100%",
            maxWidth: isPortrait ? 860 : 1080,
            padding: isPortrait ? 28 : 34,
            borderRadius: 26,
            backgroundColor: T.surfaceRaised,
            border: `1px solid ${T.border}`,
            boxShadow: T.shadowFloating,
            opacity: enter,
            transform: `translate3d(0, ${(1 - enter) * 24}px, 0)`,
            display: "flex",
            flexDirection: "column",
            gap: 24,
            alignItems: "center",
          }}
        >
          <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <div>
              <div style={{ fontFamily: MONO, fontSize: 13, fontWeight: 700, color: T.cyan }}>
                VELOLYNX CAMPAIGN EXPORT · --outline_beam
              </div>
              <div style={{ fontSize: isPortrait ? 20 : 22, fontWeight: 700, marginTop: 4 }}>
                Tombol Inti Tetap Opaque · Cahaya Fokus Hanya di Tepi Outline
              </div>
            </div>
            <BorderBeamCard width="auto" padding="10px 18px" borderRadius={14} borderWidth={2.2} startFrame={bpmCue} beamColor={T.danger} secondaryBeamColor={T.warning} surfaceBg={T.surfaceInset} baseBorderColor={T.border}>
              <div style={{ fontFamily: MONO, fontSize: 15, fontWeight: 700, color: T.warning }}>
                142 BPM LOCK
              </div>
            </BorderBeamCard>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: isPortrait ? "column" : "row",
              gap: 22,
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
            }}
          >
            <TouchEffectSurface
              effects={["highlighted_animated_prismatic_line", "tactile_touch", "pudding_touch"]}
              pressFrame={tepiCue - 20}
              borderRadius={16}
              borderWidth={2.5}
              surfaceBg="#182235"
              accentColor={T.cyan}
            >
              <div style={{ padding: "16px 34px", fontFamily: DISPLAY, fontSize: 20, fontWeight: 800, color: "#ffffff", letterSpacing: "-0.01em" }}>
                Generate Iklan 142 BPM
              </div>
            </TouchEffectSurface>

            <TouchEffectSurface
              effects={["highlighted_animated_prismatic_line", "water_ripple"]}
              pressFrame={tepiCue + 8}
              borderRadius={16}
              borderWidth={2.5}
              surfaceBg="#1e1b2e"
              accentColor={T.danger}
            >
              <div style={{ padding: "16px 34px", fontFamily: DISPLAY, fontSize: 20, fontWeight: 800, color: "#ffffff", letterSpacing: "-0.01em" }}>
                Sinkronkan Katalog Promo
              </div>
            </TouchEffectSurface>
          </div>
        </div>
      </FloatingHeroFrame>

      <DirectorModeStrip
        sceneId="03"
        title="Mode Promo & Promotion (142 BPM Extreme)"
        modes={[
          { flag: "--promo", activeFrom: 0 },
          { flag: "--promotion", activeFrom: promoCue },
          { flag: "--extream_mode", activeFrom: bpmCue },
          { flag: "--kinetic_text_fx", activeFrom: kinetikCue - 12 },
          { flag: "--outline_beam", activeFrom: tepiCue - 14 },
        ]}
        accent={T.danger}
        durationFrames={win.durationInFrames}
        aspect={aspect}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* S04: --explainer / --explain (120 BPM) + SynergyNodeGraph + ChartCrosshair */
/* -------------------------------------------------------------------------- */
export const S04_ModeExplainArchitecture: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  const frame = useCurrentFrame();
  const win = getSceneWindow("S04_ModeExplainArchitecture");
  const isPortrait = aspect === "portrait";

  const explainCue = localCue(win, "explain", 24);
  const arsitekturCue = localCue(win, "arsitektur", 112);
  const grafikCue = localCue(win, "grafik", 205);

  const activeNodeId =
    frame >= grafikCue - 12 ? "telemetry" : frame >= arsitekturCue ? "brain" : "source";

  return (
    <AbsoluteFill>
      <StudioStageBackdrop variant="obsidian-grid" accent={T.cyan} />

      <FloatingHeroFrame
        aspect={aspect}
        topOffsetPortrait={116}
        topOffsetLandscape={52}
        maxWidthPortrait={960}
        maxWidthLandscape={1420}
        zIndex={20}
      >
        <div style={{ textAlign: "center", marginBottom: isPortrait ? 22 : 20 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "6px 15px", borderRadius: 9999, backgroundColor: "rgba(34, 211, 238, 0.14)", border: `1px solid ${T.cyan}66`, marginBottom: 10 }}>
            <span style={{ fontFamily: MONO, fontSize: 13.5, fontWeight: 700, color: T.cyan }}>
              --explainer &amp; --explain · 120 BPM REGULAR
            </span>
          </div>
          <div style={{ fontFamily: DISPLAY, fontSize: isPortrait ? 40 : 44, fontWeight: 800, letterSpacing: "-0.035em" }}>
            Bedah Arsitektur &amp; Telemetri Dari Source Code
          </div>
        </div>

        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: isPortrait ? "1fr" : "1.12fr 0.88fr",
            gap: isPortrait ? 20 : 26,
            alignItems: "center",
            justifyItems: "center",
          }}
        >
          <SynergyNodeGraph
            width={isPortrait ? 900 : 730}
            height={isPortrait ? 460 : 470}
            activeNodeId={activeNodeId}
            fStop={5.2}
            startFrame={6}
            surfaceBg={T.surfaceRaised}
            borderColor={T.border}
            fontFamily={SANS}
            nodes={[
              { id: "source", xPct: 20, yPct: 28, label: "Source TSX", subtitle: "AppRouter & UI", accentColor: T.primarySoft },
              { id: "brain", xPct: 54, yPct: 24, label: "Session Brain", subtitle: "AST & CSS Tokens", accentColor: T.cyan },
              { id: "erp", xPct: 24, yPct: 74, label: "Velolynx API", subtitle: "WMS & Order HPP", accentColor: T.violet },
              { id: "telemetry", xPct: 76, yPct: 70, label: "Motion Engine", subtitle: "4K Remotion GPU", accentColor: T.success },
            ]}
            edges={[
              { from: "source", to: "brain", label: "Parse 1:1", color: T.cyan, activeAtFrame: 12 },
              { from: "erp", to: "source", label: "Live Data", color: T.violet, activeAtFrame: explainCue },
              { from: "brain", to: "telemetry", label: "Choreography", color: T.success, activeAtFrame: arsitekturCue },
              { from: "erp", to: "telemetry", label: "Telemetry", color: T.primarySoft, activeAtFrame: grafikCue - 20 },
            ]}
          />

          <ChartCrosshairLens
            title="Telemetri Omzet Channel (Velolynx)"
            unitLabel="Juta IDR"
            valuePrefix="Rp "
            startFrame={Math.max(12, arsitekturCue)}
            sweepFrames={Math.max(75, win.durationInFrames - arsitekturCue - 20)}
            width={isPortrait ? 900 : 590}
            height={isPortrait ? 430 : 470}
            accentColor={T.success}
            surfaceBg={T.surfaceRaised}
            borderColor={T.border}
            fontFamily={SANS}
            data={[
              { label: "Sen", value: 42 },
              { label: "Sel", value: 58 },
              { label: "Rab", value: 51 },
              { label: "Kam", value: 79 },
              { label: "Jum", value: 94 },
              { label: "Sab", value: 118 },
              { label: "Min", value: 148 },
            ]}
          />
        </div>
      </FloatingHeroFrame>

      <DirectorModeStrip
        sceneId="04"
        title="Mode Explainer & Explain (120 BPM Regular)"
        modes={[
          { flag: "--explainer", activeFrom: 0 },
          { flag: "--explain", activeFrom: explainCue },
          { flag: "--regular_mode", activeFrom: 8 },
          { flag: "--node_animation", activeFrom: arsitekturCue - 12 },
          { flag: "--chart_crosshair", activeFrom: grafikCue - 14 },
        ]}
        accent={T.cyan}
        durationFrames={win.durationInFrames}
        aspect={aspect}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* S05: --tutorial (96 BPM) + ScrollPopupSelect + Precision Cursor + Caption  */
/* -------------------------------------------------------------------------- */
export const S05_ModeTutorialGuided: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  const frame = useCurrentFrame();
  const win = getSceneWindow("S05_ModeTutorialGuided");
  const isPortrait = aspect === "portrait";

  const tutorialCue = localCue(win, "tutorial", 30);
  const filterCue = localCue(win, "filter", 92);
  const kursorCue = localCue(win, "kursor", 172);
  const subtitleCue = localCue(win, "subtitle", 252);

  // Exact dead-center button coordinates matched between DOM layout and CursorSpotOverlay
  const selectLeft = isPortrait ? 190 : 340;
  const selectTop = isPortrait ? 380 : 320;
  const selectWidth = isPortrait ? 700 : 430;
  const triggerCenterX = selectLeft + selectWidth / 2;
  const triggerCenterY = selectTop + 44;
  const optionTargetY = selectTop + 190;

  const addBtnCenterX = isPortrait ? 540 : 1200;
  const addBtnCenterY = isPortrait ? 990 : 385;
  const addBtnW = 280;
  const addBtnH = 66;
  const clickFrame = kursorCue + 14;
  const isSaved = frame >= clickFrame + 16;

  const waypoints: CursorWaypoint[] = [
    { frame: Math.max(6, tutorialCue), x: triggerCenterX, y: triggerCenterY },
    { frame: filterCue + 12, x: triggerCenterX, y: optionTargetY, click: true },
    { frame: kursorCue - 8, x: addBtnCenterX, y: addBtnCenterY },
    { frame: clickFrame, x: addBtnCenterX, y: addBtnCenterY, click: true },
  ];

  // Re-zero VOICEOVER_CLIPS timing into this local Sequence [0..win.durationInFrames]
  const rawClip = VOICEOVER_CLIPS.find((c) => c.sceneKey === "S05_ModeTutorialGuided");
  const localWinSec = win.startSec;
  const shiftedClips = rawClip
    ? [
        {
          id: rawClip.id,
          startSec: rawClip.startSec - localWinSec,
          durationSec: rawClip.durationSec,
          text: rawClip.text,
          wordTimings: (rawClip.wordTimings || []).map((wt) => ({
            word: wt.word,
            startSec: wt.startSec - localWinSec,
            endSec: wt.endSec - localWinSec,
          })),
        },
      ]
    : [];

  return (
    <AbsoluteFill>
      <StudioStageBackdrop variant="obsidian-grid" accent={T.success} />

      {/* Top Guided Header Banner */}
      <div
        style={{
          position: "absolute",
          top: isPortrait ? 105 : 54,
          left: "50%",
          transform: "translateX(-50%)",
          width: isPortrait ? 900 : 1280,
          padding: isPortrait ? "20px 24px" : "18px 28px",
          borderRadius: 20,
          backgroundColor: T.surfaceRaised,
          border: `1.5px solid ${T.success}55`,
          boxShadow: T.shadowRaised,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          flexWrap: "wrap",
          zIndex: 15,
        }}
      >
        <div>
          <div style={{ fontFamily: MONO, fontSize: 13, fontWeight: 700, color: T.success }}>
            ROUTE ASLI /inventory · --tutorial · 96 BPM (--slow_mode)
          </div>
          <div style={{ fontFamily: DISPLAY, fontSize: isPortrait ? 28 : 30, fontWeight: 800, marginTop: 4 }}>
            Langkah 1: Pilih Kanal Marketplace Lalu Tambah SKU Baru
          </div>
        </div>
        <span style={{ fontFamily: MONO, fontSize: 13.5, fontWeight: 700, padding: "7px 14px", borderRadius: 12, backgroundColor: "rgba(16,185,129,0.16)", color: T.success }}>
          {isSaved ? "STEP SELESAI" : "PANDUAN AKTIF"}
        </span>
      </div>

      {/* Left/Upper Interactive Filter Dropdown */}
      <div style={{ position: "absolute", left: selectLeft, top: selectTop, width: selectWidth, zIndex: 25 }}>
        <ScrollPopupSelect
          label="Filter Kanal Fulfillment"
          options={[
            { value: "all", label: "Semua Kanal", hint: "4 toko" },
            { value: "shopee", label: "Shopee Mall Official", hint: "312 SKU" },
            { value: "tiktok", label: "TikTok Shop Live", hint: "184 SKU" },
            { value: "tokopedia", label: "Tokopedia Power", hint: "96 SKU" },
          ]}
          selectedIndex={2}
          openFrame={Math.max(12, filterCue - 12)}
          lockFrame={filterCue + 30}
          closeFrame={kursorCue - 12}
          width={selectWidth}
          accentColor={T.cyan}
          surfaceRaised={T.surfaceRaised}
          surfaceMenu="#141c2f"
          borderColor={T.border}
          fontSans={SANS}
          fontMono={MONO}
          motionCurve="ease-bicubic"
        />
      </div>

      {/* Mathematically Exact Target Button Center (+ Tambah Produk) */}
      <div
        style={{
          position: "absolute",
          left: addBtnCenterX - addBtnW / 2,
          top: addBtnCenterY - addBtnH / 2,
          width: addBtnW,
          height: addBtnH,
          zIndex: 24,
        }}
      >
        <TouchEffectSurface
          effects={["tactile_touch", "water_ripple", "highlighted_animated_prismatic_line"]}
          pressFrame={clickFrame}
          borderRadius={16}
          borderWidth={2.5}
          surfaceBg={isSaved ? "#064e3b" : "#1d4ed8"}
          accentColor={isSaved ? T.success : T.cyan}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: DISPLAY,
              fontSize: 20,
              fontWeight: 800,
              color: "#ffffff",
            }}
          >
            {isSaved ? "SKU Siap Ditambahkan" : "+ Tambah Produk"}
          </div>
        </TouchEffectSurface>
      </div>

      {/* Confirmation Live SKU Row right below + Tambah Produk button */}
      <div
        style={{
          position: "absolute",
          left: addBtnCenterX - (isPortrait ? 340 : 250),
          top: addBtnCenterY + 62,
          width: isPortrait ? 680 : 500,
          padding: "18px 22px",
          borderRadius: 18,
          backgroundColor: T.surfaceRaised,
          border: `1.5px solid ${isSaved ? T.success : T.border}`,
          boxShadow: T.shadowRaised,
          opacity: interpolate(frame, [clickFrame - 10, clickFrame + 14], [0.55, 1], clamp),
          zIndex: 20,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ fontFamily: MONO, fontSize: 13, fontWeight: 700, color: isSaved ? T.success : T.textMuted }}>
            {isSaved ? "DRAFT TERKUNCI KE TIKTOK SHOP" : "MENUNGGU KONFIRMASI KANAL"}
          </span>
          <span style={{ fontFamily: MONO, fontSize: 13, color: T.cyan }}>82EBS</span>
        </div>
        <div style={{ fontSize: 19, fontWeight: 700, color: T.text }}>
          RUBELLE TOP · Warna Ivory · HPP {rupiah(68500)}
        </div>
      </div>

      {/* Precision Cursor Spotlight landing dead center on both interactive targets */}
      <CursorSpotOverlay
        waypoints={waypoints}
        effect="water_ripple"
        spotRadius={56}
        spotColor="rgba(59, 130, 246, 0.20)"
        accentColor={T.cyan}
        cursorSize={32}
        zIndex={65}
      />

      {/* Exact WordBoundary Synchronized Caption above DirectorModeStrip */}
      <SyncedCaptionOverlay
        clips={shiftedClips}
        show={true}
        fontSans={DISPLAY}
        accentColor={T.success}
        bottomOffset={isPortrait ? 205 : 118}
      />

      <DirectorModeStrip
        sceneId="05"
        title="Mode Tutorial (96 BPM) + Scroll Dropdown, Precision Cursor & Caption"
        modes={[
          { flag: "--tutorial", activeFrom: 0 },
          { flag: "--slow_mode", activeFrom: tutorialCue },
          { flag: "--scroll_pop_up", activeFrom: filterCue - 12 },
          { flag: "--cursor_spot", activeFrom: kursorCue - 8 },
          { flag: "--caption", activeFrom: subtitleCue - 20 },
        ]}
        accent={T.success}
        durationFrames={win.durationInFrames}
        aspect={aspect}
      />
    </AbsoluteFill>
  );
};
