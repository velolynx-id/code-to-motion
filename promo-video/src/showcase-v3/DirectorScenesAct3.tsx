import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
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
import { VelolynxRealMobile } from "../ui/VelolynxRealMobile";
import { IconBell, IconBox, IconGrid, IconStore, IconWallet } from "../ui/icons";
import { CornerModeSpec, SpatialModePin, StudioStageBackdrop } from "./RealCaseChrome";
import { S10LogoAndCtaOutro } from "./S10LogoAndCtaOutro";
import {
  DISPLAY,
  getSceneWindow,
  localCue,
  MONO,
  SANS,
  type ShowcaseAspect,
  T,
  VELOLYNX_LIGHT,
} from "./theme";

export const S09_NavigationTabsAndDock: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  const isPortrait = aspect === "portrait";
  const W = getSceneWindow("S09_NavigationTabsAndDock");

  const tabCue = localCue(W, "tab", 28);
  const stackCue = localCue(W, "stack", 68);
  const dockCue = localCue(W, "dock", 108);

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
        border: `1px solid ${VELOLYNX_LIGHT.border}`,
        boxShadow: VELOLYNX_LIGHT.shadowRaised,
        padding: "22px 24px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: MONO, fontSize: 12.5, fontWeight: 700, color: item.accent }}>
          BARCODE: {item.barcode}
        </span>
        <span style={{ fontFamily: MONO, fontSize: 12.5, color: VELOLYNX_LIGHT.textMuted }}>
          {item.stock}
        </span>
      </div>
      <div style={{ fontFamily: DISPLAY, fontSize: 24, fontWeight: 800, color: VELOLYNX_LIGHT.text }}>
        {item.name}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingTop: 12, borderTop: `1px solid ${VELOLYNX_LIGHT.border}` }}>
        <span style={{ fontSize: 12.5, color: VELOLYNX_LIGHT.textMuted }}>HPP Valuasi Gudang</span>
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
        flags={["--glass_tabs", "--slide_animation", "--stacking_content", "--dock_magnify"]}
        aspect={aspect}
        lightSurface
        durationFrames={W.durationInFrames}
      />

      <AbsoluteFill
        style={{
          padding: isPortrait ? "128px 42px 92px" : "84px 72px 64px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          gap: isPortrait ? 24 : 26,
        }}
      >
        <RefractiveGlassTabs
          tabs={[
            { id: "all", label: "Semua Gudang" },
            { id: "sku", label: "Master SKU" },
            { id: "map", label: "Mapping MP" },
          ]}
          switchFrames={[tabCue, stackCue + 12]}
          transitionFrames={18}
          curve="ease-bicubic"
          tabWidth={isPortrait ? 190 : 210}
          tabHeight={48}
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
            maxWidth: isPortrait ? 880 : 1200,
            display: "grid",
            gridTemplateColumns: isPortrait ? "1fr" : "1fr 1fr",
            gap: isPortrait ? 24 : 36,
            alignItems: "center",
          }}
        >
          <SlideFocusDeck
            slides={skuCards}
            switchFrames={[tabCue + 14, stackCue + 20]}
            direction="left"
            fStop={2.4}
            width="100%"
            height={isPortrait ? 210 : 250}
            borderRadius={20}
          />

          <StackingProductDeck
            cards={skuCards}
            switchFrames={[stackCue, stackCue + 46]}
            fStop={2.6}
            maxVisibleBehind={2}
            stackOffsetY={20}
            width="100%"
            height={isPortrait ? 255 : 275}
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
          sweepStartFrame={Math.max(18, dockCue - 42)}
          sweepDurationFrames={84}
          itemSize={52}
          maxBoostPx={20}
          gap={14}
          shellBg={VELOLYNX_LIGHT.surfaceRaised}
          shellBorderColor={VELOLYNX_LIGHT.borderStrong}
        />
      </AbsoluteFill>

      <SpatialModePin
        x={isPortrait ? 540 : 1165}
        y={isPortrait ? 190 : 108}
        dx={isPortrait ? 40 : 48}
        dy={isPortrait ? 54 : 26}
        label="--glass_tabs"
        lightSurface
        startFrame={tabCue}
        durationFrames={W.durationInFrames}
      />

      <SpatialModePin
        x={isPortrait ? 310 : 520}
        y={isPortrait ? 700 : 416}
        dx={40}
        dy={-46}
        label="--slide_animation"
        lightSurface
        startFrame={tabCue + 12}
        durationFrames={W.durationInFrames}
      />

      <SpatialModePin
        x={isPortrait ? 650 : 1420}
        y={isPortrait ? 1160 : 408}
        dx={-38}
        dy={-46}
        label="--stacking_content"
        lightSurface
        startFrame={stackCue}
        durationFrames={W.durationInFrames}
      />

      <SpatialModePin
        x={isPortrait ? 560 : 1080}
        y={isPortrait ? 1740 : 930}
        dx={40}
        dy={-52}
        label="--dock_magnify"
        lightSurface
        startFrame={dockCue - 12}
        durationFrames={W.durationInFrames}
      />
    </AbsoluteFill>
  );
};

export const S10_CarouselFanAndGlobe: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  const isPortrait = aspect === "portrait";
  const W = getSceneWindow("S10_CarouselFanAndGlobe");
  const fanCue = localCue(W, "fan", 36);
  const orbitCue = localCue(W, "orbit", 88);

  const ringItems = [
    { id: "r1", title: "Inventory SKU", subtitle: "Barcode 82EBS · Rak B2", val: "186 Varian" },
    { id: "r2", title: "Escrow Shopee", subtitle: "Rekonsiliasi API resmi", val: "Rp 48,7 Jt" },
    { id: "r3", title: "Valuasi HPP", subtitle: "Isolasi biaya produksi", val: "Rp 64.500" },
    { id: "r4", title: "Multi-Tenant", subtitle: "Skema terisolasi per toko", val: "100% Aman" },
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
              { id: "g3", label: "Keuangan", accentColor: T.success, icon: <IconWallet size={18} color={T.success} /> },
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

export const S11_Mobile3DSwipesAndGpu: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  const frame = useCurrentFrame();
  const isPortrait = aspect === "portrait";
  const W = getSceneWindow("S11_Mobile3DSwipesAndGpu");

  const swipeCue = localCue(W, "swipe", 40);
  const tapBtnCue = localCue(W, "tapBtn", 94);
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
        flags={["--portrait", "--landscape", "--swipe_action", "--swipe_use_button", "--hardware_gpu", "--auto_cleanup", "--duration=75s"]}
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
          Render Lokal GPU &amp; Bebas Residu
        </div>
        <div style={{ fontSize: 14.5, color: T.textMuted, lineHeight: 1.55 }}>
          Komposisi 16:9 dan 9:16 dirender lokal dengan akselerasi GPU ANGLE tanpa membakar kuota cloud, lalu cache sementara dibersihkan otomatis.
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
          <div style={{ color: T.success }}>--hardware_gpu + --auto_cleanup + --duration=75s</div>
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

export const S12_BetaOutroAndCta: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  const W = getSceneWindow("S12_BetaOutroAndCta");
  const pressCue = localCue(W, "press", 92);

  return (
    <AbsoluteFill>
      <StudioStageBackdrop variant="editorial-spotlight" accent={T.primary} />
      <CornerModeSpec
        flags={["--mode=local|github", "--reuse_remotion"]}
        aspect={aspect}
        durationFrames={W.durationInFrames}
      />
      <S10LogoAndCtaOutro aspect={aspect} pressFrame={pressCue} />
    </AbsoluteFill>
  );
};
