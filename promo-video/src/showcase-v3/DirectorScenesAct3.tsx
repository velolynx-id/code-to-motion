import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinematicKineticText } from "../components/CinematicKineticText";
import { CodeToMotionLogo } from "../components/CodeToMotionLogo";
import { Gallery3DMotion } from "../components/Gallery3DMotion";
import { Mobile3DMockup } from "../components/Mobile3DMockup";
import { MobileContextSwitcher } from "../components/MobileContextSwitcher";
import {
  ArcFanShowcase,
  BorderBeamCard,
  Carousel3DRing,
  ParticleGlobeStage,
  RefractiveGlassTabs,
  TactileGravityDock,
} from "../components/MotionShowcasePrimitives";
import { SlideFocusDeck, StackingProductDeck } from "../components/SlideAndStackChoreography";
import { VelolynxDesktopTopbar } from "../ui/VelolynxRealChrome";
import { VelolynxRealMobile } from "../ui/VelolynxRealMobile";
import { IconBell, IconBox, IconGrid, IconStore, IconWallet } from "../ui/icons";
import { CornerModeSpec, SpatialModePin, StudioStageBackdrop } from "./RealCaseChrome";
import { S10LogoAndCtaOutro } from "./S10LogoAndCtaOutro";
import {
  DISPLAY,
  FPS,
  FPS_EN,
  getSceneWindow,
  localCue,
  MONO,
  SANS,
  type ShowcaseAspect,
  type ShowcaseLang,
  T,
  TOTAL_FRAMES,
  TOTAL_FRAMES_EN,
  VELOLYNX_LIGHT,
} from "./theme";

