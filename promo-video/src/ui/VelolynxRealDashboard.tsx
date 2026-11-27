import React from "react";
import { AnimatedNumber } from "../components/DataAndSynergyMotion";
import { BorderBeamCard, PrivacyBlurMask } from "../components/MotionShowcasePrimitives";
import { FocusRegion } from "../components/UnifiedPageCamera";
import { DISPLAY, MONO, SANS, T } from "../showcase-v3/theme";
import { VelolynxProductSalesRing } from "./VelolynxProductSalesRing";
import { VelolynxDesktopSidebar, VelolynxDesktopTopbar, type PrivacyMode } from "./VelolynxRealChrome";
import { IconBox, IconGrid, IconStore, IconWallet } from "./icons";

const TREND_COLS = [
  { day: "02", dots: 4 },
  { day: "04", dots: 5 },
  { day: "06", dots: 4 },
  { day: "08", dots: 6 },
  { day: "10", dots: 7 },
  { day: "12", dots: 5 },
  { day: "14", dots: 6 },
  { day: "16", dots: 7 },
  { day: "18", dots: 6 },
  { day: "20", dots: 8 },
  { day: "22", dots: 7 },
  { day: "24", dots: 8 },
  { day: "25", dots: 7 },
  { day: "26", dots: 8 },
  { day: "27", dots: 8 },
];

const SHOPEE_PTS = [18, 26, 22, 34, 42, 38, 52, 64, 58, 72];
const TIKTOK_PTS = [12, 16, 19, 24, 28, 31, 37, 45, 48, 54];

/**
 * Exact 1:1 mirror of src/app/dashboard/page.tsx + src/components/dashboard/revello-analytics-section.tsx (1440x960).
 */
