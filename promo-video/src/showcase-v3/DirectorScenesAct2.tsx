import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinematicKineticText } from "../components/CinematicKineticText";
import { CursorSpotOverlay } from "../components/CursorSpotOverlay";
import {
  DetentBottomSheet,
  MacroZoomPopupStage,
  MorphStateButton,
  ProgressiveEdgeBlur,
  StackedPopupDeck,
} from "../components/MotionShowcasePrimitives";
import { ScrollPopupSelect } from "../components/ScrollPopupSelect";
import { TouchEffectSurface } from "../components/TouchEffectSurface";
import { FocusCard3D, UnifiedPageCamera } from "../components/UnifiedPageCamera";
import { VelolynxDesktopTopbar } from "../ui/VelolynxRealChrome";
import { VelolynxRealInventory, VelolynxRealMapping } from "../ui/VelolynxRealSubpages";
import { CornerModeSpec, LiveAppViewport, SpatialModePin, StudioStageBackdrop } from "./RealCaseChrome";
import {
  clamp,
  DISPLAY,
  getSceneWindow,
  localCue,
  MONO,
  NEU_BTN_PRIMARY,
  SANS,
  type ShowcaseAspect,
  type ShowcaseLang,
  T,
  VELOLYNX_LIGHT,
} from "./theme";

