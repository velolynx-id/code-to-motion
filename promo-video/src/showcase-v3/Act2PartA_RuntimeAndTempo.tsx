import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { buildCameraMovementPath, UnifiedPageCamera } from "../components/UnifiedPageCamera";
import { SynergyNodeGraph } from "../components/DataAndSynergyMotion";
import { KineticTextFX } from "../components/MotionShowcasePrimitives";
import { KineticVisibilityScrim, MaskedCinemaLine } from "../components/CinematicKineticText";
import { Mobile3DMockup } from "../components/Mobile3DMockup";
import { SyncedCaptionOverlay } from "../components/SyncedCaptionOverlay";
import { IconBox, IconFactory, IconStore, IconWallet } from "../ui/icons";
import { VelolynxRealMobile } from "../ui/VelolynxRealMobile";
import { AGY, AntigravityIdeStage, INTER_FONT } from "./AntigravityIdeStage";
import { FloatingHeroFrame, FullBleedAppBackdrop, RealCaseModeHud } from "./RealCaseChrome";
import { clamp, DISPLAY, MONO, type ModeShotSpec, SANS, type ShowcaseAspect, T } from "./theme";

const TempoHudPill: React.FC<{
  bpm: number;
  label: string;
  accent: string;
}> = ({ bpm, label, accent }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        top: 84,
        right: 36,
        padding: "12px 16px",
        borderRadius: 16,
        backgroundColor: "rgba(17, 22, 34, 0.94)",
        border: `1.5px solid ${accent}88`,
        boxShadow: T.shadowFloating,
        display: "flex",
        alignItems: "center",
        gap: 14,
        zIndex: 45,
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 28 }}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const h = 24 + 74 * Math.abs(Math.sin(frame * (bpm / 360) + i * 0.65));
          return (
            <span
              key={i}
              style={{
                width: 4,
                height: `${h.toFixed(0)}%`,
                borderRadius: 9999,
                backgroundColor: accent,
              }}
            />
          );
        })}
      </div>
      <div>
        <div style={{ fontFamily: MONO, fontSize: 10.5, fontWeight: 700, color: accent }}>
          {label}
        </div>
        <div style={{ fontFamily: MONO, fontSize: 16, fontWeight: 800, color: T.text }}>
          {bpm} BPM
        </div>
      </div>
    </div>
  );
};

