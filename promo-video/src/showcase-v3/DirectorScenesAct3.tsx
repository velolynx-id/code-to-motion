import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Gallery3DMotion } from "../components/Gallery3DMotion";
import { Mobile3DMockup } from "../components/Mobile3DMockup";
import { MobileContextSwitcher } from "../components/MobileContextSwitcher";
import {
  ArcFanShowcase,
  Carousel3DRing,
  DetentBottomSheet,
  ParticleGlobeStage,
  RefractiveGlassTabs,
  TactileGravityDock,
} from "../components/MotionShowcasePrimitives";
import { IconBell, IconBox, IconGrid, IconWallet } from "../ui/icons";
import { VelolynxRealMobile } from "../ui/VelolynxRealMobile";
import { AGY, AntigravityIdeStage, AntigravityPrismMark } from "./AntigravityIdeStage";
import { DirectorModeStrip, FloatingHeroFrame, StudioStageBackdrop } from "./RealCaseChrome";
import { S10LogoAndCtaOutro } from "./S10LogoAndCtaOutro";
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
/* S10: Deep-Space 3D Carousel + Arc Fan + Orbital Gallery + Particle Globe   */
/* -------------------------------------------------------------------------- */
export const S10_CarouselFanAndGlobe: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  const frame = useCurrentFrame();
  const win = getSceneWindow("S10_CarouselFanAndGlobe");
  const isPortrait = aspect === "portrait";

  const carouselCue = localCue(win, "carousel", 16);
  const kipasCue = localCue(win, "kipas", 60);
  const orbitCue = localCue(win, "orbit", 120);
  const globeCue = localCue(win, "globe", 168);

  const ringCard = (tag: string, title: string, value: string, color: string) => (
    <div style={{ width: "100%", height: "100%", padding: 18, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <span style={{ fontFamily: MONO, fontSize: 11.5, fontWeight: 700, color }}>{tag}</span>
      <div>
        <div style={{ fontFamily: DISPLAY, fontSize: 19, fontWeight: 800, color: T.text }}>{title}</div>
        <div style={{ fontFamily: MONO, fontSize: 16.5, fontWeight: 700, color, marginTop: 6 }}>{value}</div>
      </div>
    </div>
  );

  return (
    <AbsoluteFill>
      <StudioStageBackdrop variant="deep-space" accent={T.violet} />

      {/* Centered Rotating Fibonacci 3D Particle Globe Stage */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: isPortrait ? "47%" : "50%",
          transform: "translate(-50%, -50%)",
          opacity: interpolate(frame, [0, globeCue], [0.42, 0.72], clamp),
          pointerEvents: "none",
          zIndex: 5,
        }}
      >
        <ParticleGlobeStage
          size={isPortrait ? 680 : 760}
          pointCount={220}
          speedDegPerFrame={0.55}
          dotColor={T.cyan}
          highlightColor={T.success}
          showRings
        />
      </div>

      <FloatingHeroFrame
        aspect={aspect}
        topOffsetPortrait={92}
        topOffsetLandscape={42}
        maxWidthPortrait={960}
        maxWidthLandscape={1420}
        zIndex={20}
      >
        <div style={{ textAlign: "center", marginBottom: isPortrait ? 18 : 14 }}>
          <div style={{ display: "inline-flex", padding: "6px 14px", borderRadius: 9999, backgroundColor: "rgba(167, 139, 250, 0.16)", border: `1px solid ${T.violet}66`, fontFamily: MONO, fontSize: 13, fontWeight: 700, color: T.violet, marginBottom: 8 }}>
            DEEP SPACE · 3D CAROUSEL, FAN DECK, ORBIT &amp; FIBONACCI GLOBE
          </div>
          <div style={{ fontFamily: DISPLAY, fontSize: isPortrait ? 40 : 44, fontWeight: 800, letterSpacing: "-0.035em" }}>
            Galeri Tiga Dimensi Mengelilingi Globe Partikel
          </div>
        </div>

        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: isPortrait ? 24 : 18,
          }}
        >
          {/* Upper Band: Clean Side-by-Side --carousel_3d & --arc_fan */}
          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: isPortrait ? "1fr" : "1fr 1fr",
              gap: isPortrait ? 52 : 32,
              alignItems: "center",
              justifyItems: "center",
            }}
          >
            <Carousel3DRing
              width={isPortrait ? 860 : 620}
              height={isPortrait ? 310 : 320}
              radius={isPortrait ? 205 : 210}
              cardWidth={isPortrait ? 174 : 180}
              cardHeight={isPortrait ? 196 : 215}
              speedDegPerFrame={0.85}
              fStop={3.4}
              surfaceBg="rgba(17, 22, 34, 0.94)"
              borderColor={T.border}
              accentColor={T.cyan}
              items={[
                { id: "wms", content: ringCard("GUDANG WMS", "Master SKU", "1.428 Aktif", T.cyan) },
                { id: "oms", content: ringCard("KANAL OMS", "Order Masuk", "842 Hari Ini", T.shopee) },
                { id: "hpp", content: ringCard("FINANCE HPP", "Laba Bersih", "Rp 48,2 Jt", T.success) },
                { id: "live", content: ringCard("LIVE CREATOR", "Sesi Aktif", "12 Host", T.violet) },
              ]}
            />

            <ArcFanShowcase
              variant="fan"
              switchFrames={[Math.max(14, carouselCue + 10), kipasCue + 10, orbitCue + 10]}
              cardWidth={isPortrait ? 215 : 205}
              cardHeight={isPortrait ? 260 : 260}
              width={isPortrait ? 860 : 620}
              height={isPortrait ? 340 : 340}
              accentColor={T.success}
              surfaceBg={T.surfaceRaised}
              borderColor={T.border}
              fontFamily={DISPLAY}
              items={[
                {
                  id: "sku-a",
                  title: "RUBELLE TOP · 82EBS",
                  content: (
                    <div style={{ width: "100%", height: "100%", padding: 18, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                      <span style={{ fontFamily: MONO, fontSize: 12, color: T.cyan }}>HPP TERKUNCI</span>
                      <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 700, color: T.success }}>{rupiah(149000)}</div>
                    </div>
                  ),
                },
                {
                  id: "sku-b",
                  title: "MAURA BLOUSE · 44MPS",
                  content: (
                    <div style={{ width: "100%", height: "100%", padding: 18, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                      <span style={{ fontFamily: MONO, fontSize: 12, color: T.warning }}>RESTOCK H-2</span>
                      <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 700, color: T.primarySoft }}>{rupiah(175000)}</div>
                    </div>
                  ),
                },
                {
                  id: "sku-c",
                  title: "ALANA CARDI · 19KLT",
                  content: (
                    <div style={{ width: "100%", height: "100%", padding: 18, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                      <span style={{ fontFamily: MONO, fontSize: 12, color: T.violet }}>BEST SELLER LIVE</span>
                      <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 700, color: T.text }}>{rupiah(219000)}</div>
                    </div>
                  ),
                },
              ]}
            />
          </div>

          {/* Lower Dedicated Band: Clean Orbital --3D_galery_motion with zero card overlap */}
          <Gallery3DMotion
            width={isPortrait ? 860 : 980}
            height={isPortrait ? 270 : 230}
            orbitRadiusX={isPortrait ? 255 : 325}
            orbitRadiusY={isPortrait ? 78 : 58}
            cardWidth={154}
            explodeFrame={Math.max(8, orbitCue - 30)}
            fStop={3.2}
            surfaceBg={T.surfaceRaised}
            borderColor={T.border}
            centerContent={
              <div style={{ padding: "10px 18px", borderRadius: 14, backgroundColor: T.primary, fontFamily: MONO, fontSize: 13.5, fontWeight: 700, color: "#fff" }}>
                VELOLYNX CORE
              </div>
            }
            features={[
              { id: "f1", label: "Scan Rak", accentColor: T.cyan, icon: <IconBox size={16} color={T.cyan} /> },
              { id: "f2", label: "Laba OMS", accentColor: T.success, icon: <IconWallet size={16} color={T.success} /> },
              { id: "f3", label: "Sync API", accentColor: T.violet, icon: <IconGrid size={16} color={T.violet} /> },
            ]}
          />
        </div>
      </FloatingHeroFrame>

      <DirectorModeStrip
        sceneId="10"
        title="Panggung 3D · Carousel, Kipas Kartu, Orbit & Particle Globe"
        modes={[
          { flag: "--carousel_3d", activeFrom: carouselCue },
          { flag: "--arc_fan", activeFrom: kipasCue - 12 },
          { flag: "--3D_galery_motion", activeFrom: orbitCue - 14 },
          { flag: "--particle_globe", activeFrom: globeCue - 20 },
        ]}
        accent={T.violet}
        durationFrames={win.durationInFrames}
        aspect={aspect}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* S11: Dual Portrait/Landscape + Mobile3D Swipe + Sheet + GlassTabs + Dock   */
