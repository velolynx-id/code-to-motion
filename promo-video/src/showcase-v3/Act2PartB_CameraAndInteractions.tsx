import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { resolveCutScene } from "../components/CinemaTransitions";
import { CursorSpotOverlay } from "../components/CursorSpotOverlay";
import { Gallery3DMotion } from "../components/Gallery3DMotion";
import { Mobile3DMockup } from "../components/Mobile3DMockup";
import { MobileContextSwitcher } from "../components/MobileContextSwitcher";
import { MacroZoomPopupStage } from "../components/MotionShowcasePrimitives";
import { ScrollPopupSelect } from "../components/ScrollPopupSelect";
import { SlideFocusDeck, StackingProductDeck } from "../components/SlideAndStackChoreography";
import { TouchEffectSurface } from "../components/TouchEffectSurface";
import { FocusCard3D, interpolateFStop, UnifiedPageCamera } from "../components/UnifiedPageCamera";
import { CodeToMotionLogo } from "../components/CodeToMotionLogo";
import { IconBox, IconFactory, IconGrid, IconStore, IconWallet } from "../ui/icons";
import { VelolynxBrandLogo } from "../ui/VelolynxBrandLogo";
import { VelolynxRealDashboard } from "../ui/VelolynxRealDashboard";
import { VelolynxRealInventory } from "../ui/VelolynxRealSubpages";
import { VelolynxRealMobile } from "../ui/VelolynxRealMobile";
import { FloatingHeroFrame, FullBleedAppBackdrop, RealCaseModeHud } from "./RealCaseChrome";
import { clamp, DISPLAY, MONO, type ModeShotSpec, rupiah, SANS, type ShowcaseAspect, T } from "./theme";