export const S05_InventoryMacroToolbarClick: React.FC<{ aspect: ShowcaseAspect; lang?: ShowcaseLang }> = ({
  aspect,
  lang = "id",
}) => {
  const frame = useCurrentFrame();
  const isPortrait = aspect === "portrait";
  const isEn = lang === "en";
  const W = getSceneWindow("S05_InventoryMacroToolbarClick", lang);

  const openDropCue = Math.min(localCue(W, "openDrop", 24), 28);
  const lockDropCue = Math.min(localCue(W, "lockDrop", 46), 56);
  const clickCue = Math.min(localCue(W, "click", 82), Math.max(66, W.durationInFrames - 32));

  const settleScale = isPortrait ? 1.34 : 1.56;
  const settledX = Math.round(-settleScale * (isPortrait ? 92 : 76));
  const settledY = Math.round(settleScale * 88);

  // Move camera smoothly from angled catalog overview onto the Search & Actions Bar
  const keyframes = [
    {
      frame: 0,
      x: isPortrait ? -20 : 0,
      y: isPortrait ? 40 : 22,
      scale: isPortrait ? 0.78 : 1.04,
      rotateX: 11,
      rotateY: -9,
      rotateZ: -1.4,
    },
    {
      frame: Math.max(48, clickCue - 24),
      x: settledX,
      y: settledY,
      scale: settleScale,
      rotateX: 3.5,
      rotateY: -2.2,
      rotateZ: 0,
    },
    {
      frame: W.durationInFrames - 1,
      x: settledX - 8,
      y: settledY + 6,
      scale: settleScale + 0.06,
      rotateX: 2.0,
      rotateY: 1.5,
      rotateZ: 0,
    },
  ];

  // Exact settled screen coordinates for SpatialModePins after camera zoom completes
  const dropPinX = isPortrait ? 570 : 1040;
  const dropPinY = isPortrait ? 1025 : 552;
  const btnPinX = isPortrait ? 810 : 1352;
  const btnPinY = isPortrait ? 1025 : 552;

  return (
    <AbsoluteFill>
      <StudioStageBackdrop variant="obsidian" accent={T.primary} />

      <UnifiedPageCamera
        keyframes={keyframes}
        canvasWidth={1440}
        canvasHeight={960}
        surfaceBase={T.surfaceBase}
        borderColor={T.border}
        fontFamily={SANS}
        motionCurve="smooth-cinematic"
        perceptualZoom
        fStop={1.8}
        fullBleedMacro
        tiltShiftDof={{ enabled: true, focalCenterY: 44, focalBandPct: 44 }}
      >
        <div style={{ position: "relative", width: 1440, minHeight: 960 }}>
          <VelolynxRealInventory
            activeSubNavHref="/inventory"
            beamAddButton={false}
            privacyMode="censored"
            warehouseFilterSlot={
              <div style={{ width: 220, flexShrink: 0, position: "relative", zIndex: 45 }}>
                <ScrollPopupSelect
                  label="Gudang Filter"
                  options={[
                    { value: "all", label: "Semua Gudang", hint: "3 lokasi" },
                    { value: "pusat", label: "Gudang Pusat JKT", hint: "142 SKU" },
                    { value: "sby", label: "Hub Surabaya", hint: "44 SKU" },
                    { value: "bdg", label: "Hub Bandung", hint: "28 SKU" },
                  ]}
                  selectedIndex={1}
                  openFrame={openDropCue}
                  lockFrame={lockDropCue}
                  closeFrame={clickCue - 12}
                  width={220}
                  accentColor={T.primary}
                  surfaceRaised={T.surfaceInset}
                  surfaceMenu="#151d2e"
                  borderColor={T.border}
                  fontSans={SANS}
                  fontMono={MONO}
                  motionCurve="smooth-cinematic"
                />
              </div>
            }
            addButtonSlot={
              <TouchEffectSurface
                effects={["highlighted_animated_prismatic_line", "tactile_touch"]}
                pressFrame={clickCue}
                borderRadius={9999}
                borderWidth={2}
                surfaceBg="#1d4ed8"
                accentColor="#60a5fa"
                baseShadow={NEU_BTN_PRIMARY.boxShadow}
                pressedShadow={NEU_BTN_PRIMARY.pressedShadow}
              >
                <div
                  style={{
                    padding: "9px 16px",
                    borderRadius: 9999,
                    background: NEU_BTN_PRIMARY.background,
                    border: NEU_BTN_PRIMARY.border,
                    color: "#ffffff",
                    fontSize: 12,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    whiteSpace: "nowrap",
                  }}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6">
                    <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                  </svg>
                  <span>Tambah Produk</span>
                </div>
              </TouchEffectSurface>
            }
          />

          <CursorSpotOverlay
            motionCurve="smooth-cinematic"
            effect="tactile_touch"
            spotRadius={52}
            spotColor="rgba(59, 130, 246, 0.16)"
            accentColor="#60a5fa"
            cursorSize={26}
            waypoints={[
              { frame: Math.max(0, openDropCue - 14), x: 560, y: 448 },
              { frame: openDropCue, x: 745, y: 448, click: true },
              { frame: lockDropCue, x: 745, y: 525, click: true },
              { frame: clickCue, x: 1035, y: 448, click: true },
              { frame: W.durationInFrames - 1, x: 1035, y: 448 },
            ]}
          />
        </div>
      </UnifiedPageCamera>

      <CornerModeSpec
        flags={["--tutorial", "--tilt_shift_macro", "--camera_angle=dutch-low", "--camera_movement=macro-frog-sweep", "--camera_zoom", "--lens_focus=f/1.8", "--smooth_camera"]}
        aspect={aspect}
        durationFrames={W.durationInFrames}
      />

      <SpatialModePin
        x={dropPinX}
        y={dropPinY}
        dx={isPortrait ? -42 : -36}
        dy={isPortrait ? -104 : -92}
        label="--scroll_pop_up"
        sublabel={isEn ? "Live dropdown in Search & Actions Bar" : "Dropdown asli di Search & Actions Bar"}
        startFrame={openDropCue + 8}
        durationFrames={clickCue + 12}
      />

      <SpatialModePin
        x={isPortrait ? 850 : btnPinX}
        y={isPortrait ? 1052 : btnPinY}
        dx={isPortrait ? -24 : 44}
        dy={isPortrait ? 278 : -88}
        label="--outline_beam + --highlighted_animated_prismatic_line"
        sublabel="--cursor_spot · --touch_mode_effect · --tactile_touch"
        startFrame={Math.max(40, clickCue - 32)}
        durationFrames={W.durationInFrames}
      />

      {frame >= 0 ? null : null}
    </AbsoluteFill>
  );
};

