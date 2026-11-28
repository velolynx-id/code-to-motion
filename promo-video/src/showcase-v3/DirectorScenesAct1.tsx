import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinematicKineticText } from "../components/CinematicKineticText";
import { AnimatedNumber, CinematicChart, SynergyNodeGraph } from "../components/DataAndSynergyMotion";
import {
  ChartCrosshairLens,
  KineticTextFX,
  LiquidMetricCard,
} from "../components/MotionShowcasePrimitives";
import { UnifiedPageCamera } from "../components/UnifiedPageCamera";
import { AntigravityIdeStage, type IdeFocusScenario } from "./AntigravityIdeStage";
import { CornerModeSpec, LiveAppViewport, SpatialModePin, StudioStageBackdrop } from "./RealCaseChrome";
import { clamp, DISPLAY, getSceneWindow, localCue, MONO, SANS, type ShowcaseAspect, type ShowcaseLang, T } from "./theme";

export const S01_HookAndPrivacy: React.FC<{ aspect: ShowcaseAspect; lang?: ShowcaseLang }> = ({
  aspect,
  lang = "id",
}) => {
  const isPortrait = aspect === "portrait";
  const isEn = lang === "en";
  const W = getSceneWindow("S01_HookAndPrivacy", lang);
  const blurCue = Math.min(localCue(W, "blur", 42), Math.max(24, W.durationInFrames - 26));

  return (
    <AbsoluteFill>
      <StudioStageBackdrop variant="obsidian" accent={T.primary} />

      <LiveAppViewport
        aspect={aspect}
        durationFrames={W.durationInFrames}
        screen="dashboard"
        movement="macro-oblique-drift"
        anglePreset="eye-level"
        fStop={2.2}
        focalBandPct={40}
        baseScaleOverride={isPortrait ? 1.56 : 1.18}
        peakScaleOverride={isPortrait ? 1.72 : 1.28}
        focusX={isPortrait ? -18 : 26}
        focusY={isPortrait ? 20 : 12}
        dimAndBlur={0.3}
        privacyMode="censored"
        animateNumbersFrom={8}
        chartProgress={0.85}
      />

      <CinematicKineticText
        show
        showContextLead={false}
        fontSans={DISPLAY}
        beats={[
          {
            id: "s01-hook",
            startFrame: 4,
            endFrame: Math.max(40, W.durationInFrames - 6),
            line1: isEn ? "Your product source code." : "Source code produkmu.",
            line2Accent: isEn ? "Turned into 1:1 motion." : "Jadi motion video 1:1.",
            accent: "cyan",
            portraitZone: "top-hook",
            landscapeZone: "top-left",
            landscapeAlign: "left",
          },
        ]}
      />

      <CornerModeSpec
        flags={["--promo", "--promotion", "--extream_mode", "--kinetic_scrim", "--data=mock+censored"]}
        aspect={aspect}
        durationFrames={W.durationInFrames}
      />

      <SpatialModePin
        x={isPortrait ? 520 : 775}
        y={isPortrait ? 275 : 206}
        dx={isPortrait ? -24 : 48}
        dy={isPortrait ? 72 : 24}
        label="--kinetic_scrim · --promo --promotion"
        sublabel={isEn ? "Dark scrim + per-line reveal" : "Scrim gelap + reveal per baris"}
        startFrame={14}
        durationFrames={W.durationInFrames}
      />

      <SpatialModePin
        x={isPortrait ? 430 : 745}
        y={isPortrait ? 1055 : 640}
        dx={isPortrait ? 42 : 46}
        dy={isPortrait ? 86 : 62}
        label="--privacy_blur · --mock_data · --real_data"
        sublabel={isEn ? "Auto-masks sensitive tenant data" : "Masking otomatis data sensitif tenant"}
        startFrame={blurCue}
        durationFrames={W.durationInFrames}
      />
    </AbsoluteFill>
  );
};