/* -------------------------------------------------------------------------- */
export const S11_NavigationAndMobile3D: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  const frame = useCurrentFrame();
  const win = getSceneWindow("S11_NavigationAndMobile3D");
  const isPortrait = aspect === "portrait";

  const portraitCue = localCue(win, "portrait", 20);
  const ponselCue = localCue(win, "ponsel", 96);
  const sheetCue = localCue(win, "sheet", 190);
  const dockCue = localCue(win, "dock", 248);

  const rotateY = interpolate(frame, [0, 140, win.durationInFrames], [-14, 12, -5], clamp);

  return (
    <AbsoluteFill>
      <StudioStageBackdrop variant="editorial-spotlight" accent={T.primarySoft} />

      {/* Top Aspect Indicator Banner */}
      <div
        style={{
          position: "absolute",
          top: isPortrait ? 92 : 42,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          alignItems: "center",
          gap: 12,
          flexWrap: "wrap",
          justifyContent: "center",
          zIndex: 30,
        }}
      >
        <span style={{ fontFamily: MONO, fontSize: 13.5, fontWeight: 700, padding: "7px 15px", borderRadius: 9999, backgroundColor: "rgba(34,211,238,0.16)", border: `1px solid ${T.cyan}`, color: T.cyan }}>
          9:16 PORTRAIT (--portrait)
        </span>
        <span style={{ fontFamily: MONO, fontSize: 13.5, fontWeight: 700, padding: "7px 15px", borderRadius: 9999, backgroundColor: "rgba(167,139,250,0.16)", border: `1px solid ${T.violet}`, color: T.violet }}>
          16:9 LANDSCAPE (--landscape)
        </span>
      </div>

      {/* Standalone Full-Viewport ThreeJS Mobile3DMockup Positioned Off-Center without Colliding */}
      <Mobile3DMockup
        width={isPortrait ? 310 : 350}
        translateX={isPortrait ? 0 : -460}
        translateY={isPortrait ? 260 : 8}
        rotateX={6}
        rotateY={rotateY}
        rotateZ={isPortrait ? 0 : -2}
        glareStartFrame={Math.max(10, ponselCue - 20)}
        accentColor={T.cyan}
        screenBg={T.surfaceBase}
        fontFamily={SANS}
      >
        <MobileContextSwitcher
          mode="swipe_action"
          switchFrames={[Math.max(18, ponselCue - 12), sheetCue]}
          height={844}
          accentColor={T.cyan}
          surfaceBg={T.surfaceBase}
          borderColor="transparent"
          style={{ width: 390, height: 844 }}
          panels={[
            {
              id: "m1",
              label: "Ringkasan ERP",
              content: (
                <div style={{ margin: -18, width: 390, height: 844 }}>
                  <VelolynxRealMobile
                    privacyMode="censored"
                    countFrom={6}
                    chartProgress={interpolate(frame, [10, 80], [0.2, 1], clamp)}
                    activeDockIndex={0}
                  />
                </div>
              ),
            },
            {
              id: "m2",
              label: "Stok Kritis WMS",
              content: (
                <div style={{ padding: "58px 8px 24px", display: "flex", flexDirection: "column", gap: 14, color: T.text }}>
                  <div style={{ fontFamily: MONO, fontSize: 13, fontWeight: 700, color: T.warning }}>STOK KRITIS GUDANG</div>
                  <div style={{ padding: 18, borderRadius: 16, backgroundColor: T.surfaceRaised, border: `1px solid ${T.border}` }}>
                    <div style={{ fontWeight: 700, fontSize: 18 }}>RUBELLE TOP (82EBS)</div>
                    <div style={{ fontFamily: MONO, color: T.danger, marginTop: 6 }}>Sisa 6 pcs · Restock Segera</div>
                  </div>
                  <div style={{ padding: 18, borderRadius: 16, backgroundColor: T.surfaceRaised, border: `1px solid ${T.border}` }}>
                    <div style={{ fontWeight: 700, fontSize: 18 }}>MAURA BLOUSE (44MPS)</div>
                    <div style={{ fontFamily: MONO, color: T.warning, marginTop: 6 }}>Sisa 11 pcs · Dalam Perjalanan</div>
                  </div>
                </div>
              ),
            },
          ]}
        />
      </Mobile3DMockup>

      {/* Isolated Interactive UI Companion Stack (Right half on 16:9, Top clear zone on 9:16) */}
      <div
        style={{
          position: "absolute",
          top: isPortrait ? 168 : 168,
          right: isPortrait ? undefined : 110,
          left: isPortrait ? "50%" : undefined,
          transform: isPortrait ? "translateX(-50%)" : undefined,
          width: isPortrait ? 860 : 760,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: isPortrait ? 18 : 24,
          zIndex: 24,
        }}
      >
        <RefractiveGlassTabs
          tabWidth={isPortrait ? 195 : 165}
          tabHeight={48}
          switchFrames={[Math.max(18, portraitCue + 10), sheetCue - 24, dockCue - 20]}
          accentColor={T.cyan}
          fontFamily={DISPLAY}
          tabs={[
            { id: "all", label: "Semua" },
            { id: "shopee", label: "Shopee" },
            { id: "tiktok", label: "TikTok" },
            { id: "wms", label: "Gudang" },
          ]}
        />

        <DetentBottomSheet
          width={isPortrait ? 840 : 680}
          height={isPortrait ? 310 : 360}
          heightsPx={{ peek: 144, half: 224, full: isPortrait ? 276 : 312 }}
          detents={["peek", "half", "full"]}
          switchFrames={[Math.max(20, portraitCue + 18), Math.max(48, ponselCue + 12)]}
          sheetBg={T.surfaceRaised}
          borderColor={T.border}
          backgroundContent={
            <div style={{ padding: 20, color: T.textMuted, fontFamily: MONO, fontSize: 13 }}>
              FILTER AKTIF MOBILE · --bottom_sheet=peek|half|full
            </div>
          }
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: DISPLAY, fontSize: 20, fontWeight: 800 }}>Filter Pengiriman Gudang</span>
              <span style={{ fontFamily: MONO, fontSize: 13, color: T.success }}>842 Resi</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div style={{ padding: 12, borderRadius: 12, backgroundColor: T.surfaceInset, fontFamily: MONO, fontSize: 13.5 }}>
                Prioritas: Shopee Instant
              </div>
              <div style={{ padding: 12, borderRadius: 12, backgroundColor: T.surfaceInset, fontFamily: MONO, fontSize: 13.5, color: T.cyan }}>
                Manifest Pengiriman Siap
              </div>
            </div>
          </div>
        </DetentBottomSheet>

        <TactileGravityDock
          sweepStartFrame={Math.max(30, dockCue - 65)}
          sweepDurationFrames={95}
          itemSize={50}
          maxBoostPx={22}
          items={[
            { id: "d1", label: "Dashboard", accentColor: T.cyan, icon: <IconGrid size={22} color={T.cyan} /> },
            { id: "d2", label: "Gudang", accentColor: T.primarySoft, icon: <IconBox size={22} color={T.primarySoft} /> },
            { id: "d3", label: "Finance", accentColor: T.success, icon: <IconWallet size={22} color={T.success} /> },
            { id: "d4", label: "Audit", accentColor: T.warning, icon: <IconBell size={22} color={T.warning} /> },
          ]}
        />
      </div>

      <DirectorModeStrip
        sceneId="11"
        title="Dual Aspect 9:16 & 16:9 · Ponsel 3D, Bottom Sheet, Tabs & Dock"
        modes={[
          { flag: "--portrait", activeFrom: 0 },
          { flag: "--landscape", activeFrom: portraitCue },
          { flag: "--swipe_action", activeFrom: ponselCue - 12 },
          { flag: "--bottom_sheet", activeFrom: sheetCue - 20 },
          { flag: "--glass_tabs", activeFrom: 24 },
          { flag: "--dock_magnify", activeFrom: dockCue - 30 },
        ]}
        accent={T.primarySoft}
        durationFrames={win.durationInFrames}
        aspect={aspect}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* S12: Hardware GPU Acceleration + Auto Cleanup + Pro Tip Model Rata Kanan   */