export const S06_MacroPopupAndHighlightMatrix: React.FC<{ aspect: ShowcaseAspect; lang?: ShowcaseLang }> = ({
  aspect,
  lang = "id",
}) => {
  const frame = useCurrentFrame();
  const isPortrait = aspect === "portrait";
  const isEn = lang === "en";
  const W = getSceneWindow("S06_MacroPopupAndHighlightMatrix", lang);

  const popupCue = Math.min(localCue(W, "popup", 44), Math.round(W.durationInFrames * 0.40));
  const tapCue = Math.min(localCue(W, "tap", 82), Math.max(62, W.durationInFrames - 32));
  const confirmIn = interpolate(frame, [tapCue + 8, tapCue + 24], [0, 1], clamp);

  return (
    <AbsoluteFill>
      <StudioStageBackdrop variant="obsidian" accent={T.violet} />

      <MacroZoomPopupStage
        popupVariant="center-card"
        zoomStartFrame={Math.max(24, popupCue - 24)}
        zoomDuration={38}
        popupEnterFrame={popupCue}
        startScale={isPortrait ? 0.92 : 1.06}
        peakScale={isPortrait ? 1.44 : 1.56}
        focusX={-40}
        focusY={-30}
        fStop={1.8}
        motionCurve="smooth-cinematic"
        canvasWidth={1440}
        canvasHeight={960}
        background={T.surfaceBase}
        popup={
          <FocusCard3D
            enterFrame={popupCue}
            blurOutFrame={W.durationInFrames + 30}
            width={isPortrait ? 860 : 620}
            surfaceBg={T.surfaceRaised}
            rotateX={3}
            rotateY={-4}
            rotateZ={0}
            accentBorder={T.primarySoft}
            glowColor="rgba(59, 130, 246, 0.16)"
            annotationLabel={isEn ? "Master SKU Sync" : "Sinkron Master SKU"}
            annotationAccent={T.cyan}
            annotationFontSize={12}
          >
            <div style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontFamily: DISPLAY, fontSize: 22, fontWeight: 800, color: T.text }}>
                    RUBELLE TOP · Varian Cream
                  </div>
                  <div style={{ fontFamily: MONO, fontSize: 13, color: T.cyan, marginTop: 4 }}>
                    BARCODE: 82EBS · Rak B2-04
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 12, color: T.textMuted }}>HPP Marketplace</div>
                  <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 700, color: T.success }}>
                    Rp 82.000
                  </div>
                </div>
              </div>

              <div
                style={{
                  padding: "12px 14px",
                  borderRadius: 12,
                  backgroundColor: T.surfaceInset,
                  boxShadow: T.shadowInset,
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 13,
                  color: T.textMuted,
                }}
              >
                <span>Status Pemetaan</span>
                <span style={{ fontWeight: 700, color: confirmIn > 0.5 ? T.success : T.text }}>
                  {confirmIn > 0.5 ? "Terhubung ke Master SKU" : "Menunggu Konfirmasi"}
                </span>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <TouchEffectSurface
                  effects={["pudding_touch", "water_ripple", "back_glow"]}
                  pressFrame={tapCue}
                  borderRadius={12}
                  borderWidth={1.8}
                  surfaceBg="#1d4ed8"
                  accentColor={T.cyan}
                  glowColor="rgba(56, 189, 248, 0.36)"
                  baseShadow={NEU_BTN_PRIMARY.boxShadow}
                  pressedShadow={NEU_BTN_PRIMARY.pressedShadow}
                >
                  <div
                    style={{
                      padding: "11px 22px",
                      borderRadius: 12,
                      background: NEU_BTN_PRIMARY.background,
                      border: NEU_BTN_PRIMARY.border,
                      color: "#ffffff",
                      fontFamily: SANS,
                      fontSize: 14,
                      fontWeight: 700,
                    }}
                  >
                    {confirmIn > 0.5 ? "Pemetaan Tersimpan" : "Terapkan ke Semua Varian"}
                  </div>
                </TouchEffectSurface>
              </div>
            </div>
          </FocusCard3D>
        }
      >
        <VelolynxRealMapping privacyMode="censored" />
      </MacroZoomPopupStage>

      <CornerModeSpec
        flags={["--highlight-inplace", "--highlight-popup", "--highlight-annotated", "--macro_popup=center-card"]}
        aspect={aspect}
        durationFrames={W.durationInFrames}
      />

      <SpatialModePin
        x={isPortrait ? 520 : 720}
        y={isPortrait ? 700 : 390}
        dx={isPortrait ? 40 : 48}
        dy={isPortrait ? -76 : -54}
        label="--highlight-inplace"
        sublabel={isEn ? "In-place focus before macro zoom" : "Sorotan langsung sebelum zoom"}
        startFrame={10}
        durationFrames={Math.max(40, popupCue - 6)}
      />

      <SpatialModePin
        x={isPortrait ? 770 : 1220}
        y={isPortrait ? 1038 : 648}
        dx={isPortrait ? -34 : 38}
        dy={isPortrait ? 108 : 44}
        label="--highlight-annotated + --macro_popup=center-card"
        sublabel="--pudding_touch · --water_ripple · --back_glow"
        startFrame={popupCue + 12}
        durationFrames={W.durationInFrames}
      />
    </AbsoluteFill>
  );
};