export const S09_NavigationTabsAndDock: React.FC<{ aspect: ShowcaseAspect; lang?: ShowcaseLang }> = ({
  aspect,
  lang = "id",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isPortrait = aspect === "portrait";
  const isEn = lang === "en";
  const W = getSceneWindow("S09_NavigationTabsAndDock", lang);

  const tabCue = Math.min(localCue(W, "tab", 20), 26);
  const stackCue = Math.min(localCue(W, "stack", 52), Math.round(W.durationInFrames * 0.44));
  const dockCue = Math.min(localCue(W, "dock", 78), Math.max(60, W.durationInFrames - 40));

  const shellIn = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 18, stiffness: 155 },
  });

  const skuCards = [
    {
      name: "RUBELLE TOP",
      barcode: "82EBS",
      stock: "148 pcs",
      hpp: "Rp 64.500",
      accent: VELOLYNX_LIGHT.primary,
    },
    {
      name: "MAURA BLOUSE",
      barcode: "44MPS",
      stock: "86 pcs",
      hpp: "Rp 72.000",
      accent: VELOLYNX_LIGHT.success,
    },
    {
      name: "CALISTA SET",
      barcode: "19KLD",
      stock: "210 pcs",
      hpp: "Rp 98.000",
      accent: VELOLYNX_LIGHT.cyan,
    },
  ].map((item) => (
    <div
      key={item.barcode}
      style={{
        width: "100%",
        height: "100%",
        borderRadius: 20,
        backgroundColor: VELOLYNX_LIGHT.surfaceRaised,
        border: `1.5px solid ${VELOLYNX_LIGHT.borderStrong}`,
        boxShadow: VELOLYNX_LIGHT.shadowRaised,
        padding: "20px 22px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span
          style={{
            padding: "4px 10px",
            borderRadius: 8,
            backgroundColor: VELOLYNX_LIGHT.surfaceInset,
            border: `1px solid ${VELOLYNX_LIGHT.border}`,
            fontFamily: MONO,
            fontSize: 12,
            fontWeight: 700,
            color: item.accent,
          }}
        >
          BARCODE: {item.barcode}
        </span>
        <span style={{ fontFamily: MONO, fontSize: 12.5, fontWeight: 700, color: VELOLYNX_LIGHT.textMuted }}>
          {item.stock}
        </span>
      </div>
      <div style={{ fontFamily: DISPLAY, fontSize: 24, fontWeight: 800, color: VELOLYNX_LIGHT.text }}>
        {item.name}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "10px 14px",
          borderRadius: 12,
          backgroundColor: VELOLYNX_LIGHT.surfaceInset,
          border: `1px solid ${VELOLYNX_LIGHT.border}`,
          boxShadow: VELOLYNX_LIGHT.shadowInset,
        }}
      >
        <span style={{ fontSize: 12.5, fontWeight: 600, color: VELOLYNX_LIGHT.textMuted }}>HPP Valuasi Gudang</span>
        <span style={{ fontFamily: MONO, fontSize: 17, fontWeight: 700, color: VELOLYNX_LIGHT.text }}>
          {item.hpp}
        </span>
      </div>
    </div>
  ));

  return (
    <AbsoluteFill>
      <StudioStageBackdrop variant="velolynx-light" />

      <CornerModeSpec
        flags={["--context", "--glass_tabs", "--slide_animation", "--stacking_content", "--dock_magnify"]}
        aspect={aspect}
        lightSurface
        durationFrames={W.durationInFrames}
      />

      <CinematicKineticText
        show
        showContextLead={false}
        lightSurface
        scaleFactor={0.72}
        fontSans={DISPLAY}
        beats={[
          {
            id: "s09-context",
            startFrame: 4,
            endFrame: Math.max(36, W.durationInFrames - 6),
            line1: isEn ? "Responsive tabs & dock." : "Navigasi & dock responsif.",
            line2Accent: isEn ? "Sharp on daylight UI." : "Tajam di tema terang.",
            accent: "cyan",
            portraitZone: "top-hook",
            landscapeZone: "top-left",
            landscapeAlign: "left",
          },
        ]}
      />

      {/* Authentic 1:1 Light Mode (:root) Velolynx Katalog & Navigasi Workspace */}
      <div
        style={{
          position: "absolute",
          top: isPortrait ? 290 : 222,
          left: isPortrait ? 36 : 72,
          right: isPortrait ? 36 : 72,
          bottom: isPortrait ? 52 : 44,
          borderRadius: 28,
          backgroundColor: VELOLYNX_LIGHT.surfaceBase,
          border: `1.5px solid ${VELOLYNX_LIGHT.borderStrong}`,
          boxShadow: VELOLYNX_LIGHT.shadowFloating,
          overflow: "hidden",
          opacity: shellIn,
          transform: `translate3d(0, ${(1 - shellIn) * 16}px, 0)`,
        }}
      >
        <VelolynxDesktopTopbar
          theme="light"
          pageTitle="Katalog & Navigasi Modul"
          hasSidebar={false}
          privacyMode="censored"
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            padding: isPortrait ? "92px 28px 34px" : "92px 46px 34px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-evenly",
            gap: isPortrait ? 24 : 22,
            boxSizing: "border-box",
          }}
        >
          <RefractiveGlassTabs
            tabs={[
              { id: "all", label: "Semua Gudang" },
              { id: "sku", label: "Master SKU" },
              { id: "map", label: "Mapping MP" },
            ]}
            switchFrames={[tabCue, stackCue + 10]}
            transitionFrames={16}
            curve="ease-bicubic"
            tabWidth={isPortrait ? 215 : 215}
            tabHeight={50}
            trackBg={VELOLYNX_LIGHT.surfaceInset}
            lensBg={VELOLYNX_LIGHT.surfaceRaised}
            accentColor={VELOLYNX_LIGHT.primary}
            activeTextColor={VELOLYNX_LIGHT.text}
            mutedTextColor={VELOLYNX_LIGHT.textMuted}
            fontFamily={SANS}
          />

          <div
            style={{
              width: "100%",
              maxWidth: isPortrait ? 880 : 1240,
              display: "grid",
              gridTemplateColumns: isPortrait ? "1fr" : "1fr 1fr",
              gap: isPortrait ? 48 : 34,
              alignItems: "center",
            }}
          >
            <SlideFocusDeck
              slides={skuCards}
              switchFrames={[tabCue + 10, stackCue + 16]}
              direction="left"
              fStop={2.4}
              width="100%"
              height={isPortrait ? 265 : 265}
              borderRadius={20}
            />

            <StackingProductDeck
              cards={skuCards}
              switchFrames={[stackCue, stackCue + 36]}
              fStop={2.6}
              maxVisibleBehind={2}
              stackOffsetY={20}
              preserveBrightness
              width="100%"
              height={isPortrait ? 285 : 265}
            />
          </div>

          <TactileGravityDock
            items={[
              { id: "dash", label: "Dashboard", accentColor: VELOLYNX_LIGHT.primary, icon: <IconGrid size={22} color={VELOLYNX_LIGHT.primary} /> },
              { id: "inv", label: "Inventory", accentColor: VELOLYNX_LIGHT.cyan, icon: <IconBox size={22} color={VELOLYNX_LIGHT.cyan} /> },
              { id: "mp", label: "Marketplace", accentColor: VELOLYNX_LIGHT.success, icon: <IconStore size={22} color={VELOLYNX_LIGHT.success} /> },
              { id: "fin", label: "Finance", accentColor: VELOLYNX_LIGHT.violet, icon: <IconWallet size={22} color={VELOLYNX_LIGHT.violet} /> },
              { id: "bell", label: "Alerts", accentColor: VELOLYNX_LIGHT.warning, icon: <IconBell size={22} color={VELOLYNX_LIGHT.warning} /> },
            ]}
            sweepStartFrame={Math.max(12, dockCue - 28)}
            sweepDurationFrames={64}
            itemSize={52}
            maxBoostPx={20}
            gap={14}
            shellBg={VELOLYNX_LIGHT.surfaceRaised}
            shellBorderColor={VELOLYNX_LIGHT.borderStrong}
          />
        </div>
      </div>

      <SpatialModePin
        x={isPortrait ? 680 : 1180}
        y={isPortrait ? 555 : 382}
        dx={isPortrait ? 36 : 44}
        dy={isPortrait ? -46 : -36}
        label="--glass_tabs"
        lightSurface
        startFrame={tabCue}
        durationFrames={W.durationInFrames}
      />

      <SpatialModePin
        x={isPortrait ? 320 : 520}
        y={isPortrait ? 785 : 540}
        dx={40}
        dy={-44}
        label="--slide_animation"
        lightSurface
        startFrame={tabCue + 10}
        durationFrames={W.durationInFrames}
      />

      <SpatialModePin
        x={isPortrait ? 650 : 1420}
        y={isPortrait ? 1110 : 540}
        dx={-38}
        dy={-44}
        label="--stacking_content"
        lightSurface
        startFrame={stackCue}
        durationFrames={W.durationInFrames}
      />

      <SpatialModePin
        x={isPortrait ? 640 : 1080}
        y={isPortrait ? 1575 : 930}
        dx={isPortrait ? 34 : 40}
        dy={isPortrait ? -52 : -48}
        label="--dock_magnify"
        lightSurface
        startFrame={Math.max(24, dockCue - 10)}
        durationFrames={W.durationInFrames}
      />
    </AbsoluteFill>
  );
};