/* -------------------------------------------------------------------------- */
export const S12_GpuCleanupAndProTip: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const win = getSceneWindow("S12_GpuCleanupAndProTip");
  const isPortrait = aspect === "portrait";

  const gpuCue = localCue(win, "GPU", 50);
  const cacheCue = localCue(win, "cache", 118);
  const kananCue = localCue(win, "kanan", 185);
  const panelIn = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 17, stiffness: 165 } });
  const kananLit = frame >= kananCue - 18;

  const gpuBarPct = interpolate(frame, [Math.max(10, gpuCue - 20), gpuCue + 25], [15, 100], clamp);

  return (
    <AbsoluteFill>
      <StudioStageBackdrop variant="antigravity-graphite" accent={AGY.green} />

      {/* Subtle Native Antigravity Background Workbench Layer at low contrast */}
      <AbsoluteFill style={{ opacity: 0.14, pointerEvents: "none" }}>
        <AntigravityIdeStage scenario="hardware-gpu" typedChars={999} dataMode="censored" fixApplied />
      </AbsoluteFill>

      <FloatingHeroFrame
        aspect={aspect}
        topOffsetPortrait={135}
        topOffsetLandscape={64}
        maxWidthPortrait={920}
        maxWidthLandscape={1320}
        zIndex={20}
      >
        <div style={{ textAlign: "center", marginBottom: isPortrait ? 26 : 24 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 9999, backgroundColor: AGY.greenSoftBg, border: `1px solid ${AGY.green}66`, marginBottom: 12 }}>
            <AntigravityPrismMark size={16} />
            <span style={{ fontFamily: MONO, fontSize: 13, fontWeight: 700, color: AGY.green }}>
              RENDER LOKAL GPU · CLEANUP OTOMATIS · TIPS ANTIGRAVITY
            </span>
          </div>
          <div style={{ fontFamily: DISPLAY, fontSize: isPortrait ? 42 : 48, fontWeight: 800, letterSpacing: "-0.035em", color: AGY.text }}>
            Render Lokal Kencang &amp; Bersih Tanpa Sisa Sampah
          </div>
        </div>

        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: isPortrait ? "1fr" : "1fr 1fr",
            gap: isPortrait ? 22 : 28,
            opacity: panelIn,
            transform: `translate3d(0, ${(1 - panelIn) * 24}px, 0)`,
          }}
        >
          {/* Left: Hardware GPU Speedup & Auto Cleanup Card */}
          <div
            style={{
              padding: isPortrait ? 24 : 28,
              borderRadius: 22,
              backgroundColor: AGY.surface,
              border: `1px solid ${AGY.borderStrong}`,
              boxShadow: AGY.shadowModal,
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            <div style={{ fontFamily: MONO, fontSize: 13, fontWeight: 700, color: AGY.green }}>
              --hardware_gpu &amp; --auto_cleanup
            </div>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15, marginBottom: 8 }}>
                <span style={{ color: AGY.text, fontWeight: 700 }}>Akselerasi GPU Lokal</span>
                <span style={{ fontFamily: MONO, color: AGY.green, fontWeight: 700 }}>27,1 detik</span>
              </div>
              <div style={{ height: 12, borderRadius: 9999, backgroundColor: AGY.windowBg, overflow: "hidden" }}>
                <div style={{ width: `${gpuBarPct.toFixed(1)}%`, height: "100%", borderRadius: 9999, background: `linear-gradient(90deg, ${AGY.blueSolid}, ${AGY.green})` }} />
              </div>
            </div>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15, marginBottom: 8 }}>
                <span style={{ color: AGY.textMuted }}>CPU Cloud Fallback</span>
                <span style={{ fontFamily: MONO, color: AGY.red }}>205 detik</span>
              </div>
              <div style={{ height: 12, borderRadius: 9999, backgroundColor: AGY.windowBg, overflow: "hidden" }}>
                <div style={{ width: "100%", height: "100%", borderRadius: 9999, backgroundColor: "rgba(242, 139, 130, 0.42)" }} />
              </div>
            </div>
            <div style={{ padding: "12px 16px", borderRadius: 12, backgroundColor: AGY.codeBg, border: `1px solid ${frame >= cacheCue ? AGY.green : AGY.border}`, fontFamily: MONO, fontSize: 13.5, color: frame >= cacheCue ? AGY.green : AGY.textMuted }}>
              {frame >= cacheCue ? "OK: Temp Chrome & PNG cache dibersihkan otomatis." : "Menyiapkan render_director.py cleanup..."}
            </div>
          </div>

          {/* Right: Antigravity Model Selector Tip (Rightmost / Model Rata Kanan) */}
          <div
            style={{
              padding: isPortrait ? 24 : 28,
              borderRadius: 22,
              backgroundColor: AGY.surface,
              border: `1.5px solid ${kananLit ? AGY.amber : AGY.borderStrong}`,
              boxShadow: AGY.shadowModal,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 18,
            }}
          >
            <div>
              <div style={{ fontFamily: MONO, fontSize: 13, fontWeight: 700, color: AGY.amber }}>
                TIPS HASIL MAKSIMAL DI ANTIGRAVITY
              </div>
              <div style={{ fontFamily: DISPLAY, fontSize: 24, fontWeight: 800, color: AGY.text, marginTop: 6 }}>
                Pilih Model Rata Kanan
              </div>
              <div style={{ fontSize: 16, color: AGY.textMuted, marginTop: 6, lineHeight: 1.45 }}>
                Untuk penalaran kode kompleks dan detail sinematografi terbaik, gunakan opsi model paling kanan di selector Antigravity.
              </div>
            </div>

            <div style={{ padding: 14, borderRadius: 16, backgroundColor: AGY.windowBg, border: `1px solid ${AGY.border}`, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              <div style={{ padding: "10px 8px", borderRadius: 10, backgroundColor: AGY.sidebarBg, textAlign: "center", fontFamily: MONO, fontSize: 12.5, color: AGY.textDim }}>
                Fast
              </div>
              <div style={{ padding: "10px 8px", borderRadius: 10, backgroundColor: AGY.sidebarBg, textAlign: "center", fontFamily: MONO, fontSize: 12.5, color: AGY.textMuted }}>
                Balanced
              </div>
              <div
                style={{
                  padding: "10px 8px",
                  borderRadius: 10,
                  backgroundColor: kananLit ? AGY.amberSoftBg : AGY.sidebarBg,
                  border: `1.5px solid ${kananLit ? AGY.amber : AGY.border}`,
                  textAlign: "center",
                  fontFamily: MONO,
                  fontSize: 12.5,
                  fontWeight: 700,
                  color: kananLit ? AGY.amber : AGY.text,
                }}
              >
                Flagship Kanan
              </div>
            </div>
          </div>
        </div>
      </FloatingHeroFrame>

      <DirectorModeStrip
        sceneId="12"
        title="Akselerasi GPU Lokal, Cleanup Cache & Model Rata Kanan"
        modes={[
          { flag: "--hardware_gpu", activeFrom: gpuCue - 16 },
          { flag: "--auto_cleanup", activeFrom: cacheCue - 12 },
        ]}
        accent={AGY.green}
        durationFrames={win.durationInFrames}
        aspect={aspect}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* S13: Public Beta Outro + GitHub Contribution & Traktir Cendol              */
/* -------------------------------------------------------------------------- */
export const S13_BetaOutroAndCta: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  const win = getSceneWindow("S13_BetaOutroAndCta");
  const betaCue = localCue(win, "Beta", 20);
  const githubCue = localCue(win, "GitHub", 140);
  const cendolCue = localCue(win, "cendol", 200);

  return (
    <AbsoluteFill>
      <StudioStageBackdrop variant="obsidian-grid" accent={T.primarySoft} />
      <S10LogoAndCtaOutro aspect={aspect} />
      <DirectorModeStrip
        sceneId="13"
        title="Versi Beta · Terbuka untuk Kontribusi di GitHub"
        modes={[
          { flag: "v1.0-beta", activeFrom: betaCue },
          { flag: "github", activeFrom: githubCue },
          { flag: "open-source", activeFrom: cendolCue },
        ]}
        accent={T.warning}
        durationFrames={win.durationInFrames}
        aspect={aspect}
      />
    </AbsoluteFill>
  );
};