export const S07_DashboardCinemaAndCuts: React.FC<{ aspect: ShowcaseAspect; lang?: ShowcaseLang }> = ({
  aspect,
  lang = "id",
}) => {
  const isPortrait = aspect === "portrait";
  const isEn = lang === "en";
  const W = getSceneWindow("S07_DashboardCinemaAndCuts", lang);

  return (
    <AbsoluteFill>
      <StudioStageBackdrop variant="obsidian" accent={T.primary} />

      <LiveAppViewport
        aspect={aspect}
        durationFrames={W.durationInFrames}
        screen="dashboard"
        anglePreset="three-quarter"
        movement="orbit-arc"
        fStop={5.6}
        focalBandPct={80}
        baseScaleOverride={isPortrait ? 1.48 : 1.08}
        peakScaleOverride={isPortrait ? 1.62 : 1.18}
        focusX={isPortrait ? -40 : 0}
        focusY={isPortrait ? 24 : 44}
        privacyMode="censored"
        animateNumbersFrom={6}
        chartProgress={1}
        crosshairProgress={0.78}
      />

      <CornerModeSpec
        flags={["--cut_scene=mix", "--flat_focus", "--context", "--kinetic_scrim"]}
        aspect={aspect}
        durationFrames={W.durationInFrames}
      />

      <CinematicKineticText
        show
        showContextLead={false}
        scaleFactor={0.82}
        fontSans={DISPLAY}
        beats={[
          {
            id: "s07-context",
            startFrame: 6,
            endFrame: Math.max(40, W.durationInFrames - 6),
            line1: isEn ? "Instant visual context." : "Konteks langsung terbaca.",
            line2Accent: isEn ? "Zero subtitle clutter." : "Tanpa tumpukan subtitle.",
            accent: "cyan",
            portraitZone: "bottom-impact",
            landscapeZone: "bottom-left",
            landscapeAlign: "left",
          },
        ]}
      />

      <SpatialModePin
        x={isPortrait ? 540 : 560}
        y={isPortrait ? 1565 : 905}
        dx={isPortrait ? 28 : 48}
        dy={isPortrait ? -52 : -36}
        label="--context · --flat_focus · --cut_scene=mix"
        sublabel={isEn ? "Full f/5.6 focus + clean context lockup" : "Fokus penuh f/5.6 + judul konteks tanpa subtitle"}
        startFrame={16}
        durationFrames={W.durationInFrames}
      />
    </AbsoluteFill>
  );
};