export const Act2PartB_Shot: React.FC<{ spec: ModeShotSpec; aspect: ShowcaseAspect }> = ({ spec, aspect }) => {
  const frame = useCurrentFrame();
  const isPortrait = aspect === "portrait";

  const renderBody = () => {
    switch (spec.index) {
      case 19:
        // --tilt_shift_macro: Real 1:1 Velolynx Dashboard with 50mm f/1.8 tilt-shift plane
        return (
          <FullBleedAppBackdrop
            aspect={aspect}
            durationFrames={spec.durationFrames}
            screen="dashboard"
            movement="macro-oblique-drift"
            fStop={1.8}
            focusX={-20}
            focusY={-10}
          />
        );

      case 20:
        // --macro_popup: Macro zoom into real /inventory lifting authentic RUBELLE TOP 82EBS neu-card
        return (
          <MacroZoomPopupStage
            zoomStartFrame={2}
            zoomDuration={22}
            startScale={isPortrait ? 1.45 : 1.06}
            peakScale={isPortrait ? 1.92 : 1.42}
            focusX={isPortrait ? -110 : -150}
            focusY={40}
            popupEnterFrame={18}
            popupVariant="center-card"
            fStop={1.8}
            canvasWidth={1440}
            canvasHeight={960}
            background={T.surfaceBase}
            popup={
              <div style={{ width: isPortrait ? 760 : 540, padding: "24px 28px", borderRadius: 24, backgroundColor: T.surfaceRaised, border: `1.5px solid ${T.primary}`, boxShadow: T.shadowFloating, fontFamily: SANS, color: T.text }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: MONO, fontSize: 12, fontWeight: 700, color: T.cyan }}>BARCODE FISIK: 82EBS · RAK A-02</span>
                  <span style={{ fontFamily: MONO, fontSize: 11.5, fontWeight: 700, color: T.success }}>142 pcs Aktif</span>
                </div>
                <div style={{ fontFamily: DISPLAY, fontSize: 28, fontWeight: 800, color: T.text, marginTop: 8 }}>RUBELLE TOP · Master SKU</div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, paddingTop: 12, borderTop: `1px solid ${T.borderSoft}`, fontFamily: MONO, fontSize: 14 }}>
                  <span style={{ color: T.textMuted }}>HPP Valuasi Gudang: {rupiah(82000)}</span>
                  <span style={{ color: T.success, fontWeight: 700 }}>Margin: +34.2%</span>
                </div>
              </div>
            }
          >
            <VelolynxRealInventory highlightSkuCode="82EBS" />
          </MacroZoomPopupStage>
        );

      case 21:
        // --smooth_camera: C1 Monotone Hermite spline over real 1:1 Dashboard
        return (
          <UnifiedPageCamera
            keyframes={[
              { frame: 0, scale: isPortrait ? 1.52 : 1.12, x: -55, y: 16, rotateX: 8, rotateY: -6, rotateZ: -0.8 },
              { frame: 18, scale: isPortrait ? 1.64 : 1.22, x: 10, y: -12, rotateX: 5, rotateY: 2, rotateZ: 0.4 },
              { frame: 36, scale: isPortrait ? 1.72 : 1.28, x: 64, y: 8, rotateX: 6, rotateY: 7, rotateZ: 0.6 },
              { frame: 50, scale: isPortrait ? 1.60 : 1.18, x: 18, y: 0, rotateX: 4, rotateY: 0, rotateZ: 0 },
            ]}
            canvasWidth={1440}
            canvasHeight={960}
            surfaceBase={T.surfaceBase}
            borderColor={T.border}
            fontFamily={SANS}
            motionCurve="hermite-c1"
            fStop={2.2}
            fullBleedMacro
            tiltShiftDof={{ enabled: true, focalCenterY: 50, focalBandPct: 42 }}
          >
            <VelolynxRealDashboard />
          </UnifiedPageCamera>
        );

      case 22:
        // --camera_angle: Real /marketplace/mapping with frog-view -> isometric preset switch
        return (
          <FullBleedAppBackdrop
            aspect={aspect}
            durationFrames={spec.durationFrames}
            screen="mapping"
            movement="frog-to-front"
            anglePreset={frame < 25 ? "frog-view" : "isometric"}
            fStop={2.0}
          />
        );

      case 23:
        // --camera_movement: Orbit-arc around real 1:1 Dashboard
        return (
          <FullBleedAppBackdrop
            aspect={aspect}
            durationFrames={spec.durationFrames}
            screen="dashboard"
            movement="orbit-arc"
            fStop={2.0}
          />
        );

      case 24:
        // --camera_zoom: Logarithmic perceptualZoom diving straight into KPIs & ProductSalesRing
        return (
          <UnifiedPageCamera
            keyframes={[
              { frame: 0, scale: isPortrait ? 1.38 : 1.04, x: 0, y: 0, rotateX: 4, rotateY: -3, rotateZ: 0 },
              { frame: 44, scale: isPortrait ? 2.05 : 1.56, x: isPortrait ? -80 : -110, y: -80, rotateX: 7, rotateY: 3, rotateZ: 0.4 },
            ]}
            canvasWidth={1440}
            canvasHeight={960}
            surfaceBase={T.surfaceBase}
            borderColor={T.border}
            fontFamily={SANS}
            perceptualZoom
            motionCurve="smooth-cinematic"
            fStop={2.0}
            fullBleedMacro
            tiltShiftDof={{ enabled: true, focalCenterY: 48, focalBandPct: 40 }}
          >
            <VelolynxRealDashboard focusKpiIndex={0} />
          </UnifiedPageCamera>
        );

      case 25: {
        // --lens_focus: Rack focus f/1.4 -> f/5.6 directly across /inventory SKU cards
        const rackFStop = interpolateFStop(frame, [4, 40], [1.4, 5.6]);
        return (
          <FullBleedAppBackdrop
            aspect={aspect}
            durationFrames={spec.durationFrames}
            screen="inventory"
            movement="macro-oblique-drift"
            fStop={rackFStop}
            focusY={55}
            highlightSkuCode="44MPS"
          />
        );
      }

      case 26: {
        // --motion_curve: Compact curve comparison pill anchored nicely over crisp 1:1 Dashboard
        const rawT = interpolate(frame, [6, 44], [0, 1], clamp);
        const expoPct = (1 - Math.pow(2, -10 * rawT)) * 100;
        const linearPct = rawT * 100;
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="dashboard" movement="steadicam-float" dimAndBlur={0.34} />
            <FloatingHeroFrame aspect={aspect} topOffsetPortrait={540} topOffsetLandscape={270} maxWidthPortrait={880} maxWidthLandscape={840}>
              <div style={{ width: "100%", padding: "24px 28px", borderRadius: 24, backgroundColor: "rgba(17,22,34,0.95)", border: `1.5px solid ${T.cyan}66`, boxShadow: T.shadowFloating, display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ fontFamily: MONO, fontSize: 12.5, fontWeight: 700, color: T.cyan }}>KONTROL KURVA VELOCITY (C1 SPLINE)</div>
                {[
                  { name: "expo-snap (Tactile Velolynx)", pct: expoPct, c: T.cyan },
                  { name: "linear (Kaku)", pct: linearPct, c: T.textDim },
                ].map((r) => (
                  <div key={r.name} style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                    <div style={{ fontFamily: MONO, fontSize: 12.5, color: r.c, fontWeight: 700 }}>{r.name}</div>
                    <div style={{ height: 34, borderRadius: 11, backgroundColor: T.surfaceInset, boxShadow: T.shadowInset, padding: 5, position: "relative" }}>
                      <div style={{ width: 88, height: 24, borderRadius: 7, backgroundColor: r.c, transform: `translate3d(${(r.pct * 0.74).toFixed(1)}%, 0, 0)` }} />
                    </div>
                  </div>
                ))}
              </div>
            </FloatingHeroFrame>
          </AbsoluteFill>
        );
      }

      case 27:
        // --cut_scene: Whip-pan seamlessly from real /dashboard into real /inventory!
        return (
          <TransitionSeries>
            <TransitionSeries.Sequence durationInFrames={31}>
              <FullBleedAppBackdrop aspect={aspect} durationFrames={31} screen="dashboard" movement="dolly-push" />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition
              presentation={resolveCutScene("whip_pan", { direction: "left", accentColor: T.cyan, secondaryColor: T.primary })}
              timing={linearTiming({ durationInFrames: 12 })}
            />
            <TransitionSeries.Sequence durationInFrames={32}>
              <FullBleedAppBackdrop aspect={aspect} durationFrames={32} screen="inventory" movement="orbit-arc" />
            </TransitionSeries.Sequence>
          </TransitionSeries>
        );

      case 28:
        // --highlight-inplace: Highlight natively INSIDE the real DOM on KPI Card 0 (Omzet Penjualan Toko)!
        return (
          <FullBleedAppBackdrop
            aspect={aspect}
            durationFrames={spec.durationFrames}
            screen="dashboard"
            movement="dolly-push"
            fStop={2.2}
            baseScaleOverride={isPortrait ? 1.46 : 1.24}
            peakScaleOverride={isPortrait ? 1.58 : 1.38}
            focusX={isPortrait ? 305 : 80}
            focusY={isPortrait ? 155 : 110}
            focusKpiIndex={0}
          />
        );

      case 29:
        // --highlight-popup: 3D-lifted authentic Velolynx KPI Card (Estimasi Laba Bersih Toko) over /dashboard
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="dashboard" movement="macro-oblique-drift" dimAndBlur={0.50} />
            <FloatingHeroFrame aspect={aspect} topOffsetPortrait={520} topOffsetLandscape={255} maxWidthPortrait={820} maxWidthLandscape={680}>
              <FocusCard3D enterFrame={4} width="100%" surfaceBg={T.surfaceRaised} rotateX={3} rotateY={-4} accentBorder={T.success} glowColor="rgba(16,185,129,0.38)" sweepFrame={12}>
                <div style={{ padding: "26px 30px", color: T.text, display: "flex", flexDirection: "column", gap: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 13.5, fontWeight: 700, color: T.textMuted }}>Estimasi Laba Bersih Toko</span>
                    <span style={{ fontFamily: MONO, fontSize: 12, fontWeight: 700, color: T.success, backgroundColor: "rgba(16,185,129,0.12)", padding: "3px 9px", borderRadius: 8 }}>+16.8%</span>
                  </div>
                  <div style={{ fontFamily: DISPLAY, fontSize: 38, fontWeight: 800, color: T.text }}>{rupiah(42800000)}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 13, color: T.textMuted }}>
                    <span>Bln lalu: {rupiah(36640000)}</span>
                    <span style={{ color: T.cyan, fontWeight: 700 }}>Master HPP: {rupiah(82000)}</span>
                  </div>
                </div>
              </FocusCard3D>
            </FloatingHeroFrame>
          </AbsoluteFill>
        );

      case 30:
        // --highlight-annotated: Authentic Velolynx MARLO KNIT · 44MPS Stok Kritis card lifted with red perimeter callout
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="inventory" movement="macro-oblique-drift" dimAndBlur={0.48} highlightSkuCode="44MPS" />
            <FloatingHeroFrame aspect={aspect} topOffsetPortrait={540} topOffsetLandscape={265} maxWidthPortrait={820} maxWidthLandscape={700}>
              <FocusCard3D
                enterFrame={4}
                width="100%"
                surfaceBg={T.surfaceRaised}
                accentBorder={T.danger}
                glowColor="rgba(244,63,94,0.4)"
                sweepFrame={10}
                annotationLabel="ALERT: Stok Kritis (6 pcs di Rak A-02)"
                annotationAccent={T.danger}
                annotationFontSize={14}
              >
                <div style={{ padding: "26px 30px", color: T.text, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontFamily: MONO, fontSize: 12, fontWeight: 700, color: T.cyan }}>BARCODE: 44MPS · RAK A-02</div>
                    <div style={{ fontFamily: DISPLAY, fontSize: 28, fontWeight: 800, color: T.text, marginTop: 4 }}>MARLO KNIT</div>
                    <div style={{ fontSize: 13.5, color: T.textMuted, marginTop: 4 }}>Reorder Point: 24 pcs · Gudang Jakarta</div>
                  </div>
                  <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 800, color: T.danger }}>6 pcs</div>
                </div>
              </FocusCard3D>
            </FloatingHeroFrame>
          </AbsoluteFill>
        );

      case 31:
        // --scroll_pop_up: Authentic Velolynx AppSelect dropdown (Semua Toko Terhubung -> Shopee Mall Official) over /dashboard
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="dashboard" movement="steadicam-float" dimAndBlur={0.44} showRightStoreDropdown />
            <FloatingHeroFrame aspect={aspect} topOffsetPortrait={440} topOffsetLandscape={205} maxWidthPortrait={760} maxWidthLandscape={620}>
              <ScrollPopupSelect
                label="Filter Toko Marketplace (AppSelect)"
                options={[
                  { value: "all", label: "Semua Toko Terhubung", hint: "5 toko" },
                  { value: "shopee", label: "Shopee Mall Official", hint: "Rp 92,4 jt" },
                  { value: "tiktok", label: "TikTok Shop Live", hint: "Rp 46,2 jt" },
                  { value: "tokped", label: "Tokopedia Official", hint: "Rp 10,3 jt" },
                ]}
                selectedIndex={1}
                openFrame={6}
                lockFrame={30}
                width={isPortrait ? 720 : 580}
                accentColor={T.cyan}
                surfaceRaised={T.surfaceRaised}
                surfaceMenu={T.accentSurface}
                borderColor={T.border}
                fontSans={SANS}
                fontMono={MONO}
              />
            </FloatingHeroFrame>
          </AbsoluteFill>
        );

      case 32: {
        // --cursor_spot: Pointer glides cleanly onto authentic "+ Tambah Produk" / Manifest CTA over /inventory
        const targetX = isPortrait ? 540 : 960;
        const targetY = isPortrait ? 760 : 490;
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="inventory" movement="steadicam-float" dimAndBlur={0.28} />
            <FloatingHeroFrame aspect={aspect} topOffsetPortrait={640} topOffsetLandscape={415} maxWidthPortrait={680} maxWidthLandscape={520}>
              <TouchEffectSurface effects={["tactile_touch", "water_ripple", "back_glow"]} pressFrame={30} surfaceBg={T.surfaceRaised} accentColor={T.primary} borderRadius={18}>
                <div style={{ padding: "18px 26px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
                  <span style={{ fontFamily: DISPLAY, fontSize: 19, fontWeight: 800 }}>+ Tambah Produk Master SKU</span>
                  <span style={{ fontFamily: MONO, fontSize: 12.5, color: T.cyan, fontWeight: 700 }}>/inventory</span>
                </div>
              </TouchEffectSurface>
            </FloatingHeroFrame>
            <CursorSpotOverlay
              waypoints={[
                { frame: 4, x: isPortrait ? 240 : 540, y: isPortrait ? 1120 : 750 },
                { frame: 26, x: targetX, y: targetY },
                { frame: 30, x: targetX, y: targetY, click: true, label: "+ Tambah Produk" },
              ]}
              effect="water_ripple"
              spotColor={T.primarySoft}
              accentColor={T.cyan}
              spotRadius={240}
            />
          </AbsoluteFill>
        );
      }

      case 33:
        // --touch_mode_effect: All 5 effects driving authentic Velolynx /marketplace/mapping button
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="mapping" movement="macro-oblique-drift" dimAndBlur={0.44} />
            <FloatingHeroFrame aspect={aspect} topOffsetPortrait={550} topOffsetLandscape={280} maxWidthPortrait={820} maxWidthLandscape={680}>
              <TouchEffectSurface
                effects={["tactile_touch", "pudding_touch", "water_ripple", "highlighted_animated_prismatic_line", "back_glow"]}
                pressFrame={20}
                borderRadius={24}
                borderWidth={2.5}
                surfaceBg={T.surfaceRaised}
                accentColor={T.warning}
                glowColor="rgba(245, 158, 11, 0.42)"
              >
                <div style={{ padding: "26px 32px", color: T.text, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
                  <div>
                    <div style={{ fontFamily: MONO, fontSize: 12, fontWeight: 700, color: T.warning }}>PUDDING + RIPPLE + PRISMATIC + GLOW</div>
                    <div style={{ fontFamily: DISPLAY, fontSize: 27, fontWeight: 800, color: T.text, marginTop: 4 }}>Sinkronisasi HPP SPK</div>
                  </div>
                  <div style={{ padding: "10px 18px", borderRadius: 14, backgroundColor: T.primary, color: "#ffffff", fontFamily: DISPLAY, fontSize: 15.5, fontWeight: 800, flexShrink: 0 }}>
                    Jalankan
                  </div>
                </div>
              </TouchEffectSurface>
            </FloatingHeroFrame>
          </AbsoluteFill>
        );

      case 34: {
        // --slide_animation: Authentic Velolynx WMS steps sliding over /inventory
        const slideCard = (step: string, title: string, desc: string, c: string) => (
          <div style={{ width: "100%", height: "100%", padding: "26px 30px", borderRadius: 22, backgroundColor: T.surfaceRaised, border: `1.5px solid ${c}88`, boxShadow: T.shadowFloating, display: "flex", flexDirection: "column", justifyContent: "center", gap: 10 }}>
            <div style={{ fontFamily: MONO, fontSize: 12.5, fontWeight: 700, color: c }}>{step}</div>
            <div style={{ fontFamily: DISPLAY, fontSize: 27, fontWeight: 800, color: T.text }}>{title}</div>
            <div style={{ fontSize: 15.5, color: T.textMuted }}>{desc}</div>
          </div>
        );
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="inventory" movement="steadicam-float" dimAndBlur={0.46} />
            <FloatingHeroFrame aspect={aspect} topOffsetPortrait={540} topOffsetLandscape={265} maxWidthPortrait={860} maxWidthLandscape={840}>
              <SlideFocusDeck
                switchFrames={[16, 34]}
                direction="left"
                transitionFrames={14}
                fStop={2.2}
                width="100%"
                height={225}
                slides={[
                  slideCard("WMS · /inventory", "Scan Barcode Fisik 82EBS", "Cocokkan varian RUBELLE TOP ke Master SKU", T.cyan),
                  slideCard("WMS · /stock/out", "Stok Keluar Tervalidasi", "Zero salah kirim lintas gudang & ekspedisi", T.primarySoft),
                  slideCard("WMS · /stock/manifest", "Unduh Manifest Pengiriman PDF", "manifest_pengiriman_4092.pdf siap serah terima", T.success),
                ]}
              />
            </FloatingHeroFrame>
          </AbsoluteFill>
        );
      }

      case 35: {
        // --stacking_content: Authentic Velolynx SKU cards from /inventory stacking in Z-depth
        const skuCard = (sku: string, barcode: string, stok: string, hpp: string, c: string) => (
          <div style={{ width: "100%", height: "100%", padding: "24px 28px", borderRadius: 22, backgroundColor: T.surfaceRaised, border: `1.5px solid ${c}88`, boxShadow: T.shadowFloating, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: MONO, fontSize: 12.5, fontWeight: 700, color: c }}>BARCODE: {barcode} · RAK A-02</span>
              <span style={{ fontFamily: MONO, fontSize: 13, color: c, fontWeight: 700 }}>{stok}</span>
            </div>
            <div style={{ fontFamily: DISPLAY, fontSize: 29, fontWeight: 800, color: T.text }}>{sku}</div>
            <div style={{ fontFamily: MONO, fontSize: 14, color: T.textMuted }}>HPP Valuasi Gudang: {hpp}</div>
          </div>
        );
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="inventory" movement="macro-oblique-drift" dimAndBlur={0.46} />
            <FloatingHeroFrame aspect={aspect} topOffsetPortrait={530} topOffsetLandscape={260} maxWidthPortrait={820} maxWidthLandscape={740}>
              <StackingProductDeck
                switchFrames={[14, 32]}
                transitionFrames={14}
                fStop={2.2}
                width="100%"
                height={215}
                cards={[
                  skuCard("RUBELLE TOP", "82EBS", "142 pcs Aktif", rupiah(82000), T.cyan),
                  skuCard("MARLO KNIT", "44MPS", "6 pcs Kritis", rupiah(94500), T.danger),
                  skuCard("VELO OUTER", "19KLT", "89 pcs Aktif", rupiah(112000), T.success),
                ]}
              />
            </FloatingHeroFrame>
          </AbsoluteFill>
        );
      }

      case 36:
        // --swipe_action: ROOT-MOUNTED Mobile3DMockup with authentic VelolynxRealMobile & MetaballBottomDock
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="dashboard" movement="orbit-arc" dimAndBlur={0.56} />
            <Mobile3DMockup
              width={isPortrait ? 450 : 350}
              rotateX={6}
              rotateY={isPortrait ? 8 : -16}
              rotateZ={-2}
              translateX={isPortrait ? 0 : -290}
              translateY={isPortrait ? -35 : 0}
              glareStartFrame={6}
              glareDuration={36}
              accentColor={T.success}
              screenBg={T.surfaceBase}
              fontFamily={SANS}
            >
              <div style={{ width: "100%", height: "100%", padding: 10, display: "flex", flexDirection: "column", justifyContent: "space-between", backgroundColor: T.surfaceBase }}>
                <MobileContextSwitcher
                  mode="swipe_action"
                  switchFrames={[18]}
                  transitionFrames={16}
                  accentColor={T.success}
                  surfaceBg={T.surfaceRaised}
                  borderColor={T.border}
                  height={510}
                  fontFamily={SANS}
                  panels={[
                    {
                      id: "wms",
                      label: "WMS Scan Keluar",
                      accentColor: T.success,
                      content: (
                        <div style={{ padding: 16 }}>
                          <div style={{ fontFamily: MONO, fontSize: 12, color: T.success, fontWeight: 700 }}>SCAN BARCODE 82EBS</div>
                          <div style={{ fontFamily: DISPLAY, fontSize: 22, fontWeight: 800, color: T.text, marginTop: 8 }}>RUBELLE TOP Valid</div>
                          <div style={{ fontSize: 13, color: T.textMuted, marginTop: 6 }}>Order #SHP-9942 siap cetak Manifest Pengiriman PDF.</div>
                        </div>
                      ),
                    },
                    {
                      id: "dash",
                      label: "Kokpit Mobile",
                      accentColor: T.cyan,
                      content: (
                        <div style={{ position: "relative", width: 390, height: 500, overflow: "hidden", transform: "scale(0.84)", transformOrigin: "top left" }}>
                          <VelolynxRealMobile countFrom={-40} />
                        </div>
                      ),
                    },
                  ]}
                />
              </div>
            </Mobile3DMockup>

            {!isPortrait ? (
              <div
                style={{
                  position: "absolute",
                  right: 110,
                  top: "50%",
                  transform: "translateY(-55%)",
                  width: 620,
                  padding: "28px 32px",
                  borderRadius: 24,
                  backgroundColor: "rgba(17,22,34,0.94)",
                  border: `1.5px solid ${T.success}66`,
                  boxShadow: T.shadowFloating,
                  color: T.text,
                }}
              >
                <div style={{ fontFamily: MONO, fontSize: 12.5, fontWeight: 700, color: T.success }}>MOBILE 3D · VELOLYNX METABALL UI</div>
                <div style={{ fontFamily: DISPLAY, fontSize: 32, fontWeight: 800, color: T.text, marginTop: 8 }}>Tampilan Mobile 1:1 di Casing 3D</div>
                <div style={{ fontSize: 16, color: T.textMuted, marginTop: 8, lineHeight: 1.5 }}>
                  Mendukung gestur <span style={{ fontFamily: MONO, color: T.cyan, whiteSpace: "nowrap" }}>--swipe_action</span> dan tombol{" "}
                  <span style={{ fontFamily: MONO, color: T.cyan, whiteSpace: "nowrap" }}>--swipe_use_button</span> lengkap dengan Metaball Bottom Dock asli.
                </div>
              </div>
            ) : null}
          </AbsoluteFill>
        );

      case 37:
      default:
        // --3D_galery_motion: Real VelolynxBrandLogo + CodeToMotionLogo orbited by authentic Velolynx modules
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="dashboard" movement="orbit-arc" dimAndBlur={0.56} />
            <FloatingHeroFrame aspect={aspect} topOffsetPortrait={420} topOffsetLandscape={145} maxWidthPortrait={940} maxWidthLandscape={960}>
              <Gallery3DMotion
                width={isPortrait ? 860 : 900}
                height={isPortrait ? 580 : 540}
                explodeFrame={4}
                orbitSpeedDegPerFrame={1.35}
                orbitRadiusX={isPortrait ? 280 : 340}
                orbitRadiusY={isPortrait ? 135 : 145}
                cardWidth={isPortrait ? 188 : 204}
                fontFamily={SANS}
                surfaceBg="rgba(17,22,34,0.94)"
                borderColor={T.border}
                centerContent={
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <VelolynxBrandLogo size={36} color={T.primary} />
                      <CodeToMotionLogo size={48} progress={1} />
                    </div>
                    <span style={{ fontFamily: MONO, fontSize: 11, color: T.cyan, fontWeight: 700 }}>5 MODUL VELOLYNX</span>
                  </div>
                }
                features={[
                  { id: "inv", label: "Katalog SKU", subtitle: "Master & Rak", accentColor: T.cyan, icon: <IconBox size={20} color={T.cyan} /> },
                  { id: "wms", label: "Gudang WMS", subtitle: "Scan & Manifest", accentColor: T.success, icon: <IconGrid size={20} color={T.success} /> },
                  { id: "mkt", label: "Marketplace", subtitle: "Shopee & TikTok", accentColor: T.shopee, icon: <IconStore size={20} color={T.shopee} /> },
                  { id: "fin", label: "Keuangan FMS", subtitle: "HPP & Laba", accentColor: T.primarySoft, icon: <IconWallet size={20} color={T.primarySoft} /> },
                  { id: "mfg", label: "Produksi MES", subtitle: "Bahan & CMT", accentColor: T.warning, icon: <IconFactory size={20} color={T.warning} /> },
                ]}
              />
            </FloatingHeroFrame>
          </AbsoluteFill>
        );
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