export const S10_CarouselFanAndGlobe: React.FC<{ aspect: ShowcaseAspect; lang?: ShowcaseLang }> = ({
  aspect,
  lang = "id",
}) => {
  const isPortrait = aspect === "portrait";
  const isEn = lang === "en";
  const W = getSceneWindow("S10_CarouselFanAndGlobe", lang);
  const fanCue = Math.min(localCue(W, "fan", 26), Math.round(W.durationInFrames * 0.32));
  const orbitCue = Math.min(localCue(W, "orbit", 66), Math.max(48, W.durationInFrames - 36));

  const ringItems = [
    {
      id: "r1",
      title: "Inventory SKU",
      subtitle: isEn ? "Barcode 82EBS · Rack B2" : "Barcode 82EBS · Rak B2",
      val: isEn ? "186 Variants" : "186 Varian",
    },
    {
      id: "r2",
      title: "Escrow Shopee",
      subtitle: isEn ? "Official API sync" : "Rekonsiliasi API resmi",
      val: isEn ? "100% Matched" : "Rp 48,7 Jt",
    },
    {
      id: "r3",
      title: isEn ? "HPP Valuation" : "Valuasi HPP",
      subtitle: isEn ? "Isolated production cost" : "Isolasi biaya produksi",
      val: "Rp 64.500",
    },
    {
      id: "r4",
      title: "Multi-Tenant",
      subtitle: isEn ? "Isolated schema per store" : "Skema terisolasi per toko",
      val: isEn ? "100% Isolated" : "100% Aman",
    },
  ].map((card) => ({
    id: card.id,
    title: card.title,
    content: (
      <div style={{ padding: 20, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", boxSizing: "border-box" }}>
        <div>
          <div style={{ fontFamily: DISPLAY, fontSize: 18, fontWeight: 800, color: T.text }}>{card.title}</div>
          <div style={{ fontSize: 12.5, color: T.textMuted, marginTop: 4 }}>{card.subtitle}</div>
        </div>
        <div style={{ fontFamily: MONO, fontSize: 18, fontWeight: 700, color: T.cyan }}>{card.val}</div>
      </div>
    ),
  }));

  return (
    <AbsoluteFill>
      <StudioStageBackdrop variant="deep-space" />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: 0.72,
          pointerEvents: "none",
        }}
      >
        <ParticleGlobeStage
          size={isPortrait ? 520 : 540}
          pointCount={180}
          speedDegPerFrame={0.5}
          tiltXDeg={18}
          dotColor={T.cyan}
          highlightColor={T.violet}
          showRings
        />
      </div>

      <CornerModeSpec
        flags={["--carousel_3d", "--arc_fan=fan", "--3D_galery_motion", "--particle_globe", "--border_beam"]}
        aspect={aspect}
        durationFrames={W.durationInFrames}
      />

      <AbsoluteFill
        style={{
          padding: isPortrait ? "136px 36px 96px" : "80px 58px 64px",
          display: "grid",
          gridTemplateColumns: isPortrait ? "1fr" : "1fr 1fr",
          gap: isPortrait ? 20 : 28,
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
          <ArcFanShowcase
            items={ringItems}
            variant="fan"
            switchFrames={[16, fanCue, orbitCue]}
            cardWidth={isPortrait ? 210 : 210}
            cardHeight={isPortrait ? 245 : 265}
            accentColor={T.cyan}
            surfaceBg={T.surfaceRaised}
            borderColor={T.border}
            textColor={T.text}
            fontFamily={SANS}
            width={isPortrait ? 860 : 720}
            height={isPortrait ? 330 : 350}
          />

          <BorderBeamCard
            width={isPortrait ? 660 : 540}
            padding="14px 20px"
            borderRadius={16}
            startFrame={10}
            beamColor={T.cyan}
            secondaryBeamColor={T.primary}
            surfaceBg={T.surfaceRaised}
            baseBorderColor={T.border}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: DISPLAY, fontSize: 16, fontWeight: 700, color: T.text }}>
                Orbiting Perimeter Beam
              </span>
              <span style={{ fontFamily: MONO, fontSize: 12.5, color: T.cyan }}>
                fill=&quot;none&quot; · maskComposite: exclude
              </span>
            </div>
          </BorderBeamCard>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
          <Carousel3DRing
            items={ringItems}
            radius={isPortrait ? 235 : 240}
            cardWidth={isPortrait ? 185 : 190}
            cardHeight={isPortrait ? 215 : 225}
            speedDegPerFrame={0.85}
            fStop={3.2}
            width={isPortrait ? 880 : 740}
            height={isPortrait ? 280 : 285}
            surfaceBg={T.surfaceRaised}
            borderColor={T.border}
            accentColor={T.primarySoft}
          />

          <Gallery3DMotion
            width={isPortrait ? 860 : 720}
            height={isPortrait ? 255 : 240}
            cardWidth={150}
            orbitRadiusX={230}
            orbitRadiusY={76}
            explodeFrame={12}
            fStop={2.4}
            surfaceBg={T.surfaceRaised}
            borderColor={T.border}
            fontFamily={SANS}
            centerContent={<CodeToMotionLogo size={68} />}
            features={[
              { id: "g1", label: "Inventory", accentColor: T.cyan, icon: <IconBox size={18} color={T.cyan} /> },
              { id: "g2", label: "Marketplace", accentColor: T.shopee, icon: <IconStore size={18} color={T.shopee} /> },
              { id: "g3", label: isEn ? "Finance" : "Keuangan", accentColor: T.success, icon: <IconWallet size={18} color={T.success} /> },
            ]}
          />
        </div>
      </AbsoluteFill>

      <SpatialModePin
        x={isPortrait ? 310 : 480}
        y={isPortrait ? 320 : 270}
        dx={42}
        dy={-46}
        label="--arc_fan · --border_beam"
        startFrame={fanCue}
        durationFrames={W.durationInFrames}
      />

      <SpatialModePin
        x={isPortrait ? 620 : 1220}
        y={isPortrait ? 1140 : 270}
        dx={40}
        dy={-44}
        label="--carousel_3d · --particle_globe"
        startFrame={orbitCue - 24}
        durationFrames={W.durationInFrames}
      />

      <SpatialModePin
        x={isPortrait ? 540 : 1380}
        y={isPortrait ? 1560 : 790}
        dx={-34}
        dy={46}
        label="--3D_galery_motion"
        startFrame={orbitCue}
        durationFrames={W.durationInFrames}
      />
    </AbsoluteFill>
  );
};