export const VelolynxRealDashboard: React.FC<{
  privacyMode?: PrivacyMode;
  animateNumbersFrom?: number;
  chartProgress?: number; // 0..1
  crosshairProgress?: number; // 0..1 optional sweeping crosshair inside Bezier card
  focusKpiIndex?: number; // optional index wrapped in FocusRegion (native DOM in-place)
  borderBeamKpiIndex?: number; // optional index wrapped in BorderBeamCard
  scrollOffsetY?: number; // vertical canvas scroll offset (px) to reveal Row 2 widgets
  showRightStoreDropdown?: boolean;
}> = ({
  privacyMode = "censored",
  animateNumbersFrom,
  chartProgress = 1,
  crosshairProgress,
  focusKpiIndex,
  borderBeamKpiIndex,
  scrollOffsetY = 0,
  showRightStoreDropdown = false,
}) => {
  const isMock = privacyMode === "mock";
  const kpiCards = [
    {
      label: "Omzet Penjualan Toko",
      rawNumber: isMock ? 68400000 : 148920000,
      isRupiah: true,
      delta: "+18.4%",
      prev: isMock ? "Bln lalu: Rp 57.700.000" : "Bln lalu: Rp 125.780.000",
      fillPct: 86,
      color: T.primary,
      soft: "rgba(59, 130, 246, 0.12)",
      icon: <IconStore size={15} color={T.primary} />,
    },
    {
      label: "Estimasi Laba Kotor",
      rawNumber: isMock ? 29100000 : 64250000,
      isRupiah: true,
      delta: "+21.2%",
      prev: isMock ? "Bln lalu: Rp 24.000.000" : "Bln lalu: Rp 53.010.000",
      fillPct: 82,
      color: T.success,
      soft: "rgba(16, 185, 129, 0.12)",
      icon: <IconWallet size={15} color={T.success} />,
    },
    {
      label: "Estimasi Laba Bersih Toko",
      rawNumber: isMock ? 19450000 : 42800000,
      isRupiah: true,
      delta: "+16.8%",
      prev: isMock ? "Bln lalu: Rp 16.650.000" : "Bln lalu: Rp 36.640.000",
      fillPct: 78,
      color: T.violet,
      soft: "rgba(167, 139, 250, 0.14)",
      icon: <IconGrid size={15} color={T.violet} />,
    },
    {
      label: "Pesanan & Paket Gudang",
      rawNumber: isMock ? 912 : 1842,
      isRupiah: false,
      suffix: " Order • 164 Scan",
      delta: "+14.5%",
      prev: isMock ? "Bln lalu: 796 order" : "Bln lalu: 1.608 order",
      fillPct: 88,
      color: T.cyan,
      soft: "rgba(34, 211, 238, 0.12)",
      icon: <IconBox size={15} color={T.cyan} />,
    },
  ];

  // Build dual Bezier SVG paths (520 x 145)
  const plotW = 520;
  const plotH = 140;
  const buildPts = (arr: number[]) =>
    arr.map((v, i) => ({
      x: (i / (arr.length - 1)) * plotW,
      y: plotH - (v / 80) * (plotH - 18) - 8,
    }));
  const shopeePts = buildPts(SHOPEE_PTS);
  const tiktokPts = buildPts(TIKTOK_PTS);
  const toSmoothSvg = (pts: Array<{ x: number; y: number }>) => {
    let d = `M ${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
      const prev = pts[i - 1];
      const cur = pts[i];
      const cx = ((prev.x + cur.x) / 2).toFixed(1);
      d += ` C ${cx},${prev.y.toFixed(1)} ${cx},${cur.y.toFixed(1)} ${cur.x.toFixed(1)},${cur.y.toFixed(1)}`;
    }
    return d;
  };
  const shopeeLine = toSmoothSvg(shopeePts);
  const tiktokLine = toSmoothSvg(tiktokPts);

  const riderT = Math.max(0.08, Math.min(0.96, crosshairProgress ?? 0.72));
  const riderX = riderT * plotW;
  const riderIdx = Math.min(SHOPEE_PTS.length - 1, Math.round(riderT * (SHOPEE_PTS.length - 1)));
  const riderShopeePt = shopeePts[riderIdx];
  const riderTiktokPt = tiktokPts[riderIdx];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: T.surfaceBase,
        color: T.text,
        fontFamily: SANS,
        display: "flex",
        overflow: "hidden",
      }}
    >
      {/* Left Desktop Sidebar (222px) */}
      <VelolynxDesktopSidebar activeId="dashboard" privacyMode={privacyMode} />

      {/* Main Content Workspace */}
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        <VelolynxDesktopTopbar pageTitle="Dashboard" hasSidebar={false} privacyMode={privacyMode} />

        {/* Scrollable Content Under Topbar (Exact dashboard/page.tsx layout) */}
        <div
          style={{
            padding: "82px 26px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
            transform: scrollOffsetY !== 0 ? `translate3d(0, ${-scrollOffsetY}px, 0)` : undefined,
          }}
        >
          {/* Cockpit Header Strip */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div style={{ fontSize: 10.5, fontWeight: 700, color: T.textMuted, letterSpacing: "0.06em" }}>
                {isMock ? "MITRA DEMO · OWNER" : "BRAND PARTNER · OWNER"}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <span style={{ fontFamily: DISPLAY, fontSize: 21, fontWeight: 800, color: T.text, letterSpacing: "-0.025em" }}>
                  Jumat, 27 November 2026
                </span>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "3px 10px",
                    borderRadius: 9999,
                    backgroundColor: "rgba(16, 185, 129, 0.12)",
                    border: "1px solid rgba(16, 185, 129, 0.25)",
                    color: T.success,
                    fontSize: 11,
                    fontWeight: 700,
                  }}
                >
                  <span style={{ width: 7, height: 7, borderRadius: 9999, backgroundColor: T.success }} />
                  Sinkronisasi Aktif
                </span>
                {/* AppSelect Tactile Neumorphic Store Selector */}
                <div
                  style={{
                    height: 32,
                    padding: "0 12px",
                    borderRadius: 11,
                    backgroundColor: T.surfaceInset,
                    border: showRightStoreDropdown ? `1.5px solid ${T.cyan}` : "1px solid rgba(255,255,255,0.08)",
                    boxShadow: T.shadowInset,
                    fontSize: 11.5,
                    fontWeight: 600,
                    color: T.text,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <span>Semua Toko Terhubung</span>
                  <span style={{ color: T.textMuted, fontSize: 10 }}>v</span>
                </div>
                <div
                  style={{
                    height: 32,
                    padding: "0 11px",
                    borderRadius: 11,
                    backgroundColor: T.surfaceInset,
                    border: "1px solid rgba(255,255,255,0.08)",
                    boxShadow: T.shadowInset,
                    fontSize: 11.5,
                    fontWeight: 600,
                    color: T.text,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <span>Nov 2026</span>
                  <span style={{ color: T.textMuted, fontSize: 10 }}>v</span>
                </div>
              </div>
            </div>

            {/* Live Search Box with / kbd */}
            <div
              style={{
                width: 220,
                height: 36,
                borderRadius: 12,
                backgroundColor: T.surfaceInset,
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: T.shadowInset,
                padding: "0 12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontSize: 12,
                color: T.textDim,
              }}
            >
              <span>Cari SKU / Resi...</span>
              <span
                style={{
                  fontFamily: MONO,
                  fontSize: 10.5,
                  padding: "1px 6px",
                  borderRadius: 5,
                  backgroundColor: T.muted,
                  border: `1px solid ${T.border}`,
                  color: T.textMuted,
                }}
              >
                /
              </span>
            </div>
          </div>

          {/* Row 1: 4 Executive KPI Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
            {kpiCards.map((kpi, idx) => {
              const cardContent = (
                <div
                  style={{
                    padding: "16px 18px",
                    borderRadius: 22,
                    backgroundColor: T.surfaceRaised,
                    border: "1px solid rgba(255, 255, 255, 0.06)",
                    boxShadow: T.shadowRaised,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 10,
                    height: "100%",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 12,
                        backgroundColor: kpi.soft,
                        border: `1px solid ${kpi.color}33`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {kpi.icon}
                    </div>
                    <span style={{ fontSize: 11.5, fontWeight: 700, color: T.textMuted }}>
                      {kpi.label}
                    </span>
                  </div>

                  <div>
                    <div
                      style={{
                        fontFamily: DISPLAY,
                        fontSize: kpi.isRupiah ? 20 : 18,
                        fontWeight: 800,
                        color: T.text,
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {privacyMode === "censored" && idx === 2 ? (
                        <PrivacyBlurMask blurPx={6} variant="inline" showBadge badgeText="PRIVASI">
                          <span>Rp 42.800.000</span>
                        </PrivacyBlurMask>
                      ) : animateNumbersFrom !== undefined && kpi.isRupiah ? (
                        <AnimatedNumber
                          value={kpi.rawNumber}
                          from={12400000}
                          startFrame={animateNumbersFrom}
                          durationFrames={32}
                          prefix="Rp "
                          locale="id-ID"
                        />
                      ) : kpi.isRupiah ? (
                        `Rp ${new Intl.NumberFormat("id-ID").format(kpi.rawNumber)}`
                      ) : (
                        `${new Intl.NumberFormat("id-ID").format(kpi.rawNumber)}${kpi.suffix || ""}`
                      )}
                    </div>

                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 8 }}>
                      <span
                        style={{
                          fontFamily: MONO,
                          fontSize: 10.5,
                          fontWeight: 700,
                          color: T.success,
                          backgroundColor: "rgba(16, 185, 129, 0.12)",
                          border: "1px solid rgba(16, 185, 129, 0.22)",
                          padding: "2px 6px",
                          borderRadius: 6,
                        }}
                      >
                        {kpi.delta}
                      </span>
                      <span style={{ fontSize: 10, color: T.textMuted }}>{kpi.prev}</span>
                    </div>

                    <div style={{ height: 5, borderRadius: 9999, backgroundColor: T.muted, overflow: "hidden", marginTop: 7 }}>
                      <div
                        style={{
                          width: `${kpi.fillPct}%`,
                          height: "100%",
                          backgroundColor: T.primary,
                          borderRadius: 9999,
                        }}
                      />
                    </div>
                  </div>
                </div>
              );

              if (borderBeamKpiIndex === idx) {
                return (
                  <BorderBeamCard
                    key={kpi.label}
                    width="100%"
                    padding={0}
                    borderRadius={22}
                    startFrame={0}
                    speedDegPerFrame={6.5}
                    beamColor={T.cyan}
                    secondaryBeamColor={T.primary}
                    surfaceBg="transparent"
                    baseBorderColor="transparent"
                  >
                    {cardContent}
                  </BorderBeamCard>
                );
              }
              if (focusKpiIndex === idx) {
                return (
                  <FocusRegion
                    key={kpi.label}
                    focus={1}
                    fStop={2.2}
                    popScale={1.03}
                    accentColor={T.cyan}
                    glowColor="rgba(59, 130, 246, 0.36)"
                    sweepFrame={6}
                    borderRadius={22}
                  >
                    {cardContent}
                  </FocusRegion>
                );
              }
              return <React.Fragment key={kpi.label}>{cardContent}</React.Fragment>;
            })}
          </div>

          {/* Row 2: 12-Col RevelloAnalyticsSection (Penjualan per Kanal [5] + Tren Omzet Harian Dot-Matrix [7]) */}
          <div style={{ display: "grid", gridTemplateColumns: "5fr 7fr", gap: 16 }}>
            {/* Card 1: Penjualan per Kanal (Metaball Ring) */}
            <section
              style={{
                padding: "18px 20px",
                borderRadius: 24,
                backgroundColor: T.surfaceRaised,
                border: "1px solid rgba(255, 255, 255, 0.06)",
                boxShadow: T.shadowRaised,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 8,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontFamily: DISPLAY, fontSize: 15, fontWeight: 800, color: T.text }}>
                    Penjualan per Kanal
                  </div>
                  <div style={{ fontSize: 11, color: T.textMuted }}>
                    Shopee &amp; TikTok Shop · Ring Proporsi Terjual
                  </div>
                </div>
                <span
                  style={{
                    fontFamily: MONO,
                    fontSize: 10.5,
                    fontWeight: 700,
                    color: T.success,
                    backgroundColor: "rgba(16,185,129,0.12)",
                    padding: "3px 8px",
                    borderRadius: 8,
                  }}
                >
                  +19.4%
                </span>
              </div>

              <VelolynxProductSalesRing animProgress={chartProgress} width={332} height={240} />
            </section>

            {/* Card 2: Tren Omzet Harian (Velolynx Real Dot-Matrix Density Grid) */}
            <section
              style={{
                padding: "18px 20px",
                borderRadius: 24,
                backgroundColor: T.surfaceRaised,
                border: "1px solid rgba(255, 255, 255, 0.06)",
                boxShadow: T.shadowRaised,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontFamily: DISPLAY, fontSize: 15, fontWeight: 800, color: T.text }}>
                    Tren Omzet Harian
                  </div>
                  <div style={{ fontSize: 11, color: T.textMuted }}>
                    Kepadatan aktual harian vs rata-rata bulan lalu
                  </div>
                </div>
                <div style={{ display: "flex", gap: 4, padding: 3, borderRadius: 10, backgroundColor: T.surfaceInset, boxShadow: T.shadowInset }}>
                  <span style={{ padding: "4px 10px", borderRadius: 7, backgroundColor: T.primary, color: "#ffffff", fontSize: 10.5, fontWeight: 700 }}>
                    Omzet
                  </span>
                  <span style={{ padding: "4px 10px", fontSize: 10.5, fontWeight: 600, color: T.textMuted }}>
                    Order
                  </span>
                </div>
              </div>

              <div style={{ display: "flex", gap: 14, alignItems: "flex-end" }}>
                {/* Y-Axis Scale Labels */}
                <div
                  style={{
                    width: 44,
                    height: 170,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    fontFamily: MONO,
                    fontSize: 10,
                    color: T.textDim,
                    textAlign: "right",
                  }}
                >
                  <span>12 jt</span>
                  <span>8 jt</span>
                  <span>4 jt</span>
                  <span>0</span>
                </div>

                {/* 15 Dot-Matrix Columns */}
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
                  <div style={{ display: "grid", gridTemplateColumns: `repeat(${TREND_COLS.length}, 1fr)`, gap: 6, height: 170, alignItems: "end" }}>
                    {TREND_COLS.map((col, ci) => {
                      const threshold = (ci + 1) / TREND_COLS.length;
                      const colActiveDots = chartProgress >= threshold - 0.12 ? col.dots : Math.max(1, Math.round(col.dots * chartProgress));
                      const selected = ci === TREND_COLS.length - 1;
                      return (
                        <div
                          key={col.day}
                          style={{
                            display: "flex",
                            flexDirection: "column-reverse",
                            alignItems: "center",
                            gap: 5,
                            padding: "4px 0",
                            borderRadius: 8,
                            backgroundColor: selected ? "rgba(59, 130, 246, 0.14)" : "transparent",
                          }}
                        >
                          {Array.from({ length: 8 }).map((__, ri) => {
                            const active = ri < colActiveDots;
                            const isBenchmark = ri === 5;
                            const op = !active ? 0.14 : ri < 3 ? 0.96 : ri < 6 ? 0.74 : 0.48;
                            return (
                              <span
                                key={ri}
                                style={{
                                  width: 11,
                                  height: 11,
                                  borderRadius: 9999,
                                  backgroundColor: active ? T.primary : "#64748b",
                                  opacity: op,
                                  boxShadow: isBenchmark ? `0 0 0 1.5px ${T.cyan}` : undefined,
                                }}
                              />
                            );
                          })}
                        </div>
                      );
                    })}
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: `repeat(${TREND_COLS.length}, 1fr)`, textAlign: "center", fontFamily: MONO, fontSize: 9.5, color: T.textMuted }}>
                    {TREND_COLS.map((c) => (
                      <span key={c.day}>{c.day}</span>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Row 3: Perbandingan Order Valid per Marketplace [7] + Kalender Operasional [5] */}
          <div style={{ display: "grid", gridTemplateColumns: "7fr 5fr", gap: 16 }}>
            <section
              style={{
                padding: "18px 20px",
                borderRadius: 24,
                backgroundColor: T.surfaceRaised,
                border: "1px solid rgba(255, 255, 255, 0.06)",
                boxShadow: T.shadowRaised,
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontFamily: DISPLAY, fontSize: 15, fontWeight: 800, color: T.text }}>
                    Perbandingan Order Valid per Marketplace
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 4, fontSize: 11.5 }}>
                    <span style={{ color: T.primarySoft, fontWeight: 700 }}>Shopee: {SHOPEE_PTS[riderIdx] * 14} order</span>
                    <span style={{ color: T.violet, fontWeight: 700 }}>TikTok Shop: {TIKTOK_PTS[riderIdx] * 12} order</span>
                  </div>
                </div>
                <span style={{ fontFamily: MONO, fontSize: 11, color: T.cyan, fontWeight: 700 }}>
                  Total: 1.842 order
                </span>
              </div>

              <svg viewBox={`0 0 ${plotW} ${plotH}`} style={{ width: "100%", height: 145, overflow: "visible" }}>
                <path d={shopeeLine} fill="none" stroke={T.primary} strokeWidth={3} strokeLinecap="round" />
                <path d={tiktokLine} fill="none" stroke={T.violet} strokeWidth={2.6} strokeLinecap="round" />
                {crosshairProgress !== undefined ? (
                  <>
                    <line x1={riderX} y1={0} x2={riderX} y2={plotH} stroke={T.cyan} strokeWidth={1.5} strokeDasharray="4 4" />
                    <circle cx={riderShopeePt.x} cy={riderShopeePt.y} r={5.5} fill={T.primary} stroke="#ffffff" strokeWidth={2} />
                    <circle cx={riderTiktokPt.x} cy={riderTiktokPt.y} r={5} fill={T.violet} stroke="#ffffff" strokeWidth={2} />
                  </>
                ) : null}
              </svg>
            </section>

            {/* Kalender Operasional */}
            <section
              style={{
                padding: "18px 20px",
                borderRadius: 24,
                backgroundColor: T.surfaceRaised,
                border: "1px solid rgba(255, 255, 255, 0.06)",
                boxShadow: T.shadowRaised,
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontFamily: DISPLAY, fontSize: 15, fontWeight: 800, color: T.text }}>
                  Kalender Operasional
                </div>
                <span style={{ fontFamily: MONO, fontSize: 11, color: T.primarySoft, backgroundColor: "rgba(59,130,246,0.12)", padding: "2px 9px", borderRadius: 9999 }}>
                  Nov 2026
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 5, textAlign: "center", fontSize: 10, fontWeight: 700, color: T.textDim }}>
                {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 5 }}>
                {Array.from({ length: 28 }).map((_, i) => {
                  const day = i + 1;
                  const active = day === 27;
                  return (
                    <div
                      key={day}
                      style={{
                        height: 26,
                        borderRadius: 8,
                        backgroundColor: active ? T.primary : T.muted,
                        color: active ? "#ffffff" : T.text,
                        fontSize: 11,
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {day}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
