import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  LiquidMetricCard,
  MacroZoomPopupStage,
  ProgressiveEdgeBlur,
  StackedPopupDeck,
} from "../components/MotionShowcasePrimitives";
import { SlideFocusDeck, StackingProductDeck } from "../components/SlideAndStackChoreography";
import { TouchEffectSurface } from "../components/TouchEffectSurface";
import { MorphStateButton } from "../components/MotionShowcasePrimitives";
import { FocusCard3D, UnifiedPageCamera } from "../components/UnifiedPageCamera";
import { VelolynxRealInventory, VelolynxRealMapping } from "../ui/VelolynxRealSubpages";
import {
  DirectorModeStrip,
  FloatingHeroFrame,
  FullBleedAppBackdrop,
  StudioStageBackdrop,
} from "./RealCaseChrome";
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
} from "./theme";

/* -------------------------------------------------------------------------- */
/* S06: Deep Macro Tilt-Zoom over Authentic Velolynx /dashboard (Layered)     */
/* -------------------------------------------------------------------------- */
export const S06_DeepMacroDashboardCinema: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  const frame = useCurrentFrame();
  const win = getSceneWindow("S06_DeepMacroDashboardCinema");
  const isPortrait = aspect === "portrait";

  const dashboardCue = localCue(win, "dashboard", 48);
  const omzetCue = localCue(win, "omzet", 124);
  const grafikCue = localCue(win, "grafik", 200);

  const chartProgress = interpolate(frame, [Math.max(12, grafikCue - 42), grafikCue + 46], [0.16, 1], clamp);
  const panX = interpolate(frame, [0, omzetCue, win.durationInFrames], [-110, -50, 75], clamp);
  const panY = interpolate(frame, [0, omzetCue, win.durationInFrames], [-85, -45, 55], clamp);

  return (
    <AbsoluteFill>
      <FullBleedAppBackdrop
        aspect={aspect}
        durationFrames={win.durationInFrames}
        screen="dashboard"
        movement="macro-oblique-drift"
        fStop={2.2}
        focalBandPct={42}
        baseScaleOverride={isPortrait ? 1.98 : 1.66}
        peakScaleOverride={isPortrait ? 2.52 : 2.24}
        focusX={panX}
        focusY={panY}
        privacyMode="censored"
        animateNumbersFrom={Math.max(4, omzetCue - 32)}
        chartProgress={chartProgress}
        crosshairProgress={interpolate(frame, [grafikCue - 12, win.durationInFrames - 16], [0.1, 0.94], clamp)}
        focusKpiIndex={0}
        borderBeamKpiIndex={1}
      />

      {/* Subtle Floating Lens Spec Pill top corner */}
      <div
        style={{
          position: "absolute",
          top: isPortrait ? 86 : 36,
          right: isPortrait ? 40 : 48,
          padding: "8px 16px",
          borderRadius: 9999,
          backgroundColor: "rgba(9, 13, 22, 0.86)",
          border: `1.5px solid ${T.cyan}66`,
          backdropFilter: "blur(10px)",
          fontFamily: MONO,
          fontSize: 13.5,
          fontWeight: 700,
          color: T.cyan,
          zIndex: 40,
        }}
      >
        50mm MACRO · {isPortrait ? "1.98x -> 2.52x" : "1.66x -> 2.24x"} · f/2.2 RACK
      </div>

      <DirectorModeStrip
        sceneId="06"
        title="Kamera Deep-Macro Menyelam ke Dashboard Velolynx"
        modes={[
          { flag: "--tilt_shift_macro", activeFrom: 0 },
          { flag: "--lens_focus", activeFrom: dashboardCue - 10 },
          { flag: "--camera_zoom", activeFrom: 14 },
          { flag: "--smooth_camera", activeFrom: 0 },
          { flag: "--highlight-inplace", activeFrom: omzetCue - 20 },
          { flag: "--border_beam", activeFrom: omzetCue },
          { flag: "--number_animation", activeFrom: omzetCue - 12 },
          { flag: "--chart_animation", activeFrom: grafikCue - 24 },
        ]}
        accent={T.cyan}
        durationFrames={win.durationInFrames}
        aspect={aspect}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* S07: Multi-Route Optical Transition (/inventory -> /mapping) + FocusCard3D */
/* -------------------------------------------------------------------------- */
export const S07_MultiRouteCameraChoreo: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  const frame = useCurrentFrame();
  const win = getSceneWindow("S07_MultiRouteCameraChoreo");
  const isPortrait = aspect === "portrait";

  const lintasCue = localCue(win, "lintas", 24);
  const stokCue = localCue(win, "stok", 90);
  const labaCue = localCue(win, "laba", 168);

  const cutF = Math.max(84, Math.min(win.durationInFrames - 90, labaCue - 26));
  const phase2Mix = interpolate(frame, [cutF - 10, cutF + 10], [0, 1], clamp);
  const sweepBarY = interpolate(frame, [cutF - 12, cutF + 12], [-200, isPortrait ? 2050 : 1250], clamp);

  return (
    <AbsoluteFill>
      {/* Route A (/inventory): Deep frog-sweep showcasing annotated SKU callout + manifest beam */}
      {phase2Mix < 0.99 ? (
        <AbsoluteFill style={{ opacity: 1 - phase2Mix }}>
          <UnifiedPageCamera
            keyframes={[
              {
                frame: 0,
                scale: isPortrait ? 1.92 : 1.62,
                x: -85,
                y: 60,
                rotateX: 11,
                rotateY: -9,
                rotateZ: -1.5,
              },
              {
                frame: cutF,
                scale: isPortrait ? 2.26 : 1.92,
                x: 35,
                y: -35,
                rotateX: 4,
                rotateY: 6,
                rotateZ: 1.2,
              },
            ]}
            canvasWidth={1440}
            canvasHeight={960}
            surfaceBase={T.surfaceBase}
            borderColor={T.border}
            fontFamily={SANS}
            motionCurve="smooth-cinematic"
            perceptualZoom
            fStop={2.4}
            fullBleedMacro
            tiltShiftDof={{ enabled: true, focalCenterY: 48, focalBandPct: 40 }}
          >
            <VelolynxRealInventory
              activeSubNavHref="/inventory"
              highlightSkuCode="82EBS"
              beamManifestRow={frame >= stokCue - 20}
              privacyMode="censored"
            />
          </UnifiedPageCamera>
        </AbsoluteFill>
      ) : null}

      {/* Route B (/marketplace/mapping): Macro dive + elevated 3D Laba Card */}
      {phase2Mix > 0.01 ? (
        <AbsoluteFill style={{ opacity: phase2Mix }}>
          <MacroZoomPopupStage
            popupVariant="center-card"
            zoomStartFrame={Math.max(0, cutF)}
            zoomDuration={40}
            startScale={isPortrait ? 1.72 : 1.38}
            peakScale={isPortrait ? 2.08 : 1.72}
            focusX={-60}
            focusY={-40}
            startTiltX={-10}
            startTiltY={7}
            popupEnterFrame={cutF + 14}
            fStop={2.0}
            canvasWidth={1440}
            canvasHeight={960}
            background={T.surfaceBase}
            popup={
              <FocusCard3D
                enterFrame={cutF + 14}
                width={isPortrait ? 820 : 620}
                surfaceBg={T.surfaceRaised}
                rotateX={4}
                rotateY={-5}
                accentBorder={`${T.success}aa`}
                glowColor="rgba(16, 185, 129, 0.32)"
                annotationLabel="PEMETAAN LABA SKU · --highlight-popup"
                annotationAccent={T.success}
                style={{ padding: isPortrait ? 26 : 30, borderRadius: 24, boxShadow: T.shadowFloating }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                  <div>
                    <div style={{ fontFamily: MONO, fontSize: 13, fontWeight: 700, color: T.cyan }}>
                      RUBELLE TOP · 82EBS · /marketplace/mapping
                    </div>
                    <div style={{ fontFamily: DISPLAY, fontSize: isPortrait ? 28 : 30, fontWeight: 800, marginTop: 4 }}>
                      Rekonsiliasi HPP Gudang &amp; Kanal
                    </div>
                  </div>
                  <span style={{ fontFamily: MONO, fontSize: 14, fontWeight: 700, padding: "6px 12px", borderRadius: 10, backgroundColor: "rgba(16,185,129,0.16)", color: T.success }}>
                    MARGIN +34,2%
                  </span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
                  <div style={{ padding: 14, borderRadius: 14, backgroundColor: T.surfaceInset, boxShadow: T.shadowInset }}>
                    <div style={{ fontSize: 12.5, color: T.textMuted }}>HPP Produksi</div>
                    <div style={{ fontFamily: MONO, fontSize: 18, fontWeight: 700, marginTop: 4 }}>{rupiah(68500)}</div>
                  </div>
                  <div style={{ padding: 14, borderRadius: 14, backgroundColor: T.surfaceInset, boxShadow: T.shadowInset }}>
                    <div style={{ fontSize: 12.5, color: T.textMuted }}>Harga Jual</div>
                    <div style={{ fontFamily: MONO, fontSize: 18, fontWeight: 700, marginTop: 4, color: T.cyan }}>{rupiah(149000)}</div>
                  </div>
                  <div style={{ padding: 14, borderRadius: 14, backgroundColor: "rgba(16,185,129,0.12)", border: `1px solid ${T.success}55` }}>
                    <div style={{ fontSize: 12.5, color: T.success }}>Laba Bersih</div>
                    <div style={{ fontFamily: MONO, fontSize: 18, fontWeight: 700, marginTop: 4, color: T.success }}>{rupiah(42300)}</div>
                  </div>
                </div>
              </FocusCard3D>
            }
          >
            <VelolynxRealMapping privacyMode="censored" />
          </MacroZoomPopupStage>
        </AbsoluteFill>
      ) : null}

      {/* Crisp Optical Transition Sweep Beam at route cut */}
      {Math.abs(frame - cutF) < 14 ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: sweepBarY,
            height: 110,
            background: `linear-gradient(180deg, transparent, ${T.cyan}88, transparent)`,
            pointerEvents: "none",
            zIndex: 55,
          }}
        />
      ) : null}

      <DirectorModeStrip
        sceneId="07"
        title="Koreografi Lintas Halaman (/inventory ke /mapping)"
        modes={[
          { flag: "--cut_scene", activeFrom: cutF - 10 },
          { flag: "--camera_angle", activeFrom: 0 },
          { flag: "--camera_movement", activeFrom: lintasCue },
          { flag: "--motion_curve", activeFrom: 8 },
          { flag: "--highlight-annotated", activeFrom: stokCue - 20 },
          { flag: "--macro_popup", activeFrom: cutF },
          { flag: "--highlight-popup", activeFrom: labaCue - 12 },
        ]}
        accent={T.primarySoft}
        durationFrames={win.durationInFrames}
        aspect={aspect}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* S08: Daylight Neumorphic (#e9eef5) Touch, Clean Morph Button & Liquid Card */
/* -------------------------------------------------------------------------- */
export const S08_DaylightNeumorphicTouch: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const win = getSceneWindow("S08_DaylightNeumorphicTouch");
  const isPortrait = aspect === "portrait";

  const taktilCue = localCue(win, "taktil", 70);
  const morphCue = localCue(win, "morph", 142);
  const liquidCue = localCue(win, "liquid", 215);
  const cardIn = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 17, stiffness: 165 } });

  return (
    <AbsoluteFill style={{ color: "#0f172a" }}>
      <StudioStageBackdrop variant="daylight-neu" accent="#2563eb" />

      <FloatingHeroFrame
        aspect={aspect}
        topOffsetPortrait={215}
        topOffsetLandscape={56}
        maxWidthPortrait={920}
        maxWidthLandscape={1340}
        zIndex={20}
      >
        <div style={{ textAlign: "center", color: "#0f172a", marginBottom: isPortrait ? 28 : 26 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 15px", borderRadius: 9999, backgroundColor: "rgba(37, 99, 235, 0.10)", border: "1px solid rgba(37, 99, 235, 0.30)", marginBottom: 10 }}>
            <span style={{ fontFamily: MONO, fontSize: 13, fontWeight: 700, color: "#1d4ed8" }}>
              TEMA TERANG VELOLYNX · TAKTIL NEUMORPHIC SURFACE
            </span>
          </div>
          <div style={{ fontFamily: DISPLAY, fontSize: isPortrait ? 44 : 50, fontWeight: 800, letterSpacing: "-0.035em", color: "#0f172a" }}>
            Tombol Taktil, Morph Bersih &amp; Liquid Card
          </div>
        </div>

        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: isPortrait ? "1fr" : "1fr 1fr",
            gap: isPortrait ? 24 : 30,
            opacity: cardIn,
            transform: `translate3d(0, ${(1 - cardIn) * 26}px, 0)`,
          }}
        >
          {/* Left: Neumorphic Light Card with Tactile Touch + Clean MorphStateButton */}
          <div
            style={{
              padding: isPortrait ? 28 : 32,
              borderRadius: 26,
              backgroundColor: "#eef2f8",
              boxShadow: "10px 10px 24px rgba(148, 163, 184, 0.38), -8px -8px 20px rgba(255, 255, 255, 0.92)",
              border: "1px solid rgba(255, 255, 255, 0.85)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 24,
            }}
          >
            <div>
              <div style={{ fontFamily: MONO, fontSize: 13, fontWeight: 700, color: "#2563eb" }}>
                --touch_mode_effect + --morph_button
              </div>
              <div style={{ fontFamily: DISPLAY, fontSize: 24, fontWeight: 800, color: "#0f172a", marginTop: 6 }}>
                Tekanan Jelly, Ripple &amp; Transisi Status Rapi
              </div>
              <div style={{ fontSize: 16, color: "#475569", marginTop: 6, lineHeight: 1.45 }}>
                Surface tombol tetap jernih tanpa blur bias saat status berpindah dari siap hingga terverifikasi.
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: isPortrait ? "column" : "row", gap: 18, alignItems: "center", justifyContent: "space-between" }}>
              <TouchEffectSurface
                effects={["tactile_touch", "pudding_touch", "water_ripple", "highlighted_animated_prismatic_line"]}
                pressFrame={taktilCue}
                borderRadius={16}
                borderWidth={2.4}
                surfaceBg="#ffffff"
                accentColor="#2563eb"
              >
                <div style={{ padding: "15px 24px", fontFamily: DISPLAY, fontSize: 18, fontWeight: 800, color: "#0f172a" }}>
                  Verifikasi Stok
                </div>
              </TouchEffectSurface>

              <MorphStateButton
                idleLabel="Kirim Manifest"
                loadingLabel="Memproses..."
                successLabel="Terverifikasi"
                pressFrame={morphCue}
                loadingFrames={38}
                glowRing
                accentColor="#2563eb"
                successColor="#059669"
                surfaceBg="#ffffff"
                textColor="#0f172a"
                fontFamily={DISPLAY}
                width={250}
                height={58}
                borderWidth={2.4}
              />
            </div>
          </div>

          {/* Right: Two Crisp Light-Contrast LiquidMetricCards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <LiquidMetricCard
              label="Margin Bersih Marketplace"
              value="34,8%"
              fillPercent={74}
              sublabel="Shopee Mall + TikTok Shop · --liquid_card"
              startFrame={Math.max(12, liquidCue - 120)}
              durationFrames={44}
              accentColor="#059669"
              surfaceBg="#ffffff"
              borderColor="rgba(15, 23, 42, 0.10)"
              textColor="#0f172a"
              mutedColor="#475569"
              height={178}
              fontFamily={DISPLAY}
              style={{ boxShadow: "8px 8px 20px rgba(148, 163, 184, 0.34), -6px -6px 16px rgba(255, 255, 255, 0.9)" }}
            />
            <LiquidMetricCard
              label="Kesiapan Stok Gudang Utama"
              value="92,4%"
              fillPercent={88}
              sublabel="1.428 unit fisik tersinkron real-time"
              startFrame={Math.max(24, liquidCue - 85)}
              durationFrames={44}
              accentColor="#2563eb"
              surfaceBg="#ffffff"
              borderColor="rgba(15, 23, 42, 0.10)"
              textColor="#0f172a"
              mutedColor="#475569"
              height={178}
              fontFamily={DISPLAY}
              style={{ boxShadow: "8px 8px 20px rgba(148, 163, 184, 0.34), -6px -6px 16px rgba(255, 255, 255, 0.9)" }}
            />
          </div>
        </div>
      </FloatingHeroFrame>

      <DirectorModeStrip
        sceneId="08"
        title="Tema Terang · Kontrol Taktil, Morph Bersih & Liquid Card"
        modes={[
          { flag: "--touch_mode_effect", activeFrom: taktilCue - 10 },
          { flag: "--morph_button", activeFrom: morphCue - 10 },
          { flag: "--liquid_card", activeFrom: liquidCue - 40 },
        ]}
        accent="#2563eb"
        durationFrames={win.durationInFrames}
        aspect={aspect}
        lightSurface={true}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* S09: Light Stacked Notifications + Clipped Edge Blur + SKU Z-Stack Deck    */
/* -------------------------------------------------------------------------- */
export const S09_LightNotificationsAndScroll: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  const win = getSceneWindow("S09_LightNotificationsAndScroll");
  const isPortrait = aspect === "portrait";

  const notifCue = localCue(win, "Notifikasi", 12);
  const gulirCue = localCue(win, "gulir", 92);
  const skuCue = localCue(win, "SKU", 172);

  const skuDeckCard = (sku: string, name: string, rack: string, price: string, badge: string, color: string) => (
    <div
      style={{
        width: "100%",
        height: "100%",
        padding: 24,
        borderRadius: 22,
        backgroundColor: "#ffffff",
        border: `1.5px solid ${color}44`,
        boxShadow: "0 18px 40px rgba(15, 23, 42, 0.12)",
        color: "#0f172a",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: MONO, fontSize: 13.5, fontWeight: 700, color }}>{sku} · {rack}</span>
        <span style={{ fontFamily: MONO, fontSize: 12.5, fontWeight: 700, padding: "4px 10px", borderRadius: 8, backgroundColor: `${color}18`, color }}>{badge}</span>
      </div>
      <div>
        <div style={{ fontFamily: DISPLAY, fontSize: 28, fontWeight: 800, color: "#0f172a" }}>{name}</div>
        <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 700, color: "#1d4ed8", marginTop: 6 }}>{price}</div>
      </div>
    </div>
  );

  return (
    <AbsoluteFill style={{ color: "#0f172a" }}>
      <StudioStageBackdrop variant="daylight-neu" accent="#7c3aed" />

      <FloatingHeroFrame
        aspect={aspect}
        topOffsetPortrait={195}
        topOffsetLandscape={54}
        maxWidthPortrait={920}
        maxWidthLandscape={1380}
        zIndex={20}
      >
        <div style={{ textAlign: "center", marginBottom: isPortrait ? 24 : 22, color: "#0f172a" }}>
          <div style={{ fontFamily: DISPLAY, fontSize: isPortrait ? 40 : 46, fontWeight: 800, letterSpacing: "-0.035em" }}>
            Notifikasi Audit, Tepi Daftar Gulir &amp; Tumpukan SKU
          </div>
        </div>

        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: isPortrait ? "1fr" : "1.05fr 0.95fr",
            gap: isPortrait ? 24 : 32,
            alignItems: "start",
            justifyItems: "center",
          }}
        >
          {/* Left: Expanding StackedPopupDeck inside clipped scroll viewport with ProgressiveEdgeBlur */}
          <div
            style={{
              position: "relative",
              width: isPortrait ? 880 : 620,
              height: isPortrait ? 430 : 440,
              borderRadius: 24,
              backgroundColor: "#eef2f8",
              border: "1px solid rgba(255, 255, 255, 0.9)",
              boxShadow: "10px 10px 26px rgba(148, 163, 184, 0.35), -8px -8px 20px rgba(255, 255, 255, 0.92)",
              padding: 20,
              overflow: "hidden",
            }}
          >
            <div style={{ fontFamily: MONO, fontSize: 12.5, fontWeight: 700, color: "#7c3aed", marginBottom: 12 }}>
              --stacked_notifications + --edge_blur (CLIPPED LIST)
            </div>
            <StackedPopupDeck
              expandFrame={Math.max(12, notifCue + 10)}
              width={isPortrait ? 840 : 580}
              itemHeight={76}
              expandedGap={88}
              collapsedGap={12}
              surfaceBg="#ffffff"
              borderColor="rgba(15, 23, 42, 0.10)"
              textColor="#0f172a"
              mutedColor="#475569"
              fontFamily={SANS}
              items={[
                { id: "n1", badge: "AUDIT OK", title: "Modal z-[9999] Lolos Pemeriksaan", subtitle: "Tidak ada overlap overlay saat viewport sempit", metric: "100%", accentColor: "#059669" },
                { id: "n2", badge: "OMS SYNC", title: "Manifest Pengiriman #MP-408 Terverifikasi", subtitle: "Barcode 82EBS terpotong otomatis di WMS", metric: "24 unit", accentColor: "#2563eb" },
                { id: "n3", badge: "ALERT SKU", title: "Stok Kritis MAURA BLOUSE (44MPS)", subtitle: "Sisa 6 pcs di Rak B-02", metric: "URGENT", accentColor: "#e11d48" },
                { id: "n4", badge: "KEUANGAN", title: "Rekonsiliasi Escrow Shopee Selesai", subtitle: "Settlement match 100% sesuai API resmi", metric: "Rp 48,2 Jt", accentColor: "#7c3aed" },
              ]}
            />
            <ProgressiveEdgeBlur edge="bottom" height={64} layers={4} maxBlurPx={6} tint="rgba(238, 242, 248, 0.92)" zIndex={12} />
          </div>

          {/* Right: --stacking_content Z-Depth SKU Deck + --slide_animation */}
          <div style={{ width: isPortrait ? 880 : 560, display: "flex", flexDirection: "column", gap: 18 }}>
            <SlideFocusDeck
              width={isPortrait ? 880 : 560}
              height={74}
              switchFrames={[Math.max(16, gulirCue - 16), skuCue - 12]}
              direction="left"
              fStop={3.6}
              slides={[
                <div key="s1" style={{ height: "100%", borderRadius: 16, backgroundColor: "#ffffff", padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 8px 20px rgba(15,23,42,0.08)" }}>
                  <span style={{ fontFamily: MONO, fontSize: 13.5, fontWeight: 700, color: "#2563eb" }}>TAHAP 1 · --slide_animation</span>
                  <span style={{ fontSize: 16, fontWeight: 700 }}>Scan Barcode Fisik Rak A-04</span>
                </div>,
                <div key="s2" style={{ height: "100%", borderRadius: 16, backgroundColor: "#ffffff", padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 8px 20px rgba(15,23,42,0.08)" }}>
                  <span style={{ fontFamily: MONO, fontSize: 13.5, fontWeight: 700, color: "#059669" }}>TAHAP 2 · STOK TERKUNCI</span>
                  <span style={{ fontSize: 16, fontWeight: 700 }}>Potong Saldo Gudang Otomatis</span>
                </div>,
                <div key="s3" style={{ height: "100%", borderRadius: 16, backgroundColor: "#ffffff", padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 8px 20px rgba(15,23,42,0.08)" }}>
                  <span style={{ fontFamily: MONO, fontSize: 13.5, fontWeight: 700, color: "#7c3aed" }}>TAHAP 3 · MANIFEST PDF</span>
                  <span style={{ fontSize: 16, fontWeight: 700 }}>Siap Serah Kurir Ekspedisi</span>
                </div>,
              ]}
            />

            <StackingProductDeck
              width={isPortrait ? 880 : 560}
              height={isPortrait ? 270 : 320}
              switchFrames={[Math.max(24, skuCue - 65), skuCue - 15, skuCue + 35]}
              fStop={3.8}
              stackOffsetY={18}
              cards={[
                skuDeckCard("82EBS", "RUBELLE TOP IVORY", "RAK A-04", rupiah(149000), "TERLARIS", "#2563eb"),
                skuDeckCard("44MPS", "MAURA BLOUSE SAGE", "RAK B-02", rupiah(175000), "STOK KRITIS", "#e11d48"),
                skuDeckCard("19KLT", "ALANA KNIT CARDI", "RAK C-11", rupiah(219000), "MARGIN 38%", "#059669"),
                skuDeckCard("77WRN", "KIANA LINEN TUNIK", "RAK D-07", rupiah(195000), "SIAP KIRIM", "#7c3aed"),
              ]}
            />
          </div>
        </div>
      </FloatingHeroFrame>

      <DirectorModeStrip
        sceneId="09"
        title="Notifikasi Audit, Tepi Daftar & Tumpukan SKU 3D"
        modes={[
          { flag: "--stacked_notifications", activeFrom: notifCue },
          { flag: "--edge_blur", activeFrom: gulirCue - 12 },
          { flag: "--slide_animation", activeFrom: gulirCue },
          { flag: "--stacking_content", activeFrom: skuCue - 20 },
        ]}
        accent="#7c3aed"
        durationFrames={win.durationInFrames}
        aspect={aspect}
        lightSurface={true}
      />
    </AbsoluteFill>
  );
};
