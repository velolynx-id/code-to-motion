import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { buildCameraMovementPath, UnifiedPageCamera } from "../components/UnifiedPageCamera";
import { SynergyNodeGraph } from "../components/DataAndSynergyMotion";
import {
  ArcFanShowcase,
  Carousel3DRing,
  DetentBottomSheet,
  LiquidMetricCard,
  ParticleGlobeStage,
  ProgressiveEdgeBlur,
  RefractiveGlassTabs,
  StackedPopupDeck,
} from "../components/MotionShowcasePrimitives";
import { TouchEffectSurface } from "../components/TouchEffectSurface";
import { IconBox, IconFactory, IconGrid, IconStore, IconWallet } from "../ui/icons";
import { VelolynxMetaballDock } from "../ui/VelolynxRealChrome";
import { VelolynxRealMobile } from "../ui/VelolynxRealMobile";
import { AGY, AntigravityIdeStage, INTER_FONT } from "./AntigravityIdeStage";
import { FloatingHeroFrame, FullBleedAppBackdrop, RealCaseModeHud } from "./RealCaseChrome";
import { clamp, DISPLAY, MONO, type ModeShotSpec, rupiah, SANS, type ShowcaseAspect, T } from "./theme";

export const Act2PartC_Shot: React.FC<{ spec: ModeShotSpec; aspect: ShowcaseAspect }> = ({ spec, aspect }) => {
  const frame = useCurrentFrame();
  const isPortrait = aspect === "portrait";

  const renderBody = () => {
    switch (spec.index) {
      case 38: {
        // --chart_animation: Zoom straight onto REAL Velolynx ProductSalesRing + Dot-Matrix Tren Omzet Harian!
        const p = interpolate(frame, [2, 36], [0.08, 1], clamp);
        return (
          <FullBleedAppBackdrop
            aspect={aspect}
            durationFrames={spec.durationFrames}
            screen="dashboard"
            movement="dolly-push"
            fStop={2.2}
            baseScaleOverride={isPortrait ? 1.54 : 1.24}
            peakScaleOverride={isPortrait ? 1.68 : 1.36}
            focusX={isPortrait ? 245 : -80}
            focusY={-95}
            chartProgress={p}
          />
        );
      }

      case 39:
        // --number_animation: Zoom cleanly onto REAL Velolynx Executive KPI Row counting up Rupiah live!
        return (
          <FullBleedAppBackdrop
            aspect={aspect}
            durationFrames={spec.durationFrames}
            screen="dashboard"
            movement="macro-oblique-drift"
            fStop={2.2}
            baseScaleOverride={isPortrait ? 1.56 : 1.24}
            peakScaleOverride={isPortrait ? 1.68 : 1.36}
            focusX={isPortrait ? 245 : -40}
            focusY={140}
            animateNumbersFrom={2}
          />
        );

      case 40:
        // --node_animation: Real Velolynx module flow connected over /marketplace/mapping
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="mapping" movement="orbit-arc" dimAndBlur={0.44} />
            <FloatingHeroFrame aspect={aspect} topOffsetPortrait={470} topOffsetLandscape={205} maxWidthPortrait={900} maxWidthLandscape={960}>
              <SynergyNodeGraph
                width={isPortrait ? 860 : 920}
                height={isPortrait ? 450 : 410}
                activeNodeId={frame < 24 ? "wms" : "laba"}
                surfaceBg={T.surfaceRaised}
                borderColor={T.border}
                fontFamily={SANS}
                nodes={[
                  { id: "mkt", xPct: 14, yPct: 48, label: "Shopee API", subtitle: "Webhook Masuk", accentColor: T.shopee, icon: <IconStore size={18} color={T.shopee} /> },
                  { id: "sku", xPct: 40, yPct: 26, label: "SKU 82EBS", subtitle: "Validasi Barcode", accentColor: T.cyan, icon: <IconBox size={18} color={T.cyan} /> },
                  { id: "wms", xPct: 66, yPct: 68, label: "WMS Keluar", subtitle: "Stok Terpotong", accentColor: T.warning, icon: <IconGrid size={18} color={T.warning} /> },
                  { id: "laba", xPct: 86, yPct: 36, label: "Jurnal Laba", subtitle: "Cashflow Update", accentColor: T.success, icon: <IconWallet size={18} color={T.success} /> },
                ]}
                edges={[
                  { from: "mkt", to: "sku", label: "Match", color: T.shopee, activeAtFrame: 2 },
                  { from: "sku", to: "wms", label: "Deduct", color: T.cyan, activeAtFrame: 12 },
                  { from: "wms", to: "laba", label: "Settlement", color: T.success, activeAtFrame: 22 },
                ]}
              />
            </FloatingHeroFrame>
          </AbsoluteFill>
        );

      case 41: {
        // --chart_crosshair: Scrolled cleanly onto REAL Dual Bezier Marketplace Orders card inside /dashboard!
        const cross = interpolate(frame, [2, 46], [0.12, 0.94], clamp);
        return (
          <FullBleedAppBackdrop
            aspect={aspect}
            durationFrames={spec.durationFrames}
            screen="dashboard"
            movement="dolly-push"
            fStop={2.2}
            baseScaleOverride={isPortrait ? 1.38 : 1.24}
            peakScaleOverride={isPortrait ? 1.48 : 1.36}
            focusX={isPortrait ? 255 : 40}
            focusY={-90}
            scrollOffsetY={330}
            crosshairProgress={cross}
          />
        );
      }

      case 42:
        // --liquid_card: Authentic Velolynx neu-card styling with live margin fill wave over /dashboard
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="dashboard" movement="macro-oblique-drift" dimAndBlur={0.48} />
            <FloatingHeroFrame aspect={aspect} topOffsetPortrait={520} topOffsetLandscape={245} maxWidthPortrait={720} maxWidthLandscape={560}>
              <LiquidMetricCard
                label="Estimasi Laba Bersih Toko"
                value={rupiah(42800000)}
                fillPercent={78}
                sublabel="78% target tercapai · Tersambung ke Master HPP"
                startFrame={2}
                durationFrames={34}
                accentColor={T.primarySoft}
                surfaceBg={T.surfaceRaised}
                borderColor={T.border}
                textColor={T.text}
                mutedColor={T.textMuted}
                width={isPortrait ? 660 : 540}
                height={290}
                fontFamily={DISPLAY}
              />
            </FloatingHeroFrame>
          </AbsoluteFill>
        );

      case 43:
        // --particle_globe: Multi-Gudang distribution over /inventory
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="inventory" movement="orbit-arc" dimAndBlur={0.56} />
            <FloatingHeroFrame aspect={aspect} topOffsetPortrait={440} topOffsetLandscape={160} maxWidthPortrait={860} maxWidthLandscape={880}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
                <ParticleGlobeStage size={isPortrait ? 440 : 410} pointCount={210} speedDegPerFrame={1.15} dotColor={T.cyan} highlightColor={T.primarySoft} showRings />
                <div style={{ padding: "12px 22px", borderRadius: 16, backgroundColor: "rgba(17,22,34,0.92)", border: `1px solid ${T.violet}66`, fontFamily: MONO, fontSize: 14, color: T.text }}>
                  Multi-Gudang Velolynx: Jakarta · Bandung · Surabaya
                </div>
              </div>
            </FloatingHeroFrame>
          </AbsoluteFill>
        );

      case 44:
        // --outline_beam: Side-by-side real "+ Tambah Produk" button comparison over /inventory
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="inventory" movement="steadicam-float" dimAndBlur={0.46} />
            <FloatingHeroFrame aspect={aspect} topOffsetPortrait={440} topOffsetLandscape={240} maxWidthPortrait={880} maxWidthLandscape={1060}>
              <div style={{ width: "100%", display: "grid", gridTemplateColumns: isPortrait ? "1fr" : "1fr 1fr", gap: isPortrait ? 20 : 28 }}>
                <div style={{ padding: "24px 26px", borderRadius: 22, backgroundColor: "rgba(17,22,34,0.95)", border: `1.5px solid ${T.danger}66`, boxShadow: T.shadowFloating, display: "flex", flexDirection: "column", gap: 14, color: T.text }}>
                  <span style={{ fontFamily: MONO, fontSize: 12, fontWeight: 700, color: T.danger }}>SALAH: CAHAYA TEMBUS KE TEKS</span>
                  <div style={{ padding: "15px 20px", borderRadius: 16, background: "linear-gradient(120deg, rgba(244,63,94,0.45), rgba(59,130,246,0.45))", fontFamily: DISPLAY, fontSize: 19, fontWeight: 800, textAlign: "center", color: T.text, filter: "blur(0.4px)" }}>
                    + Tambah Produk
                  </div>
                  <div style={{ fontSize: 13.5, color: T.textMuted }}>Teks tombol buram terkena glow gradasi di dalam tombol.</div>
                </div>

                <TouchEffectSurface effects={["highlighted_animated_prismatic_line"]} borderRadius={22} borderWidth={2.5} surfaceBg="rgba(17,22,34,0.96)" accentColor={T.cyan}>
                  <div style={{ padding: "24px 26px", display: "flex", flexDirection: "column", gap: 14 }}>
                    <span style={{ fontFamily: MONO, fontSize: 12, fontWeight: 700, color: T.cyan }}>BENAR: --outline_beam (STROKE TEPI)</span>
                    <div style={{ padding: "15px 20px", borderRadius: 16, backgroundColor: T.primary, fontFamily: DISPLAY, fontSize: 19, fontWeight: 800, textAlign: "center", color: "#ffffff" }}>
                      + Tambah Produk
                    </div>
                    <div style={{ fontSize: 13.5, color: T.textMuted }}>mask-composite mengunci beam ketat di garis tepi tombol.</div>
                  </div>
                </TouchEffectSurface>
              </div>
            </FloatingHeroFrame>
          </AbsoluteFill>
        );

      case 45:
        // --morph_button: Directly on real /inventory Manifest Pengiriman bar!
        return (
          <FullBleedAppBackdrop
            aspect={aspect}
            durationFrames={spec.durationFrames}
            screen="inventory"
            movement="dolly-push"
            fStop={2.0}
            baseScaleOverride={isPortrait ? 1.75 : 1.24}
            peakScaleOverride={isPortrait ? 1.92 : 1.38}
            focusX={isPortrait ? -180 : -90}
            focusY={-190}
            beamManifestRow
          />
        );

      case 46:
        // --border_beam: Directly INSIDE /dashboard DOM on the real Omzet Penjualan Toko neu-card!
        return (
          <FullBleedAppBackdrop
            aspect={aspect}
            durationFrames={spec.durationFrames}
            screen="dashboard"
            movement="macro-oblique-drift"
            fStop={2.2}
            baseScaleOverride={isPortrait ? 1.56 : 1.24}
            peakScaleOverride={isPortrait ? 1.68 : 1.36}
            focusX={isPortrait ? 290 : 65}
            focusY={isPortrait ? 140 : 95}
            borderBeamKpiIndex={0}
          />
        );

      case 47: {
        // --carousel_3d: Real Velolynx modules spinning over /dashboard
        const ringCard = (badge: string, title: string, val: string, c: string) => (
          <div style={{ padding: "18px 16px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: SANS }}>
            <span style={{ fontFamily: MONO, fontSize: 11, fontWeight: 700, color: c }}>{badge}</span>
            <div style={{ fontFamily: DISPLAY, fontSize: 20, fontWeight: 800, color: T.text }}>{title}</div>
            <div style={{ fontFamily: MONO, fontSize: 14, color: T.textMuted }}>{val}</div>
          </div>
        );
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="dashboard" movement="orbit-arc" dimAndBlur={0.50} />
            <FloatingHeroFrame aspect={aspect} topOffsetPortrait={480} topOffsetLandscape={195} maxWidthPortrait={900} maxWidthLandscape={960}>
              <Carousel3DRing
                width={isPortrait ? 860 : 920}
                height={420}
                radius={isPortrait ? 270 : 320}
                cardWidth={210}
                cardHeight={250}
                speedDegPerFrame={1.65}
                surfaceBg={T.surfaceRaised}
                borderColor={T.border}
                accentColor={T.violet}
                items={[
                  { id: "c1", content: ringCard("INVENTORY", "Katalog SKU", "186 Varian", T.cyan) },
                  { id: "c2", content: ringCard("WMS", "Scan Barcode", "82EBS Valid", T.success) },
                  { id: "c3", content: ringCard("MARKET", "Order Sync", "Shopee & TikTok", T.shopee) },
                  { id: "c4", content: ringCard("FINANCE", "HPP & Margin", rupiah(82000), T.primarySoft) },
                  { id: "c5", content: ringCard("PAYROLL", "Auto Potong", "Net Expense", T.warning) },
                ]}
              />
            </FloatingHeroFrame>
          </AbsoluteFill>
        );
      }

      case 48: {
        // --arc_fan: Real Velolynx SKUs fanning over /inventory
        const skuSlide = (code: string, name: string, price: string, c: string) => (
          <div style={{ padding: 20, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: SANS }}>
            <span style={{ fontFamily: MONO, fontSize: 12, fontWeight: 700, color: c }}>{code}</span>
            <div style={{ fontFamily: DISPLAY, fontSize: 22, fontWeight: 800, color: T.text }}>{name}</div>
            <div style={{ fontFamily: MONO, fontSize: 15, color: T.success }}>{price}</div>
          </div>
        );
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="inventory" movement="steadicam-float" dimAndBlur={0.46} />
            <FloatingHeroFrame aspect={aspect} topOffsetPortrait={470} topOffsetLandscape={195} maxWidthPortrait={880} maxWidthLandscape={900}>
              <ArcFanShowcase
                variant="fan"
                switchFrames={[15, 32]}
                transitionFrames={12}
                width={isPortrait ? 820 : 860}
                height={390}
                cardWidth={260}
                cardHeight={270}
                accentColor={T.success}
                surfaceBg={T.surfaceRaised}
                borderColor={T.border}
                textColor={T.text}
                fontFamily={SANS}
                items={[
                  { id: "s1", content: skuSlide("82EBS", "RUBELLE TOP", rupiah(124500), T.cyan) },
                  { id: "s2", content: skuSlide("44MPS", "MARLO KNIT", rupiah(139000), T.danger) },
                  { id: "s3", content: skuSlide("19KLT", "VELO OUTER", rupiah(169000), T.success) },
                ]}
              />
            </FloatingHeroFrame>
          </AbsoluteFill>
        );
      }

      case 49:
        // --stacked_notifications over /dashboard
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="dashboard" movement="steadicam-float" dimAndBlur={0.48} />
            <FloatingHeroFrame aspect={aspect} topOffsetPortrait={450} topOffsetLandscape={185} maxWidthPortrait={780} maxWidthLandscape={640}>
              <StackedPopupDeck
                expandFrame={14}
                width={isPortrait ? 720 : 600}
                surfaceBg={T.surfaceRaised}
                borderColor={T.border}
                textColor={T.text}
                mutedColor={T.textMuted}
                fontFamily={SANS}
                items={[
                  { id: "n1", badge: "SHOPEE API", title: "38 Order Baru Tersinkron", subtitle: "Manifest #MP-4092 otomatis antre", metric: "+38", accentColor: T.shopee },
                  { id: "n2", badge: "WMS ALERT", title: "Stok MARLO KNIT Tersisa 6 pcs", subtitle: "Rak A-02 siap restock produksi", metric: "LOW", accentColor: T.warning },
                  { id: "n3", badge: "PREFLIGHT", title: "topup-token-modal.tsx Dirapikan", subtitle: "aria-label tombol tutup lengkap", metric: "OK", accentColor: T.success },
                ]}
              />
            </FloatingHeroFrame>
          </AbsoluteFill>
        );

      case 50:
        // --bottom_sheet: Real Velolynx Mobile UI background + Mobile Utility & Mood Sheet (app-shell.tsx)
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="dashboard" movement="macro-oblique-drift" dimAndBlur={0.56} />
            <FloatingHeroFrame aspect={aspect} topOffsetPortrait={410} topOffsetLandscape={140} maxWidthPortrait={520} maxWidthLandscape={480}>
              <DetentBottomSheet
                detents={["peek", "half", "full"]}
                switchFrames={[12, 28]}
                heightsPx={{ peek: 140, half: 310, full: 460 }}
                width={isPortrait ? 480 : 440}
                height={isPortrait ? 600 : 540}
                sheetBg={T.surfaceRaised}
                borderColor={T.border}
                handleColor={T.textDim}
                backgroundContent={
                  <div style={{ transform: "scale(1.06)", transformOrigin: "top left", opacity: 0.72 }}>
                    <VelolynxRealMobile countFrom={-40} />
                  </div>
                }
              >
                <div style={{ padding: "8px 22px", fontFamily: SANS, display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ fontFamily: DISPLAY, fontSize: 19, fontWeight: 800, color: T.text }}>
                    Filter Gudang &amp; Mood Warna Tema
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    {[
                      { name: "Ocean", c: "#3b82f6" },
                      { name: "Teal", c: "#2dd4bf" },
                      { name: "Violet", c: "#8b5cf6" },
                      { name: "Emerald", c: "#10b981" },
                    ].map((m) => (
                      <div key={m.name} style={{ flex: 1, padding: "8px 6px", borderRadius: 12, backgroundColor: T.surfaceInset, textAlign: "center", fontSize: 11, fontWeight: 700, color: T.text, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                        <span style={{ width: 14, height: 14, borderRadius: 9999, backgroundColor: m.c }} />
                        <span>{m.name}</span>
                      </div>
                    ))}
                  </div>
                  {["Rak A-02 · RUBELLE TOP (142 pcs)", "Rak A-02 · MARLO KNIT (6 pcs)"].map((row) => (
                    <div key={row} style={{ padding: "11px 14px", borderRadius: 12, backgroundColor: T.surfaceInset, fontSize: 13, color: T.text }}>
                      {row}
                    </div>
                  ))}
                </div>
              </DetentBottomSheet>
            </FloatingHeroFrame>
          </AbsoluteFill>
        );

      case 51:
        // --glass_tabs: Styled directly as real Velolynx ModuleSubNav over /inventory!
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="inventory" movement="steadicam-float" dimAndBlur={0.34} />
            <FloatingHeroFrame aspect={aspect} topOffsetPortrait={550} topOffsetLandscape={275} maxWidthPortrait={900} maxWidthLandscape={880}>
              <div style={{ padding: "26px 30px", borderRadius: 24, backgroundColor: "rgba(17,22,34,0.95)", border: `1.5px solid ${T.cyan}55`, boxShadow: T.shadowFloating, display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
                <div style={{ fontFamily: MONO, fontSize: 12, fontWeight: 700, color: T.cyan }}>MODULESUBNAV VELOLYNX · --glass_tabs</div>
                <RefractiveGlassTabs
                  switchFrames={[12, 24, 36]}
                  transitionFrames={10}
                  tabWidth={isPortrait ? 195 : 185}
                  tabHeight={50}
                  accentColor={T.cyan}
                  trackBg={T.surfaceInset}
                  lensBg="rgba(59, 130, 246, 0.24)"
                  activeTextColor="#ffffff"
                  mutedTextColor={T.textMuted}
                  fontFamily={DISPLAY}
                  tabs={[
                    { id: "inv", label: "Katalog SKU" },
                    { id: "in", label: "Stok Masuk" },
                    { id: "out", label: "Stok Keluar" },
                    { id: "man", label: "Manifest" },
                  ]}
                />
              </div>
            </FloatingHeroFrame>
          </AbsoluteFill>
        );

      case 52: {
        // --dock_magnify: Real analytical G1-smooth VelolynxMetaballDock magnifying seamlessly!
        const sweep = interpolate(frame, [2, 46], [0, 1], clamp);
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="dashboard" movement="macro-oblique-drift" dimAndBlur={0.44} />
            <FloatingHeroFrame aspect={aspect} topOffsetPortrait={530} topOffsetLandscape={265} maxWidthPortrait={880} maxWidthLandscape={860}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
                <div style={{ padding: "6px 14px", borderRadius: 9999, backgroundColor: "rgba(17,22,34,0.92)", border: `1px solid ${T.success}66`, fontFamily: MONO, fontSize: 12.5, fontWeight: 700, color: T.success }}>
                  VELOLYNX METABALL BOTTOM DOCK · --dock_magnify
                </div>
                <VelolynxMetaballDock
                  activeIndex={Math.min(3, Math.round(sweep * 3))}
                  width={isPortrait ? 760 : 820}
                  magnifyProgress={sweep}
                />
              </div>
            </FloatingHeroFrame>
          </AbsoluteFill>
        );
      }

      case 53: {
        // --edge_blur: Real Velolynx Audit Trail log feed inside neu-card over /inventory
        const scrollY = interpolate(frame, [0, spec.durationFrames], [0, -140], clamp);
        return (
          <AbsoluteFill>
            <FullBleedAppBackdrop aspect={aspect} durationFrames={spec.durationFrames} screen="inventory" movement="steadicam-float" dimAndBlur={0.44} />
            <FloatingHeroFrame aspect={aspect} topOffsetPortrait={470} topOffsetLandscape={205} maxWidthPortrait={840} maxWidthLandscape={760}>
              <div style={{ position: "relative", width: "100%", height: 390, borderRadius: 24, backgroundColor: "rgba(17,22,34,0.95)", border: `1.5px solid ${T.violet}66`, boxShadow: T.shadowFloating, overflow: "hidden" }}>
                <div style={{ padding: "24px 26px", transform: `translate3d(0, ${scrollY.toFixed(1)}px, 0)`, display: "flex", flexDirection: "column", gap: 12 }}>
                  {[
                    "Audit Trail #901 · RUBELLE TOP (82EBS) · HPP Gudang Rp 82.000",
                    "Audit Trail #902 · Manifest #MP-4092 · Ekspedisi Reguler",
                    "Audit Trail #903 · Sync Shopee Mall · 38 Order Valid",
                    "Audit Trail #904 · Stock Opname Rak A-02 · Selisih 0 pcs",
                    "Audit Trail #905 · Payroll Auto-Deduct · Biaya Operasional",
                    "Audit Trail #906 · Preflight UI Audit · 0 Error Kritis",
                  ].map((log) => (
                    <div key={log} style={{ padding: "14px 16px", borderRadius: 14, backgroundColor: T.surfaceInset, boxShadow: T.shadowInset, fontFamily: MONO, fontSize: 13.5, color: T.text }}>
                      {log}
                    </div>
                  ))}
                </div>
                <ProgressiveEdgeBlur edge="top" height={72} maxBlurPx={8} tint="rgba(9,13,22,0.85)" />
                <ProgressiveEdgeBlur edge="bottom" height={72} maxBlurPx={8} tint="rgba(9,13,22,0.85)" />
              </div>
            </FloatingHeroFrame>
          </AbsoluteFill>
        );
      }

      case 54: {
        // --hardware_gpu: Authentic Graphite Antigravity Terminal (zero hardware vendor names)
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
            <AntigravityIdeStage scenario="hardware-gpu" />
          </UnifiedPageCamera>
        );
      }

      case 55:
      default: {
        // --auto_cleanup: Authentic Graphite Antigravity Terminal
        const kfs = buildCameraMovementPath({
          movement: "steadicam-float",
          durationFrames: spec.durationFrames,
          baseScale: isPortrait ? 1.38 : 1.12,
          peakScale: isPortrait ? 1.52 : 1.22,
          focusX: isPortrait ? -420 : -120,
          focusY: 16,
        });
        return (
          <UnifiedPageCamera keyframes={kfs} canvasWidth={1440} canvasHeight={960} surfaceBase={AGY.canvasBg} borderColor={AGY.border} fontFamily={INTER_FONT} fStop={2.0} fullBleedMacro tiltShiftDof={{ enabled: true, focalCenterY: 50, focalBandPct: 44 }}>
            <AntigravityIdeStage scenario="auto-cleanup" />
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