export const S02_AntigravityWorkbench: React.FC<{ aspect: ShowcaseAspect; lang?: ShowcaseLang }> = ({
  aspect,
  lang = "id",
}) => {
  const frame = useCurrentFrame();
  const isPortrait = aspect === "portrait";
  const isEn = lang === "en";
  const W = getSceneWindow("S02_AntigravityWorkbench", lang);
  const brainCue = Math.min(localCue(W, "brain", 16), 24);
  const skillsCue = Math.min(localCue(W, "skills", 76), Math.max(54, W.durationInFrames - 36));

  const scenario: IdeFocusScenario =
    frame < skillsCue - 36
      ? "session-brain"
      : frame < skillsCue
        ? "ui-bug-audit"
        : "reuse-skills";

  return (
    <AbsoluteFill>
      <StudioStageBackdrop variant="antigravity-graphite" accent="#8ab4f8" />

      <UnifiedPageCamera
        keyframes={[
          {
            frame: 0,
            x: 0,
            y: isPortrait ? 16 : 8,
            scale: isPortrait ? 0.72 : 1.04,
            rotateX: 2,
            rotateY: -1.5,
            rotateZ: 0,
          },
          {
            frame: W.durationInFrames - 1,
            x: isPortrait ? -18 : -10,
            y: isPortrait ? -8 : 0,
            scale: isPortrait ? 0.76 : 1.08,
            rotateX: 1,
            rotateY: 1.5,
            rotateZ: 0,
          },
        ]}
        canvasWidth={1440}
        canvasHeight={960}
        surfaceBase="#111214"
        borderColor="rgba(255, 255, 255, 0.09)"
        textColor="#e8eaed"
        fontFamily={SANS}
        motionCurve="smooth-cinematic"
        perceptualZoom
        tiltShiftDof={false}
        breathingAmplitude={0.35}
      >
        <AntigravityIdeStage scenario={scenario} typedChars={180} dataMode="censored" fixApplied lang={lang} />
      </UnifiedPageCamera>

      <CornerModeSpec
        flags={["--session_brain", "--preflight_ui_audit", "--reuse_skills", "--reuse_remotion"]}
        aspect={aspect}
        durationFrames={W.durationInFrames}
      />

      <SpatialModePin
        x={isPortrait ? 185 : 210}
        y={isPortrait ? 805 : 445}
        dx={isPortrait ? 40 : 34}
        dy={isPortrait ? -248 : 88}
        label="--session_brain"
        sublabel={isEn ? "Cached routes & CSS tokens" : "Ringkasan route & token CSS ter-cache"}
        startFrame={brainCue}
        durationFrames={W.durationInFrames}
      />

      <SpatialModePin
        x={isPortrait ? 560 : 780}
        y={isPortrait ? 920 : 562}
        dx={isPortrait ? -30 : 38}
        dy={isPortrait ? 165 : 54}
        label="--preflight_ui_audit"
        sublabel={isEn ? "Early overlap & native input checks" : "Deteksi dini overlap & raw native inputs"}
        startFrame={Math.max(36, brainCue + 22)}
        durationFrames={W.durationInFrames}
      />

      <SpatialModePin
        x={isPortrait ? 820 : 1240}
        y={isPortrait ? 860 : 680}
        dx={isPortrait ? -40 : -36}
        dy={isPortrait ? -300 : 72}
        label="--reuse_skills · --reuse_remotion"
        sublabel={isEn ? "Zero redundant binary or skill downloads" : "Tanpa unduh ulang binary maupun skill lokal"}
        startFrame={skillsCue}
        durationFrames={W.durationInFrames}
      />
    </AbsoluteFill>
  );
};

