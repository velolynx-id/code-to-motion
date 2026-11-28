import React from "react";
import { AnimatedNumber } from "../components/DataAndSynergyMotion";
import { DISPLAY, MONO, NEU_BTN_PRIMARY, SANS, T } from "../showcase-v3/theme";
import { VelolynxBrandLogo } from "./VelolynxBrandLogo";
import { VelolynxProductSalesRing } from "./VelolynxProductSalesRing";
import { VelolynxMetaballDock, type PrivacyMode } from "./VelolynxRealChrome";
import { IconBell, IconBox, IconGrid, IconWallet } from "./icons";

/**
 * Exact 1:1 390x844 Mobile Velolynx ERP Screen:
 * - Mobile Floating Topbar (app-shell.tsx lines 1804-1942)
 * - Compact 2x2 Bento KPI Grid (dashboard/page.tsx line 2940)
 * - Penjualan per Kanal Metaball Ring (product-sales-ring.tsx)
 * - Floating G1-smooth Metaball Bottom Dock (metaball-bottom-dock.tsx)
 */
export type MobileRouteScreen = "dashboard" | "inventory" | "finance";

export const VelolynxRealMobile: React.FC<{
  screen?: MobileRouteScreen;
  countFrom?: number;
  chartProgress?: number;
  dockMagnifyProgress?: number;
  activeDockIndex?: number;
  privacyMode?: PrivacyMode;
  extraBottomPad?: number;
}> = ({
  screen = "dashboard",
  countFrom = -30,
  chartProgress = 1,
  dockMagnifyProgress,
  activeDockIndex,
  privacyMode = "censored",
  extraBottomPad = 0,
}) => {
  const resolvedDockIdx =
    activeDockIndex ?? (screen === "inventory" ? 1 : screen === "finance" ? 2 : 0);

  return (
    <div
      style={{
        width: 390,
        height: 844,
        backgroundColor: T.surfaceBase,
        color: T.text,
        fontFamily: SANS,
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Mobile Floating Topbar (safe-area offset below OS Dynamic Island/clock) */}
      <div style={{ padding: "50px 12px 6px", flexShrink: 0 }}>
        <div
          style={{
            height: 50,
            borderRadius: 18,
            backgroundColor: "rgba(17, 22, 34, 0.92)",
            border: "1px solid rgb(30, 41, 59)",
            boxShadow: "0 14px 36px rgba(0,0,0,0.65)",
            padding: "0 12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 11,
                backgroundColor: "rgba(59, 130, 246, 0.12)",
                border: "1px solid rgba(59, 130, 246, 0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: T.primary,
              }}
            >
              <VelolynxBrandLogo size={17} color={T.primary} />
            </div>
            <div>
              <div style={{ fontSize: 10, fontWeight: 800, color: T.primary, letterSpacing: "0.06em" }}>
                ENTERPRISE STORE
              </div>
              <div style={{ fontFamily: DISPLAY, fontSize: 13.5, fontWeight: 800, color: T.text }}>
                {privacyMode === "mock" ? "Toko Contoh" : "Brand Partner"}
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 10,
                backgroundColor: T.muted,
                border: `1px solid ${T.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <IconGrid size={13} color={T.primary} />
            </div>
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 10,
                backgroundColor: "rgba(244, 63, 94, 0.12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <IconBell size={13} color={T.danger} />
            </div>
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 10,
                backgroundColor: "rgba(59,130,246,0.14)",
                border: "1px solid rgba(59,130,246,0.28)",
                color: T.primarySoft,
                fontSize: 12,
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              B
            </div>
          </div>
        </div>
      </div>

      {/* Main Scroll Area */}
      <div style={{ flex: 1, padding: `4px 14px ${90 + extraBottomPad}px`, display: "flex", flexDirection: "column", gap: 9 }}>
        {screen === "inventory" ? (
          <>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, color: T.cyan, letterSpacing: "0.06em" }}>
                  GUDANG · WMS MOBILE
                </div>
                <div style={{ fontFamily: DISPLAY, fontSize: 17, fontWeight: 800, color: T.text }}>
                  Katalog &amp; Master SKU
                </div>
              </div>
              <span
                style={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  color: "#ffffff",
                  background: NEU_BTN_PRIMARY.background,
                  border: NEU_BTN_PRIMARY.border,
                  boxShadow: NEU_BTN_PRIMARY.boxShadow,
                  padding: "6px 11px",
                  borderRadius: 9999,
                }}
              >
                + Tambah
              </span>
            </div>

            <div
              style={{
                padding: "9px 12px",
                borderRadius: 14,
                backgroundColor: T.surfaceInset,
                boxShadow: T.shadowInset,
                fontSize: 11.5,
                color: T.textDim,
              }}
            >
              Cari barcode 82EBS atau Master SKU...
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
              {[
                { name: "RUBELLE TOP", barcode: "82EBS", stock: "148 pcs", status: "Aktif", statusColor: T.success, hpp: "Rp 64.500" },
                { name: "MAURA BLOUSE", barcode: "44MPS", stock: "6 pcs", status: "Kritis", statusColor: T.danger, hpp: "Rp 72.000" },
                { name: "VELO OUTER", barcode: "19KLT", stock: "89 pcs", status: "Aktif", statusColor: T.success, hpp: "Rp 112.000" },
              ].map((sku) => (
                <div
                  key={sku.barcode}
                  style={{
                    padding: "12px 13px",
                    borderRadius: 18,
                    backgroundColor: T.surfaceRaised,
                    border: "1px solid rgba(255, 255, 255, 0.06)",
                    boxShadow: T.shadowRaised,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: MONO, fontSize: 10.5, fontWeight: 700, color: T.cyan }}>
                      BARCODE: {sku.barcode}
                    </div>
                    <div style={{ fontFamily: DISPLAY, fontSize: 14, fontWeight: 800, color: T.text, marginTop: 2 }}>
                      {sku.name}
                    </div>
                    <div style={{ fontSize: 11, color: T.textMuted, marginTop: 2 }}>
                      Stok: {sku.stock} · <span style={{ color: sku.statusColor, fontWeight: 700 }}>{sku.status}</span>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 10, color: T.textMuted }}>HPP</div>
                    <div style={{ fontFamily: MONO, fontSize: 13.5, fontWeight: 700, color: T.text }}>{sku.hpp}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : screen === "finance" ? (
          <>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, color: T.success, letterSpacing: "0.06em" }}>
                  KEUANGAN · FMS MOBILE
                </div>
                <div style={{ fontFamily: DISPLAY, fontSize: 17, fontWeight: 800, color: T.text }}>
                  Arus Kas &amp; Rekonsiliasi
                </div>
              </div>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: T.success,
                  backgroundColor: "rgba(16,185,129,0.12)",
                  border: "1px solid rgba(16,185,129,0.25)",
                  padding: "3px 9px",
                  borderRadius: 9999,
                }}
              >
                API Resmi
              </span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
              <div
                style={{
                  padding: "11px 12px",
                  borderRadius: 18,
                  backgroundColor: T.surfaceRaised,
                  border: "1px solid rgba(255, 255, 255, 0.06)",
                  boxShadow: T.shadowRaised,
                }}
              >
                <div style={{ fontSize: 10.5, fontWeight: 700, color: T.textMuted }}>Escrow Cair</div>
                <div style={{ fontFamily: DISPLAY, fontSize: 14, fontWeight: 800, color: T.success, marginTop: 4 }}>
                  Rp 48.750.000
                </div>
              </div>
              <div
                style={{
                  padding: "11px 12px",
                  borderRadius: 18,
                  backgroundColor: T.surfaceRaised,
                  border: "1px solid rgba(255, 255, 255, 0.06)",
                  boxShadow: T.shadowRaised,
                }}
              >
                <div style={{ fontSize: 10.5, fontWeight: 700, color: T.textMuted }}>Margin Bersih</div>
                <div style={{ fontFamily: DISPLAY, fontSize: 14, fontWeight: 800, color: T.cyan, marginTop: 4 }}>
                  28,4% Net
                </div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
              {[
                { title: "Shopee #SHP-9921", sub: "Settlement API Cocok", amount: "Rp 1.450.000", tag: "Cocok", c: T.success },
                { title: "TikTok #TTS-4410", sub: "Settlement API Cocok", amount: "Rp 980.000", tag: "Cocok", c: T.success },
                { title: "Operasional & Gaji", sub: "Biaya tetap & potongan BPJS", amount: "Rp 12.400.000", tag: "Tercatat", c: T.primarySoft },
              ].map((tx) => (
                <div
                  key={tx.title}
                  style={{
                    padding: "12px 13px",
                    borderRadius: 18,
                    backgroundColor: T.surfaceRaised,
                    border: "1px solid rgba(255, 255, 255, 0.06)",
                    boxShadow: T.shadowRaised,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: DISPLAY, fontSize: 13.5, fontWeight: 800, color: T.text }}>
                      {tx.title}
                    </div>
                    <div style={{ fontSize: 11, color: T.textMuted, marginTop: 2 }}>{tx.sub}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: MONO, fontSize: 12.5, fontWeight: 700, color: T.text }}>{tx.amount}</div>
                    <div style={{ fontFamily: MONO, fontSize: 10.5, fontWeight: 700, color: tx.c, marginTop: 2 }}>{tx.tag}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, color: T.textMuted, letterSpacing: "0.06em" }}>
                  BRAND PARTNER · OWNER
                </div>
                <div style={{ fontFamily: DISPLAY, fontSize: 17, fontWeight: 800, color: T.text }}>
                  Jumat, 27 Nov 2026
                </div>
              </div>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: T.success,
                  backgroundColor: "rgba(16,185,129,0.12)",
                  border: "1px solid rgba(16,185,129,0.25)",
                  padding: "3px 9px",
                  borderRadius: 9999,
                }}
              >
                Sinkron Aktif
              </span>
            </div>

            {/* 2x2 Bento KPI Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[
                { label: "Omzet Toko", val: 148920000, rupiah: true, delta: "+18.4%", color: T.primary, icon: <IconWallet size={13} color={T.primary} /> },
                { label: "Laba Kotor", val: 64250000, rupiah: true, delta: "+21.2%", color: T.success, icon: <IconWallet size={13} color={T.success} /> },
                { label: "Laba Bersih", val: 42800000, rupiah: true, delta: "+16.8%", color: T.violet, icon: <IconWallet size={13} color={T.violet} /> },
                { label: "Order Valid", val: 1842, rupiah: false, delta: "+14.5%", color: T.cyan, icon: <IconBox size={13} color={T.cyan} /> },
              ].map((k) => (
                <div
                  key={k.label}
                  style={{
                    padding: "11px 12px",
                    borderRadius: 18,
                    backgroundColor: T.surfaceRaised,
                    border: "1px solid rgba(255, 255, 255, 0.06)",
                    boxShadow: T.shadowRaised,
                    display: "flex",
                    flexDirection: "column",
                    gap: 5,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 10.5, fontWeight: 700, color: T.textMuted }}>{k.label}</span>
                    {k.icon}
                  </div>
                  <div style={{ fontFamily: DISPLAY, fontSize: 14.5, fontWeight: 800, color: T.text }}>
                    {k.rupiah ? (
                      <AnimatedNumber value={k.val} from={0} startFrame={countFrom} durationFrames={28} prefix="Rp " locale="id-ID" />
                    ) : (
                      <span>1.842 Order</span>
                    )}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontFamily: MONO, fontSize: 9.5, fontWeight: 700, color: T.success }}>
                      {k.delta}
                    </span>
                    <div style={{ width: 46, height: 4, borderRadius: 9999, backgroundColor: T.muted, overflow: "hidden" }}>
                      <div style={{ width: "78%", height: "100%", backgroundColor: k.color, borderRadius: 9999 }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Penjualan per Kanal Card */}
            <div
              style={{
                padding: "12px 14px 8px",
                borderRadius: 22,
                backgroundColor: T.surfaceRaised,
                border: "1px solid rgba(255,255,255,0.06)",
                boxShadow: T.shadowRaised,
                display: "flex",
                flexDirection: "column",
                gap: 2,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: DISPLAY, fontSize: 13.5, fontWeight: 800, color: T.text }}>
                  Penjualan per Kanal
                </span>
                <span style={{ fontFamily: MONO, fontSize: 10, color: T.primarySoft }}>
                  Shopee + TikTok
                </span>
              </div>
              <VelolynxProductSalesRing animProgress={chartProgress} width={296} height={extraBottomPad > 0 ? 174 : 206} />
            </div>
          </>
        )}
      </div>

      {/* Exact Floating G1-Smooth Metaball Bottom Dock */}
      <div
        style={{
          position: "absolute",
          bottom: 12,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          zIndex: 50,
        }}
      >
        <VelolynxMetaballDock
          activeIndex={resolvedDockIdx}
          width={344}
          magnifyProgress={dockMagnifyProgress}
        />
      </div>
    </div>
  );
};