export const Act2PartA_Shot: React.FC<{ spec: ModeShotSpec; aspect: ShowcaseAspect }> = ({ spec, aspect }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isPortrait = aspect === "portrait";

  const renderBody = () => {
    switch (spec.index) {
      case 1: {
        // --preflight_ui_audit (Authentic Graphite Antigravity 2.0)
        const kfs = buildCameraMovementPath({
          movement: "dolly-push",
          durationFrames: spec.durationFrames,
          anglePreset: isPortrait ? "eye-level" : "three-quarter",
          baseScale: isPortrait ? 1.22 : 1.12,
          peakScale: isPortrait ? 1.38 : 1.24,
          focusX: isPortrait ? -445 : -110,
          focusY: -10,
        });
        return (
          <UnifiedPageCamera keyframes={kfs} canvasWidth={1440} canvasHeight={960} surfaceBase={AGY.canvasBg} borderColor={AGY.border} fontFamily={INTER_FONT} fStop={2.0} fullBleedMacro tiltShiftDof={{ enabled: true, focalCenterY: 50, focalBandPct: 44 }}>
            <AntigravityIdeStage scenario="ui-bug-audit" fixApplied={frame >= 24} />
          </UnifiedPageCamera>
        );
      }
      case 2: {
        // --session_brain
        const kfs = buildCameraMovementPath({
          movement: isPortrait ? "dolly-push" : "macro-oblique-drift",
          durationFrames: spec.durationFrames,
          baseScale: isPortrait ? 1.22 : 1.12,
          peakScale: isPortrait ? 1.38 : 1.22,
          focusX: isPortrait ? -445 : -120,
          focusY: -8,
        });
        return (
          <UnifiedPageCamera keyframes={kfs} canvasWidth={1440} canvasHeight={960} surfaceBase={AGY.canvasBg} borderColor={AGY.border} fontFamily={INTER_FONT} fStop={2.0} fullBleedMacro tiltShiftDof={{ enabled: true, focalCenterY: 50, focalBandPct: 44 }}>
            <AntigravityIdeStage scenario="session-brain" />
          </UnifiedPageCamera>
        );
      }
      case 3: {
        // --reuse_skills
        const kfs = buildCameraMovementPath({
          movement: isPortrait ? "dolly-push" : "macro-oblique-drift",
          durationFrames: spec.durationFrames,
          baseScale: isPortrait ? 1.24 : 1.12,
          peakScale: isPortrait ? 1.40 : 1.22,
          focusX: isPortrait ? -420 : -90,
          focusY: -10,
        });
        return (
          <UnifiedPageCamera keyframes={kfs} canvasWidth={1440} canvasHeight={960} surfaceBase={AGY.canvasBg} borderColor={AGY.border} fontFamily={INTER_FONT} fStop={2.0} fullBleedMacro tiltShiftDof={{ enabled: true, focalCenterY: 50, focalBandPct: 44 }}>
            <AntigravityIdeStage scenario="reuse-skills" />
          </UnifiedPageCamera>
        );
      }
      case 4: {
        // --reuse_remotion
        const kfs = buildCameraMovementPath({
          movement: "dolly-push",
          durationFrames: spec.durationFrames,
          baseScale: isPortrait ? 1.38 : 1.12,
          peakScale: isPortrait ? 1.54 : 1.22,
          focusX: isPortrait ? -420 : -120,
          focusY: 16,
        });
        return (
          <UnifiedPageCamera keyframes={kfs} canvasWidth={1440} canvasHeight={960} surfaceBase={AGY.canvasBg} borderColor={AGY.border} fontFamily={INTER_FONT} fStop={2.0} fullBleedMacro tiltShiftDof={{ enabled: true, focalCenterY: 50, focalBandPct: 44 }}>
            <AntigravityIdeStage scenario="reuse-remotion" />
          </UnifiedPageCamera>
        );
      }
      case 5: {
        // --promo: Crisp 1:1 Velolynx Dashboard with live numbers & ring
        const prog = interpolate(frame, [0, 38], [0.25, 1], clamp);
        return (
          <FullBleedAppBackdrop
            aspect={aspect}
            durationFrames={spec.durationFrames}
            screen="dashboard"
            movement="frog-to-front"
            fStop={2.0}
            focusX={-20}
            focusY={-20}
            animateNumbersFrom={-8}
            chartProgress={prog}
          />
        );
      }
      case 6: {
        // --explainer: Live node synergy overlaid directly over /marketplace/mapping real page
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="mapping" movement="steadicam-float" fStop={2.2} dimAndBlur={0.48} />
            <FloatingHeroFrame aspect={aspect} topOffsetPortrait={470} topOffsetLandscape={205} maxWidthPortrait={900} maxWidthLandscape={960}>
              <SynergyNodeGraph
                width={isPortrait ? 860 : 940}
                height={isPortrait ? 450 : 410}
                activeNodeId={frame < 24 ? "sku" : "laba"}
                surfaceBg={T.surfaceRaised}
                borderColor={T.border}
                fontFamily={SANS}
                nodes={[
                  { id: "api", xPct: 16, yPct: 50, label: "Marketplace API", subtitle: "Shopee & TikTok", accentColor: T.shopee, icon: <IconStore size={18} color={T.shopee} /> },
                  { id: "sku", xPct: 42, yPct: 32, label: "Master SKU", subtitle: "Barcode 82EBS", accentColor: T.cyan, icon: <IconBox size={18} color={T.cyan} /> },
                  { id: "hpp", xPct: 68, yPct: 66, label: "HPP Gudang", subtitle: "Bahan + CMT", accentColor: T.warning, icon: <IconFactory size={18} color={T.warning} /> },
                  { id: "laba", xPct: 86, yPct: 36, label: "Laba Bersih", subtitle: "Margin Akurat", accentColor: T.success, icon: <IconWallet size={18} color={T.success} /> },
                ]}
                edges={[
                  { from: "api", to: "sku", label: "Order Sync", color: T.shopee, activeAtFrame: 4 },
                  { from: "sku", to: "hpp", label: "Valuation", color: T.cyan, activeAtFrame: 14 },
                  { from: "hpp", to: "laba", label: "Net Margin", color: T.success, activeAtFrame: 24 },
                ]}
              />
            </FloatingHeroFrame>
          </AbsoluteFill>
        );
      }
      case 7: {
        // --tutorial: Real /inventory ModuleSubNav stepping across real WMS tabs
        const activeTab = frame < 16 ? "/inventory" : frame < 32 ? "/stock/out" : "/stock/manifest";
        return (
          <FullBleedAppBackdrop
            aspect={aspect}
            durationFrames={spec.durationFrames}
            screen="inventory"
            movement="dolly-push"
            fStop={2.2}
            baseScaleOverride={isPortrait ? 1.54 : 1.10}
            peakScaleOverride={isPortrait ? 1.66 : 1.18}
            focusX={isPortrait ? 120 : 0}
            focusY={175}
            activeSubNavHref={activeTab}
            beamManifestRow={frame >= 26}
          />
        );
      }
      case 8:
        // --slow_mode
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="dashboard" movement="steadicam-float" fStop={2.2} baseScaleOverride={isPortrait ? 1.52 : 1.08} peakScaleOverride={isPortrait ? 1.58 : 1.13} />
            <TempoHudPill bpm={96} label="TEMPO TUTORIAL" accent={T.cyan} />
          </AbsoluteFill>
        );
      case 9:
        // --regular_mode
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="inventory" movement="macro-oblique-drift" fStop={2.0} />
            <TempoHudPill bpm={120} label="TEMPO SEIMBANG" accent={T.primarySoft} />
          </AbsoluteFill>
        );
      case 10:
        // --extream_mode
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="mapping" movement="dolly-push" fStop={1.8} baseScaleOverride={isPortrait ? 1.48 : 1.06} peakScaleOverride={isPortrait ? 1.84 : 1.38} />
            <TempoHudPill bpm={142} label="TEMPO CEPAT" accent={T.danger} />
          </AbsoluteFill>
        );
      case 11: {
        // --context directly over crisp 1:1 Dashboard
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="dashboard" movement="macro-oblique-drift" dimAndBlur={0.34} />
            <KineticVisibilityScrim isPortrait={isPortrait} zone="top-left" topScrimHeight={isPortrait ? 430 : 280} opacity={0.92} />
            <FloatingHeroFrame aspect={aspect} topOffsetPortrait={165} topOffsetLandscape={90} maxWidthPortrait={900} maxWidthLandscape={1020}>
              <div style={{ width: "100%" }}>
                <div style={{ fontFamily: MONO, fontSize: 12, color: T.cyan, marginBottom: 8 }}>--context LOCKUP</div>
                <MaskedCinemaLine text="Margin SKU Terjaga." localFrame={frame} baseDelay={2} fps={fps} fontSans={DISPLAY} textColor="#ffffff" fontSize={isPortrait ? 52 : 58} letterSpacingEm={-0.035} justify="flex-start" />
                <MaskedCinemaLine text="Langsung Dari Data ERP." localFrame={frame} baseDelay={10} fps={fps} fontSans={DISPLAY} textColor="#93c5fd" fontSize={isPortrait ? 52 : 58} letterSpacingEm={-0.035} accentShadow="rgba(59,130,246,0.45)" justify="flex-start" />
              </div>
            </FloatingHeroFrame>
          </AbsoluteFill>
        );
      }
      case 12: {
        // --caption over real /inventory
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="inventory" movement="steadicam-float" dimAndBlur={0.36} />
            <div style={{ position: "absolute", inset: 0, transform: isPortrait ? "translateY(-140px)" : "translateY(-135px)" }}>
              <SyncedCaptionOverlay
                show
                fontSans={DISPLAY}
                accentColor={T.success}
                clips={[
                  {
                    id: "cap-demo",
                    startSec: 0,
                    durationSec: 1.6,
                    text: "Subtitle per kata sinkron otomatis dengan suara",
                  },
                ]}
              />
            </div>
          </AbsoluteFill>
        );
      }
      case 13: {
        // --kinetic_scrim
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="dashboard" movement="macro-oblique-drift" dimAndBlur={0.18} />
            <KineticVisibilityScrim isPortrait={isPortrait} zone="top-left" topScrimHeight={isPortrait ? 440 : 280} opacity={0.95} />
            <FloatingHeroFrame aspect={aspect} topOffsetPortrait={160} topOffsetLandscape={84} maxWidthPortrait={900} maxWidthLandscape={1000}>
              <div style={{ width: "100%" }}>
                <div style={{ fontFamily: MONO, fontSize: 13, fontWeight: 700, color: T.violet, marginBottom: 8 }}>3-LAYER KINETIC VISIBILITY SCRIM</div>
                <div style={{ fontFamily: DISPLAY, fontSize: isPortrait ? 50 : 58, fontWeight: 800, color: "#ffffff", letterSpacing: "-0.035em", lineHeight: 1.08 }}>
                  Teks Tetap Tajam Di Atas UI Ramai
                </div>
              </div>
            </FloatingHeroFrame>
          </AbsoluteFill>
        );
      }
      case 14: {
        // --kinetic_text_fx over /marketplace/mapping
        const showDiff = frame >= 24;
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="mapping" movement="dolly-push" dimAndBlur={0.44} />
            <FloatingHeroFrame aspect={aspect} topOffsetPortrait={540} topOffsetLandscape={265} maxWidthPortrait={900} maxWidthLandscape={920}>
              <div style={{ width: "100%", padding: "28px 32px", borderRadius: 24, backgroundColor: "rgba(17,22,34,0.95)", border: `1.5px solid ${T.warning}66`, boxShadow: T.shadowFloating, display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ fontFamily: MONO, fontSize: 12, fontWeight: 700, color: T.warning }}>
                  {showDiff ? "MODE DIFF STRIKETHROUGH · HPP GUDANG" : "MODE SCRAMBLE DETERMINISTIK"}
                </div>
                {showDiff ? (
                  <KineticTextFX variant="diff" previousText="HPP Manual Lama: Rp 95.000" text="HPP Gudang Presisi: Rp 82.000" startFrame={24} durationFrames={22} accentColor={T.success} textColor={T.text} mutedColor={T.danger} fontSize={isPortrait ? 30 : 34} fontFamily={DISPLAY} fontWeight={800} />
                ) : (
                  <KineticTextFX variant="scramble" text="RUBELLE TOP · 82EBS · +34.2% MARGIN" startFrame={2} durationFrames={20} accentColor={T.cyan} textColor={T.text} fontSize={isPortrait ? 30 : 34} fontFamily={MONO} fontWeight={700} />
                )}
              </div>
            </FloatingHeroFrame>
          </AbsoluteFill>
        );
      }
      case 15: {
        // --portrait: Real Mobile3DMockup with authentic VelolynxRealMobile & MetaballBottomDock
        const dockProg = interpolate(frame, [4, 42], [0, 1], clamp);
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="dashboard" movement="macro-oblique-drift" dimAndBlur={0.56} />
            <Mobile3DMockup
              width={isPortrait ? 430 : 340}
              rotateX={5}
              rotateY={isPortrait ? 6 : -10}
              rotateZ={-1}
              translateX={0}
              translateY={isPortrait ? -30 : -10}
              accentColor={T.cyan}
              screenBg={T.surfaceBase}
              fontFamily={SANS}
            >
              <VelolynxRealMobile countFrom={-20} dockMagnifyProgress={dockProg} />
            </Mobile3DMockup>
          </AbsoluteFill>
        );
      }
      case 16: {
        // --landscape: Full 1:1 Widescreen Velolynx Dashboard
        return (
          <FullBleedAppBackdrop
            aspect={aspect}
            durationFrames={spec.durationFrames}
            screen="dashboard"
            movement="macro-oblique-drift"
            fStop={2.2}
            baseScaleOverride={isPortrait ? 1.38 : 1.04}
            peakScaleOverride={isPortrait ? 1.48 : 1.12}
          />
        );
      }
      case 17: {
        // --data: Live IN-DOM switch between real, mock, and censored on real VelolynxRealDashboard!
        const dataMode = frame < 17 ? "real" : frame < 34 ? "mock" : "censored";
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop
              aspect={aspect}
              durationFrames={spec.durationFrames}
              screen="dashboard"
              movement="steadicam-float"
              fStop={2.2}
              focusX={isPortrait ? -40 : 0}
              focusY={-110}
              privacyMode={dataMode}
            />
            <div
              style={{
                position: "absolute",
                top: 84,
                right: 36,
                padding: "10px 14px",
                borderRadius: 14,
                backgroundColor: "rgba(17, 22, 34, 0.94)",
                border: `1.5px solid ${T.success}88`,
                boxShadow: T.shadowFloating,
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontFamily: MONO,
                fontSize: 12,
                zIndex: 45,
              }}
            >
              <span style={{ color: T.textMuted }}>--data=</span>
              {(["real", "mock", "censored"] as const).map((m) => (
                <span
                  key={m}
                  style={{
                    padding: "3px 9px",
                    borderRadius: 7,
                    backgroundColor: dataMode === m ? T.success : T.surfaceInset,
                    color: dataMode === m ? "#04130e" : T.textMuted,
                    fontWeight: 700,
                  }}
                >
                  {m}
                </span>
              ))}
            </div>
          </AbsoluteFill>
        );
      }
      case 18:
      default: {
        // --duration: Authentic Graphite Antigravity Terminal showing 135.00s budget & 0 Overruns
        const kfs = buildCameraMovementPath({
          movement: "dolly-push",
          durationFrames: spec.durationFrames,
          baseScale: isPortrait ? 1.38 : 1.12,
          peakScale: isPortrait ? 1.54 : 1.24,
          focusX: isPortrait ? -420 : -120,
          focusY: 16,
        });
        return (
          <UnifiedPageCamera keyframes={kfs} canvasWidth={1440} canvasHeight={960} surfaceBase={AGY.canvasBg} borderColor={AGY.border} fontFamily={INTER_FONT} fStop={2.0} fullBleedMacro tiltShiftDof={{ enabled: true, focalCenterY: 50, focalBandPct: 44 }}>
            <AntigravityIdeStage scenario="duration-budget" />
          </UnifiedPageCamera>
        );
      }
    }
  };

  return (
    <AbsoluteFill>
      {renderBody()}
      <RealCaseModeHud
        index={spec.index}
        flag={spec.flag}
        subtitle={spec.subtitle}
        accent={spec.accent}
        durationFrames={spec.durationFrames}
        aspect={aspect}
      />
    </AbsoluteFill>
  );
};