export const S03_ExtremeKineticAndDiff: React.FC<{ aspect: ShowcaseAspect; lang?: ShowcaseLang }> = ({
  aspect,
  lang = "id",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isPortrait = aspect === "portrait";
  const isEn = lang === "en";
  const W = getSceneWindow("S03_ExtremeKineticAndDiff", lang);
  const scrambleCue = Math.min(localCue(W, "scramble", 14), 18);
  const rollCue = Math.min(localCue(W, "roll", 42), Math.round(W.durationInFrames * 0.42));
  const diffCue = Math.min(localCue(W, "diff", 72), Math.max(52, W.durationInFrames - 42));

  const cardIn = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 18, stiffness: 155 } });
  const activeTempoIndex = frame < rollCue ? 0 : frame < diffCue ? 1 : 2;
  const tempos = [
    { flag: "--slow_mode", bpm: "96 BPM", desc: isEn ? "Step-by-step tutorials" : "Tutorial & langkah detail" },
    { flag: "--regular_mode", bpm: "120 BPM", desc: isEn ? "Balanced product marketing" : "Pacing pemasaran standar" },
    { flag: "--extream_mode", bpm: "142 BPM", desc: isEn ? "Tight 10f cuts & kinetic punch" : "Cut cepat 10f & kinetic punch" },
  ];

  return (
    <AbsoluteFill>
      <StudioStageBackdrop variant="editorial-spotlight" accent={T.cyan} />

      <CornerModeSpec
        flags={["--extream_mode", "--regular_mode", "--slow_mode", "--motion_curve=smooth-cinematic"]}
        aspect={aspect}
        durationFrames={W.durationInFrames}
      />

      <AbsoluteFill
        style={{
          padding: isPortrait ? "140px 44px 120px" : "88px 80px 64px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: isPortrait ? 24 : 28,
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: isPortrait ? 920 : 1240,
            borderRadius: 22,
            backgroundColor: T.surfaceRaised,
            border: `1px solid ${T.border}`,
            boxShadow: T.shadowRaised,
            padding: isPortrait ? "28px 28px" : "34px 44px",
            display: "flex",
            flexDirection: "column",
            gap: isPortrait ? 24 : 26,
            opacity: cardIn,
            transform: `translate3d(0, ${(1 - cardIn) * 20}px, 0)`,
          }}
        >
          <div style={{ paddingBottom: 18, borderBottom: `1px solid ${T.border}` }}>
            <div style={{ fontFamily: MONO, fontSize: 12, color: T.textMuted, marginBottom: 8 }}>
              SCRAMBLE REVEAL
            </div>
            <KineticTextFX
              variant="scramble"
              text={isEn ? "Synced Revenue: Rp 48.750.000" : "Omzet Sinkron: Rp 48.750.000"}
              startFrame={scrambleCue}
              durationFrames={26}
              accentColor={T.cyan}
              textColor={T.text}
              fontSize={isPortrait ? 36 : 44}
              fontFamily={DISPLAY}
            />
          </div>

          <div style={{ paddingBottom: 18, borderBottom: `1px solid ${T.border}` }}>
            <div style={{ fontFamily: MONO, fontSize: 12, color: T.textMuted, marginBottom: 8 }}>
              3D SLOT ROLL
            </div>
            <KineticTextFX
              variant="roll3d"
              text={isEn ? "186 Warehouse Variants Mapped" : "186 Varian Gudang Terpetakan"}
              startFrame={rollCue}
              durationFrames={24}
              accentColor={T.primarySoft}
              textColor={T.text}
              fontSize={isPortrait ? 34 : 42}
              fontFamily={DISPLAY}
            />
          </div>

          <div>
            <div style={{ fontFamily: MONO, fontSize: 12, color: T.textMuted, marginBottom: 8 }}>
              DIFF TRANSITION
            </div>
            <KineticTextFX
              variant="diff"
              previousText={isEn ? "Manual CPU Render" : "Render Manual CPU"}
              text={isEn ? "Local GPU · 27.1s" : "GPU Lokal · 27,1 Detik"}
              startFrame={diffCue}
              durationFrames={28}
              accentColor={T.success}
              textColor={T.text}
              mutedColor={T.textDim}
              fontSize={isPortrait ? 34 : 42}
              fontFamily={DISPLAY}
            />
          </div>
        </div>

        {/* Clean Adaptive BPM Track */}
        <div
          style={{
            width: "100%",
            maxWidth: isPortrait ? 920 : 1240,
            display: "grid",
            gridTemplateColumns: isPortrait ? "1fr" : "repeat(3, 1fr)",
            gap: isPortrait ? 12 : 16,
          }}
        >
          {tempos.map((t, idx) => {
            const active = idx === activeTempoIndex;
            return (
              <div
                key={t.flag}
                style={{
                  padding: "16px 20px",
                  borderRadius: 16,
                  backgroundColor: active ? T.surfaceRaisedHover : T.surfaceRaised,
                  border: `1px solid ${active ? "rgba(96, 165, 250, 0.42)" : T.border}`,
                  boxShadow: T.shadowRaised,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div style={{ fontFamily: MONO, fontSize: 13.5, fontWeight: 700, color: active ? T.primarySoft : T.text }}>
                    {t.flag}
                  </div>
                  <div style={{ fontFamily: SANS, fontSize: 12.5, color: T.textMuted, marginTop: 3 }}>
                    {t.desc}
                  </div>
                </div>
                <div style={{ fontFamily: MONO, fontSize: 14, fontWeight: 700, color: active ? T.cyan : T.textDim }}>
                  {t.bpm}
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>

      <SpatialModePin
        x={isPortrait ? 780 : 1240}
        y={isPortrait ? 682 : 318}
        dx={isPortrait ? -28 : 40}
        dy={isPortrait ? -68 : -16}
        label="--kinetic_text_fx=scramble"
        startFrame={scrambleCue + 4}
        durationFrames={W.durationInFrames}
      />
      <SpatialModePin
        x={isPortrait ? 780 : 1240}
        y={isPortrait ? 862 : 445}
        dx={isPortrait ? -28 : 40}
        dy={isPortrait ? -38 : -12}
        label="--kinetic_text_fx=roll3d"
        startFrame={rollCue + 4}
        durationFrames={W.durationInFrames}
      />
      <SpatialModePin
        x={isPortrait ? 780 : 1240}
        y={isPortrait ? 1046 : 572}
        dx={isPortrait ? -28 : 40}
        dy={isPortrait ? -38 : -10}
        label="--kinetic_text_fx=diff · --extream_mode"
        startFrame={diffCue + 4}
        durationFrames={W.durationInFrames}
      />
    </AbsoluteFill>
  );
};

export const S04_ExplainNodesAndCharts: React.FC<{ aspect: ShowcaseAspect; lang?: ShowcaseLang }> = ({
  aspect,
  lang = "id",
}) => {
  const frame = useCurrentFrame();
  const isPortrait = aspect === "portrait";
  const isEn = lang === "en";
  const W = getSceneWindow("S04_ExplainNodesAndCharts", lang);
  const pulseCue = Math.min(localCue(W, "pulse", 18), 22);
  const crosshairCue = Math.min(localCue(W, "crosshair", 52), Math.round(W.durationInFrames * 0.44));
  const liquidCue = Math.min(localCue(W, "liquid", 84), Math.max(60, W.durationInFrames - 42));

  const chartData = isEn
    ? [
        { label: "Mon", value: 32 },
        { label: "Tue", value: 44 },
        { label: "Wed", value: 39 },
        { label: "Thu", value: 58 },
        { label: "Fri", value: 74 },
      ]
    : [
        { label: "Sen", value: 32 },
        { label: "Sel", value: 44 },
        { label: "Rab", value: 39 },
        { label: "Kam", value: 58 },
        { label: "Jum", value: 74 },
      ];

  const barRatio = interpolate(frame, [20, 72], [0, 1], clamp);

  return (
    <AbsoluteFill>
      <StudioStageBackdrop variant="obsidian" accent={T.success} />

      <CornerModeSpec
        flags={["--explain", "--explainer", "--node_animation", "--chart_animation", "--chart_crosshair", "--liquid_card"]}
        aspect={aspect}
        durationFrames={W.durationInFrames}
      />

      <AbsoluteFill
        style={{
          padding: isPortrait ? "128px 42px 92px" : "80px 64px 56px",
          display: "grid",
          gridTemplateColumns: isPortrait ? "1fr" : "1.12fr 0.88fr",
          gap: isPortrait ? 22 : 28,
          alignItems: "center",
        }}
      >
        <div
          style={{
            borderRadius: 22,
            backgroundColor: T.surfaceRaised,
            border: `1px solid ${T.border}`,
            boxShadow: T.shadowRaised,
            padding: 18,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <SynergyNodeGraph
            width={isPortrait ? 920 : 880}
            height={isPortrait ? 470 : 540}
            cameraAngle="isometric"
            fStop={2.4}
            surfaceBg={T.surfaceInset}
            borderColor={T.border}
            fontFamily={SANS}
            activeNodeId={frame < crosshairCue ? "sku" : "finance"}
            nodes={[
              { id: "api", xPct: 18, yPct: 30, label: "Marketplace API", subtitle: isEn ? "Official Sync" : "Sync Resmi", accentColor: T.shopee },
              { id: "sku", xPct: 52, yPct: 24, label: "Master SKU", subtitle: "Barcode 82EBS", accentColor: T.cyan },
              { id: "hpp", xPct: 36, yPct: 72, label: isEn ? "HPP Valuation" : "Valuasi HPP", subtitle: isEn ? "Isolated Stock" : "Isolasi Gudang", accentColor: T.violet },
              { id: "finance", xPct: 78, yPct: 68, label: isEn ? "Net Profit" : "Laba Bersih", subtitle: "Settlement 100%", accentColor: T.success },
            ]}
            edges={[
              { from: "api", to: "sku", label: "Order ID", color: T.cyan, activeAtFrame: pulseCue },
              { from: "sku", to: "hpp", label: "COGS", color: T.violet, activeAtFrame: pulseCue + 12 },
              { from: "hpp", to: "finance", label: "Escrow", color: T.success, activeAtFrame: pulseCue + 24 },
            ]}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: isPortrait ? 18 : 20 }}>
          <ChartCrosshairLens
            title={isEn ? "Marketplace Escrow Trend" : "Tren Escrow Marketplace"}
            unitLabel={isEn ? "Weekly (Rp M)" : "Mingguan (Rp Jt)"}
            valuePrefix="Rp "
            data={chartData}
            startFrame={crosshairCue - 18}
            sweepFrames={76}
            width={isPortrait ? 960 : 640}
            height={isPortrait ? 280 : 256}
            accentColor={T.success}
            surfaceBg={T.surfaceRaised}
            borderColor={T.border}
            textColor={T.text}
            mutedColor={T.textMuted}
            fontFamily={SANS}
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
            }}
          >
            <LiquidMetricCard
              label={isEn ? "Channel Margin" : "Margin Kanal"}
              value={isEn ? "28.4%" : "28,4%"}
              fillPercent={74}
              sublabel={isEn ? "Verified net escrow" : "Net escrow terverifikasi"}
              startFrame={liquidCue - 24}
              durationFrames={56}
              accentColor={T.success}
              surfaceBg={T.surfaceRaised}
              borderColor={T.border}
              textColor={T.text}
              mutedColor={T.textMuted}
              width="100%"
              height={isPortrait ? 195 : 185}
              fontFamily={SANS}
            />

            <div
              style={{
                borderRadius: 20,
                backgroundColor: T.surfaceRaised,
                border: `1px solid ${T.border}`,
                boxShadow: T.shadowRaised,
                padding: "16px 18px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                height: isPortrait ? 195 : 185,
                boxSizing: "border-box",
              }}
            >
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: T.textMuted }}>
                  {isEn ? "Total Revenue" : "Total Pendapatan"}
                </div>
                <div style={{ fontFamily: MONO, fontSize: isPortrait ? 24 : 26, fontWeight: 700, color: T.text, marginTop: 6 }}>
                  <AnimatedNumber value={48750000} from={12400000} startFrame={16} durationFrames={54} prefix="Rp " />
                </div>
              </div>
              <CinematicChart
                variant="bar"
                data={chartData.map((d) => ({
                  label: d.label,
                  value: Math.round(d.value * barRatio),
                  color: T.primarySoft,
                }))}
                startFrame={16}
                durationFrames={48}
                width={isPortrait ? 410 : 270}
                height={74}
                accentColor={T.primarySoft}
                secondaryColor={T.cyan}
                textColor={T.text}
                mutedColor={T.textMuted}
              />
            </div>
          </div>
        </div>
      </AbsoluteFill>

      <SpatialModePin
        x={isPortrait ? 480 : 540}
        y={isPortrait ? 240 : 260}
        dx={46}
        dy={-46}
        label="--explainer · --node_animation"
        startFrame={pulseCue}
        durationFrames={W.durationInFrames}
      />

      <SpatialModePin
        x={isPortrait ? 740 : 1480}
        y={isPortrait ? 1175 : 320}
        dx={-34}
        dy={isPortrait ? -74 : -52}
        label="--chart_crosshair · --chart_animation"
        startFrame={crosshairCue}
        durationFrames={W.durationInFrames}
      />

      <SpatialModePin
        x={isPortrait ? 380 : 1315}
        y={isPortrait ? 1665 : 628}
        dx={isPortrait ? 40 : -32}
        dy={isPortrait ? 64 : -44}
        label="--liquid_card · --number_animation"
        startFrame={liquidCue}
        durationFrames={W.durationInFrames}
      />
    </AbsoluteFill>
  );
};