export const S08_DaylightNeumorphicNotifications: React.FC<{ aspect: ShowcaseAspect; lang?: ShowcaseLang }> = ({
  aspect,
  lang = "id",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isPortrait = aspect === "portrait";
  const isEn = lang === "en";
  const W = getSceneWindow("S08_DaylightNeumorphicNotifications", lang);

  const expandCue = Math.min(localCue(W, "expand", 22), 26);
  const sheetCue = Math.min(localCue(W, "sheet", 56), Math.round(W.durationInFrames * 0.44));
  const morphCue = Math.min(localCue(W, "morph", 82), Math.max(66, W.durationInFrames - 44));

  const cardIn = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 18, stiffness: 155 },
  });

  const deckItems = [
    {
      id: "modal-ok",
      title: "Modal z-[9999] Lolos Audit",
      subtitle: "Zero clipping pada viewport 390px & desktop",
      metric: "Lolos",
      accentColor: VELOLYNX_LIGHT.success,
    },
    {
      id: "manifest",
      title: "Manifest Pengiriman #MP-408",
      subtitle: "Barcode 82EBS terpotong otomatis di WMS",
      metric: "24 unit",
      accentColor: VELOLYNX_LIGHT.primary,
    },
    {
      id: "stock-alert",
      title: "Stok Kritis MAURA BLOUSE (44MPS)",
      subtitle: "Tersisa 6 pcs di Rak B-02",
      metric: "Kritis",
      accentColor: VELOLYNX_LIGHT.danger,
    },
    {
      id: "escrow-sync",
      title: "Rekonsiliasi Escrow Selesai",
      subtitle: "Settlement sesuai payload API resmi",
      metric: "Rp 48,2 Jt",
      accentColor: VELOLYNX_LIGHT.cyan,
    },
  ];

  const feedScrollY = interpolate(frame, [expandCue + 18, W.durationInFrames - 12], [0, -24], {
    ...clamp,
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <AbsoluteFill>
      <StudioStageBackdrop variant="velolynx-light" />

      <CornerModeSpec
        flags={["--context", "--stacked_notifications", "--edge_blur", "--bottom_sheet=half", "--morph_button"]}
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
            id: "s08-context",
            startFrame: 4,
            endFrame: Math.max(36, W.durationInFrames - 6),
            line1: isEn ? "Crisp in Light Mode." : "Mode terang tetap presisi.",
            line2Accent: isEn ? "Defined borders & depth." : "Border & elevasi tegas.",
            accent: "primary",
            portraitZone: "top-hook",
            landscapeZone: "top-left",
            landscapeAlign: "left",
          },
        ]}
      />

      {/* Authentic 1:1 Light Mode (:root) Velolynx App Window */}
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
          opacity: cardIn,
          transform: `translate3d(0, ${(1 - cardIn) * 16}px, 0)`,
        }}
      >
        <VelolynxDesktopTopbar
          theme="light"
          pageTitle="Notifikasi & Valuasi HPP"
          hasSidebar={false}
          privacyMode="censored"
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            padding: isPortrait ? "84px 24px 24px" : "84px 28px 26px",
            display: "grid",
            gridTemplateColumns: isPortrait ? "1fr" : "1.08fr 0.92fr",
            gap: isPortrait ? 20 : 28,
            alignItems: "stretch",
            boxSizing: "border-box",
          }}
        >
          {/* Left/Top: Clipped White Card List with Crisp Border, Layered Shadow & Daylight ProgressiveEdgeBlur */}
          <div
            style={{
              position: "relative",
              height: isPortrait ? 680 : "100%",
              borderRadius: 24,
              backgroundColor: VELOLYNX_LIGHT.surfaceRaised,
              border: `1.5px solid ${VELOLYNX_LIGHT.border}`,
              boxShadow: VELOLYNX_LIGHT.shadowFloating,
              padding: "18px 22px 0",
              overflow: "hidden",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
              <span style={{ fontFamily: DISPLAY, fontSize: 15, fontWeight: 800, color: VELOLYNX_LIGHT.text }}>
                Log Operasional &amp; Audit Gudang
              </span>
              <span
                style={{
                  padding: "4px 10px",
                  borderRadius: 10,
                  backgroundColor: VELOLYNX_LIGHT.surfaceInset,
                  border: `1px solid ${VELOLYNX_LIGHT.border}`,
                  boxShadow: VELOLYNX_LIGHT.shadowInset,
                  fontFamily: MONO,
                  fontSize: 11,
                  fontWeight: 700,
                  color: VELOLYNX_LIGHT.textMuted,
                }}
              >
                4 Aktivitas
              </span>
            </div>

            <div style={{ position: "relative", flex: 1, overflow: "hidden" }}>
              <div style={{ transform: `translate3d(0, ${feedScrollY.toFixed(2)}px, 0)` }}>
                <StackedPopupDeck
                  items={deckItems}
                  expandFrame={expandCue}
                  itemHeight={84}
                  expandedGap={98}
                  collapsedGap={16}
                  width={isPortrait ? 860 : 810}
                  surfaceBg={VELOLYNX_LIGHT.surfaceRaised}
                  borderColor={VELOLYNX_LIGHT.borderStrong}
                  cardShadow={VELOLYNX_LIGHT.shadowRaised}
                  textColor={VELOLYNX_LIGHT.text}
                  mutedColor={VELOLYNX_LIGHT.textMuted}
                  fontFamily={SANS}
                  showLeftStripe={false}
                  showBadges={false}
                />
              </div>

              <ProgressiveEdgeBlur
                edge="bottom"
                height={112}
                layers={5}
                maxBlurPx={8}
                tint="rgba(255, 255, 255, 0.96)"
              />
            </div>
          </div>

          {/* Right/Bottom: 1:1 Light Mode DetentBottomSheet + MorphStateButton */}
          <DetentBottomSheet
            detents={["peek", "half", "full"]}
            switchFrames={[sheetCue, sheetCue + 36]}
            heightsPx={
              isPortrait
                ? { peek: 225, half: 390, full: 530 }
                : { peek: 225, half: 360, full: 490 }
            }
            sheetBg={VELOLYNX_LIGHT.surfaceRaised}
            borderColor={VELOLYNX_LIGHT.borderStrong}
            handleColor="#94a3b8"
            width="100%"
            height={isPortrait ? 720 : 695}
            style={{
              borderRadius: 24,
              backgroundColor: VELOLYNX_LIGHT.surfaceInset,
              border: `1.5px solid ${VELOLYNX_LIGHT.border}`,
              boxShadow: VELOLYNX_LIGHT.shadowInset,
            }}
            backgroundContent={
              <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontFamily: DISPLAY, fontSize: 17, fontWeight: 800, color: VELOLYNX_LIGHT.text }}>
                    Detail Varian Master SKU
                  </div>
                  <span style={{ fontFamily: MONO, fontSize: 12, fontWeight: 700, color: VELOLYNX_LIGHT.primary }}>
                    82EBS · 148 pcs
                  </span>
                </div>
                <div style={{ fontSize: 13, color: VELOLYNX_LIGHT.textMuted }}>
                  RUBELLE TOP pada Light Mode dengan garis tepi tegas dan bayangan elevasi berlapis.
                </div>
              </div>
            }
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 16, height: "100%", justifyContent: "space-between", paddingBottom: 16 }}>
              <div>
                <div style={{ fontFamily: DISPLAY, fontSize: 19, fontWeight: 800, color: VELOLYNX_LIGHT.text }}>
                  Konfigurasi HPP Gudang
                </div>
                <div style={{ fontSize: 13.5, color: VELOLYNX_LIGHT.textMuted, marginTop: 4 }}>
                  Terisolasi per skema tenant tanpa memengaruhi harga marketplace.
                </div>
                <div
                  style={{
                    marginTop: 14,
                    padding: "12px 16px",
                    borderRadius: 14,
                    backgroundColor: VELOLYNX_LIGHT.surfaceInset,
                    border: `1px solid ${VELOLYNX_LIGHT.border}`,
                    boxShadow: VELOLYNX_LIGHT.shadowInset,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span style={{ fontSize: 13, fontWeight: 600, color: VELOLYNX_LIGHT.textMuted }}>HPP Satuan</span>
                  <span style={{ fontFamily: MONO, fontSize: 16, fontWeight: 700, color: VELOLYNX_LIGHT.text }}>
                    Rp 64.500
                  </span>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <MorphStateButton
                  idleLabel="Simpan Perubahan"
                  loadingLabel="Menyimpan..."
                  successLabel="Tersimpan"
                  pressFrame={morphCue}
                  loadingFrames={24}
                  glowRing
                  borderRadius={12}
                  baseShadow={VELOLYNX_LIGHT.neuBtnShadow}
                  accentColor={VELOLYNX_LIGHT.primary}
                  successColor={VELOLYNX_LIGHT.success}
                  surfaceBg={VELOLYNX_LIGHT.surfaceRaised}
                  textColor={VELOLYNX_LIGHT.text}
                  fontFamily={SANS}
                  width={230}
                  height={46}
                  style={{ border: VELOLYNX_LIGHT.neuBtnBorder }}
                />
              </div>
            </div>
          </DetentBottomSheet>
        </div>
      </div>

      <SpatialModePin
        x={isPortrait ? 540 : 430}
        y={isPortrait ? 858 : 420}
        dx={isPortrait ? 34 : 42}
        dy={isPortrait ? 46 : -44}
        label="--stacked_notifications"
        sublabel={isEn ? "1.5px #cbd5e1 border + layered shadow" : "Border 1.5px #cbd5e1 + bayangan elevasi"}
        lightSurface
        startFrame={expandCue + 8}
        durationFrames={W.durationInFrames}
      />

      <SpatialModePin
        x={isPortrait ? 240 : 480}
        y={isPortrait ? 1030 : 920}
        dx={40}
        dy={40}
        label="--edge_blur"
        sublabel={isEn ? "Daylight fade matched to card surface" : "Gradient terang senada permukaan kartu"}
        lightSurface
        startFrame={expandCue + 20}
        durationFrames={W.durationInFrames}
      />

      <SpatialModePin
        x={isPortrait ? 540 : 1415}
        y={isPortrait ? 1295 : 455}
        dx={-30}
        dy={-44}
        label="--bottom_sheet=half"
        lightSurface
        startFrame={sheetCue + 6}
        durationFrames={W.durationInFrames}
      />

      <SpatialModePin
        x={isPortrait ? 820 : 1620}
        y={isPortrait ? 1745 : 895}
        dx={-36}
        dy={isPortrait ? -52 : 42}
        label="--morph_button"
        sublabel={isEn ? "12px radius + spring click + outline comet" : "Radius 12px + klik spring + outline comet"}
        lightSurface
        startFrame={Math.max(36, morphCue - 8)}
        durationFrames={W.durationInFrames}
      />
    </AbsoluteFill>
  );
};