export const S11_Mobile3DSwipesAndGpu: React.FC<{ aspect: ShowcaseAspect; lang?: ShowcaseLang }> = ({
  aspect,
  lang = "id",
}) => {
  const frame = useCurrentFrame();
  const isPortrait = aspect === "portrait";
  const isEn = lang === "en";
  const W = getSceneWindow("S11_Mobile3DSwipesAndGpu", lang);
  const durationSecLabel = Math.round(
    (isEn ? TOTAL_FRAMES_EN : TOTAL_FRAMES) / Math.max(1, isEn ? FPS_EN : FPS),
  );

  const swipeCue = Math.min(localCue(W, "swipe", 30), Math.round(W.durationInFrames * 0.34));
  const tapBtnCue = Math.min(localCue(W, "tapBtn", 72), Math.max(58, W.durationInFrames - 34));
  const useButtonMode = frame >= tapBtnCue - 12;

  const angleY = Math.sin(frame * 0.032) * 14 * (frame < swipeCue ? 1 : 0.35);

  const panels = [
    {
      id: "ring",
      label: "Ringkasan",
      buttonLabel: "Ringkasan",
      accentColor: T.primary,
      content: <VelolynxRealMobile screen="dashboard" privacyMode="censored" activeDockIndex={0} extraBottomPad={44} />,
    },
    {
      id: "sku",
      label: "Katalog",
      buttonLabel: "Katalog",
      accentColor: T.cyan,
      content: <VelolynxRealMobile screen="inventory" privacyMode="censored" activeDockIndex={1} extraBottomPad={44} countFrom={0} />,
    },
    {
      id: "mp",
      label: "Finance",
      buttonLabel: "Finance",
      accentColor: T.success,
      content: <VelolynxRealMobile screen="finance" privacyMode="censored" activeDockIndex={2} extraBottomPad={44} countFrom={0} />,
    },
  ];

  return (
    <AbsoluteFill>
      <StudioStageBackdrop variant="obsidian" accent={T.primary} />

      <CornerModeSpec
        flags={["--portrait", "--landscape", "--swipe_action", "--swipe_use_button", "--hardware_gpu", "--auto_cleanup", `--duration=${durationSecLabel}s`]}
        aspect={aspect}
        durationFrames={W.durationInFrames}
      />

      {/* Mobile3DMockup MUST live inside full-viewport AbsoluteFill so ThreeCanvas & OLED glass stay pixel-locked */}
      <Mobile3DMockup
        width={isPortrait ? 380 : 330}
        translateX={isPortrait ? 0 : -430}
        translateY={isPortrait ? -245 : 14}
        rotateX={3}
        rotateY={angleY}
        rotateZ={0}
        accentColor={T.primary}
        screenBg={T.surfaceBase}
        fontFamily={SANS}
      >
        <MobileContextSwitcher
          mode={useButtonMode ? "swipe_use_button" : "swipe_action"}
          panels={panels}
          switchFrames={[swipeCue, tapBtnCue]}
          transitionFrames={18}
          motionCurve="smooth-cinematic"
          touchEffects={["tactile_touch", "water_ripple"]}
          accentColor={T.primary}
          surfaceBg={T.surfaceRaised}
          borderColor={T.border}
          bleedFullScreen
          switcherBottomOffset={82}
          height="100%"
          fontFamily={SANS}
        />
      </Mobile3DMockup>

      {/* Clean Local GPU + Zero-Bloat Cleanup Card */}
      <div
        style={{
          position: "absolute",
          ...(isPortrait
            ? { left: 48, right: 48, bottom: 92 }
            : { right: 92, top: "50%", transform: "translateY(-50%)", width: 780 }),
          borderRadius: 22,
          backgroundColor: T.surfaceRaised,
          border: `1px solid ${T.border}`,
          boxShadow: T.shadowRaised,
          padding: isPortrait ? "24px 26px" : "30px 34px",
          display: "flex",
          flexDirection: "column",
          gap: 16,
          zIndex: 18,
        }}
      >
        <div style={{ fontFamily: DISPLAY, fontSize: isPortrait ? 24 : 28, fontWeight: 800, color: T.text }}>
          {isEn ? "Local GPU Render & Zero Residue" : "Render Lokal GPU & Bebas Residu"}
        </div>
        <div style={{ fontSize: 14.5, color: T.textMuted, lineHeight: 1.55 }}>
          {isEn
            ? "16:9 and 9:16 compositions render locally with ANGLE GPU acceleration and zero cloud quota burn, followed by automatic temp cache cleanup."
            : "Komposisi 16:9 dan 9:16 dirender lokal dengan akselerasi GPU ANGLE tanpa membakar kuota cloud, lalu cache sementara dibersihkan otomatis."}
        </div>

        <div
          style={{
            padding: "14px 16px",
            borderRadius: 14,
            backgroundColor: T.surfaceInset,
            boxShadow: T.shadowInset,
            fontFamily: MONO,
            fontSize: 12.5,
            display: "flex",
            flexDirection: "column",
            gap: 6,
          }}
        >
          <div style={{ color: T.cyan }}>uv run render_director.py render --mode auto</div>
          <div style={{ color: T.success }}>--hardware_gpu + --auto_cleanup + --duration={durationSecLabel}s</div>
          <div style={{ color: T.textMuted }}>Output: 1920x1080 &amp; 1080x1920 · 30 fps · H.264 + AAC</div>
        </div>
      </div>

      <SpatialModePin
        x={isPortrait ? 540 : 530}
        y={isPortrait ? 275 : 220}
        dx={46}
        dy={-46}
        label="--portrait · --landscape · Mobile3DMockup"
        startFrame={16}
        durationFrames={W.durationInFrames}
      />

      <SpatialModePin
        x={isPortrait ? 690 : 660}
        y={isPortrait ? 1005 : 735}
        dx={38}
        dy={32}
        label={useButtonMode ? "--swipe_use_button" : "--swipe_action"}
        startFrame={swipeCue}
        durationFrames={W.durationInFrames}
      />

      <SpatialModePin
        x={isPortrait ? 640 : 1380}
        y={isPortrait ? 1580 : 390}
        dx={-30}
        dy={-48}
        label="--hardware_gpu + --auto_cleanup + --duration"
        startFrame={tapBtnCue - 16}
        durationFrames={W.durationInFrames}
      />
    </AbsoluteFill>
  );
};

export const S12_BetaOutroAndCta: React.FC<{ aspect: ShowcaseAspect; lang?: ShowcaseLang }> = ({
  aspect,
  lang = "id",
}) => {
  const W = getSceneWindow("S12_BetaOutroAndCta", lang);
  const pressCue = Math.min(localCue(W, "press", 68), Math.max(54, W.durationInFrames - 44));

  return (
    <AbsoluteFill>
      <StudioStageBackdrop variant="editorial-spotlight" accent={T.primary} />
      <CornerModeSpec
        flags={["--mode=local|github", "--reuse_remotion"]}
        aspect={aspect}
        durationFrames={W.durationInFrames}
      />
      <S10LogoAndCtaOutro aspect={aspect} pressFrame={pressCue} lang={lang} />
    </AbsoluteFill>
  );
};
