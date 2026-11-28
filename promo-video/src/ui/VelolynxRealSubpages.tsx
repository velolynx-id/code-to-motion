import React from "react";
import { BorderBeamCard, MorphStateButton, PrivacyBlurMask } from "../components/MotionShowcasePrimitives";
import { TouchEffectSurface } from "../components/TouchEffectSurface";
import { FocusRegion } from "../components/UnifiedPageCamera";
import { DISPLAY, MONO, NEU_BTN_PRIMARY, rupiah, SANS, T } from "../showcase-v3/theme";
import { VelolynxDesktopTopbar, VelolynxModuleSubNav, type PrivacyMode } from "./VelolynxRealChrome";
import { IconBox, IconFactory, IconStore } from "./icons";

/**
 * Exact 1:1 mirror of src/app/inventory/page.tsx (1440x960 Subpage Shell without sidebar + ModuleSubNav + Flutter Hero Card).
 */
export const VelolynxRealInventory: React.FC<{
  activeSubNavHref?: string;
  highlightSkuCode?: string;
  beamAddButton?: boolean;
  beamManifestRow?: boolean;
  privacyMode?: PrivacyMode;
  warehouseFilterSlot?: React.ReactNode;
  addButtonSlot?: React.ReactNode;
}> = ({
  activeSubNavHref = "/inventory",
  highlightSkuCode,
  beamAddButton = false,
  beamManifestRow = false,
  privacyMode = "censored",
  warehouseFilterSlot,
  addButtonSlot,
}) => {
  const skus = [
    {
      sku: "RUBELLE TOP",
      barcode: "82EBS",
      rack: "Rak A-02",
      qty: "142 pcs",
      hpp: 82000,
      status: "Aktif",
      statusColor: T.success,
    },
    {
      sku: "MARLO KNIT",
      barcode: "44MPS",
      rack: "Rak A-02",
      qty: "6 pcs",
      hpp: 94500,
      status: "Stok Kritis",
      statusColor: T.danger,
    },
    {
      sku: "VELO OUTER",
      barcode: "19KLT",
      rack: "Rak B-01",
      qty: "89 pcs",
      hpp: 112000,
      status: "Aktif",
      statusColor: T.success,
    },
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: T.surfaceBase,
        color: T.text,
        fontFamily: SANS,
        overflow: "hidden",
      }}
    >
      <VelolynxDesktopTopbar pageTitle="Katalog Master SKU" hasSidebar={false} privacyMode={privacyMode} />

      <div style={{ padding: "84px 36px 24px", display: "flex", flexDirection: "column", gap: 18 }}>
        {/* ModuleSubNav WMS */}
        <VelolynxModuleSubNav module="wms" activeHref={activeSubNavHref} />

        {/* Flutter Hero Card (inventory/page.tsx line 921) */}
        <div
          style={{
            padding: "22px 24px",
            borderRadius: 24,
            backgroundColor: T.surfaceRaised,
            border: "1px solid rgba(255, 255, 255, 0.06)",
            boxShadow: T.shadowRaised,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 16,
                  backgroundColor: "rgba(59, 130, 246, 0.14)",
                  border: "1px solid rgba(59, 130, 246, 0.25)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <IconBox size={22} color={T.primary} />
              </div>
              <div>
                <div style={{ fontFamily: DISPLAY, fontSize: 18, fontWeight: 800, color: T.text }}>
                  Katalog Produk &amp; Master SKU
                </div>
                <div style={{ fontSize: 12, color: T.textMuted, marginTop: 2 }}>
                  Pemisahan ketat Barcode Fisik (82EBS) vs Induk Model Master SKU &amp; HPP Valuasi Gudang
                </div>
              </div>
            </div>

            <div style={{ padding: "7px 13px", borderRadius: 12, backgroundColor: T.surfaceInset, boxShadow: T.shadowInset, fontFamily: MONO, fontSize: 11.5, color: T.textMuted }}>
              Semua Gudang Aktif
            </div>
          </div>

          {/* 3 Metric Stat Chips (neu-inset) */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
            {[
              { val: "42", lbl: "Total Produk Induk", c: T.success },
              { val: "186", lbl: "Total Varian Gudang", c: T.primarySoft },
              { val: "6", lbl: "Peringatan Stok Kritis", c: T.warning },
            ].map((st) => (
              <div
                key={st.lbl}
                style={{
                  padding: "12px 14px",
                  borderRadius: 16,
                  backgroundColor: T.surfaceInset,
                  boxShadow: T.shadowInset,
                  textAlign: "center",
                }}
              >
                <div style={{ fontFamily: DISPLAY, fontSize: 18, fontWeight: 800, color: st.c }}>
                  {st.val}
                </div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: T.textMuted, marginTop: 2 }}>
                  {st.lbl}
                </div>
              </div>
            ))}
          </div>

          {/* Action Pills + Mode Switcher Toggle */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              {[
                { lbl: "Ekspor Excel", bg: "rgba(16,185,129,0.12)", fg: T.success, bd: "rgba(16,185,129,0.28)" },
                { lbl: "Impor SKU", bg: "rgba(20,184,166,0.12)", fg: "#2dd4bf", bd: "rgba(20,184,166,0.28)" },
                { lbl: "Koreksi Stok (Opname)", bg: "rgba(59,130,246,0.12)", fg: T.primarySoft, bd: "rgba(59,130,246,0.28)" },
                { lbl: "Cetak Label Barcode", bg: "rgba(99,102,241,0.12)", fg: T.violet, bd: "rgba(99,102,241,0.28)" },
              ].map((b) => (
                <span
                  key={b.lbl}
                  style={{
                    padding: "8px 13px",
                    borderRadius: 13,
                    backgroundColor: b.bg,
                    border: `1px solid ${b.bd}`,
                    color: b.fg,
                    fontSize: 11.5,
                    fontWeight: 700,
                  }}
                >
                  {b.lbl}
                </span>
              ))}
            </div>

            <div style={{ display: "flex", gap: 4, padding: 4, borderRadius: 14, backgroundColor: T.surfaceInset, boxShadow: T.shadowInset }}>
              <span style={{ padding: "6px 12px", borderRadius: 10, backgroundColor: T.primary, color: "#ffffff", fontSize: 11.5, fontWeight: 700 }}>
                Mode Produk (Grup SKU)
              </span>
              <span style={{ padding: "6px 12px", fontSize: 11.5, fontWeight: 600, color: T.textMuted }}>
                Mode Varian Barcode
              </span>
            </div>
          </div>
        </div>

        {/* Search & Actions Bar (exact 1:1 src/app/inventory/page.tsx toolbar) */}
        <div
          style={{
            borderRadius: 22,
            backgroundColor: T.surfaceRaised,
            boxShadow: T.shadowRaised,
            padding: "13px 16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                flex: 1,
                padding: "9px 14px",
                borderRadius: 15,
                backgroundColor: T.surfaceInset,
                boxShadow: T.shadowInset,
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 12,
                color: T.textDim,
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20L16.2 16.2" strokeLinecap="round" />
              </svg>
              <span>Cari kode SKU induk, nama barang, atau barcode...</span>
            </div>
            {warehouseFilterSlot}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
            {addButtonSlot ??
              (beamAddButton ? (
                <TouchEffectSurface
                  effects={["highlighted_animated_prismatic_line", "tactile_touch"]}
                  pressFrame={46}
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
              ) : (
                <div
                  style={{
                    padding: "9px 16px",
                    borderRadius: 9999,
                    background: NEU_BTN_PRIMARY.background,
                    border: NEU_BTN_PRIMARY.border,
                    boxShadow: NEU_BTN_PRIMARY.boxShadow,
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
              ))}

            {["Stok Masuk", "Stok Keluar", "Riwayat"].map((lbl) => (
              <span
                key={lbl}
                style={{
                  padding: "8px 13px",
                  borderRadius: 9999,
                  backgroundColor: T.neuBtnBg,
                  border: T.neuBtnBorder,
                  boxShadow: T.neuBtnShadow,
                  fontSize: 11.5,
                  fontWeight: 600,
                  color: T.textMuted,
                  whiteSpace: "nowrap",
                }}
              >
                {lbl}
              </span>
            ))}
          </div>
        </div>

        {/* Product Group Cards List */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {skus.map((item) => {
            const highlighted = highlightSkuCode === item.barcode;
            const inner = (
              <div
                style={{
                  padding: "18px 20px",
                  borderRadius: 22,
                  backgroundColor: T.surfaceRaised,
                  border: "1px solid rgba(255,255,255,0.06)",
                  boxShadow: T.shadowRaised,
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: MONO, fontSize: 12, fontWeight: 700, color: T.cyan }}>
                    BARCODE: {item.barcode}
                  </span>
                  <span
                    style={{
                      fontFamily: MONO,
                      fontSize: 11,
                      fontWeight: 700,
                      color: item.statusColor,
                      backgroundColor: `${item.statusColor}18`,
                      border: `1px solid ${item.statusColor}44`,
                      padding: "2px 9px",
                      borderRadius: 9999,
                    }}
                  >
                    {item.status}
                  </span>
                </div>
                <div>
                  <div style={{ fontFamily: DISPLAY, fontSize: 20, fontWeight: 800, color: T.text }}>
                    {item.sku}
                  </div>
                  <div style={{ fontSize: 12, color: T.textMuted, marginTop: 2 }}>
                    Lokasi: {item.rack} · Master Parent Group
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 10, borderTop: `1px solid ${T.borderSoft}` }}>
                  <div>
                    <div style={{ fontSize: 10.5, color: T.textDim }}>Stok Fisik</div>
                    <div style={{ fontFamily: MONO, fontSize: 15, fontWeight: 700, color: item.statusColor }}>
                      {item.qty}
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 10.5, color: T.textDim }}>HPP Valuasi</div>
                    {privacyMode === "censored" ? (
                      <PrivacyBlurMask blurPx={5} variant="inline" showBadge={false}>
                        <span style={{ fontFamily: MONO, fontSize: 14, fontWeight: 700 }}>{rupiah(item.hpp)}</span>
                      </PrivacyBlurMask>
                    ) : (
                      <div style={{ fontFamily: MONO, fontSize: 14, fontWeight: 700, color: T.text }}>
                        {rupiah(item.hpp)}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );

            if (highlighted) {
              return (
                <FocusRegion
                  key={item.barcode}
                  focus={1}
                  fStop={2.2}
                  popScale={1.03}
                  accentColor={item.statusColor}
                  glowColor={`${item.statusColor}44`}
                  sweepFrame={6}
                  borderRadius={22}
                >
                  {inner}
                </FocusRegion>
              );
            }
            return <React.Fragment key={item.barcode}>{inner}</React.Fragment>;
          })}
        </div>

        {/* Manifest Pengiriman Bar */}
        {beamManifestRow ? (
          <div
            style={{
              padding: "14px 20px",
              borderRadius: 20,
              backgroundColor: T.surfaceRaised,
              border: `1px solid ${T.border}`,
              boxShadow: T.shadowRaised,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ fontFamily: MONO, fontSize: 12, fontWeight: 700, color: T.cyan }}>
                manifest_pengiriman_4092.pdf · 42 Paket Siap Serah Terima
              </div>
              <div style={{ fontSize: 12, color: T.textMuted }}>
                Outbound Warehouse Scan Tervalidasi per Barcode Fisik
              </div>
            </div>
            <MorphStateButton
              idleLabel="Cetak Manifest"
              loadingLabel="Menyimpan..."
              successLabel="Manifest Siap!"
              pressFrame={10}
              loadingFrames={18}
              glowRing
              accentColor={T.primary}
              successColor={T.success}
              surfaceBg={T.surfaceInset}
              textColor={T.text}
              fontFamily={DISPLAY}
              width={220}
              height={44}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
};

/**
 * Exact 1:1 mirror of src/app/marketplace/mapping/page.tsx (1440x960 Subpage Shell).
 */
export const VelolynxRealMapping: React.FC<{
  privacyMode?: PrivacyMode;
}> = ({ privacyMode = "censored" }) => {
  const stats = [
    { lbl: "Total Varian", val: "312", c: T.primarySoft },
    { lbl: "Sudah Dipetakan", val: "298", c: T.success },
    { lbl: "Belum Dipetakan", val: "14", c: T.warning },
    { lbl: "Sudah Ada HPP", val: "304", c: "#2dd4bf" },
    { lbl: "Belum Ada HPP", val: "8", c: T.danger },
  ];

  const rows = [
    { ch: "Shopee Mall", name: "RUBELLE TOP · Ivory L", master: "82EBS · RUBELLE TOP", hpp: 82000, margin: "+34.2%", chColor: T.shopee },
    { ch: "TikTok Shop", name: "MARLO KNIT · Charcoal M", master: "44MPS · MARLO KNIT", hpp: 94500, margin: "+32.0%", chColor: T.cyan },
    { ch: "Shopee Mall", name: "VELO OUTER · Navy XL", master: "19KLT · VELO OUTER", hpp: 112000, margin: "+36.8%", chColor: T.shopee },
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: T.surfaceBase,
        color: T.text,
        fontFamily: SANS,
        overflow: "hidden",
      }}
    >
      <VelolynxDesktopTopbar pageTitle="Pemetaan SKU & HPP" hasSidebar={false} privacyMode={privacyMode} />

      <div style={{ padding: "84px 36px 24px", display: "flex", flexDirection: "column", gap: 18 }}>
        <VelolynxModuleSubNav module="oms" activeHref="/marketplace/mapping" />

        {/* Header + Controls */}
        <div
          style={{
            padding: "20px 24px",
            borderRadius: 24,
            backgroundColor: T.surfaceRaised,
            border: "1px solid rgba(255,255,255,0.06)",
            boxShadow: T.shadowRaised,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          <div>
            <div style={{ fontFamily: DISPLAY, fontSize: 20, fontWeight: 800, color: T.text }}>
              Pemetaan Produk &amp; SKU Marketplace
            </div>
            <div style={{ fontSize: 12, color: T.textMuted, marginTop: 2 }}>
              Kelola HPP per produk induk &amp; petakan varian marketplace langsung ke Master SKU gudang.
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ padding: "8px 13px", borderRadius: 11, backgroundColor: T.muted, border: `1px solid ${T.border}`, fontSize: 12, fontWeight: 700 }}>
              Tarik Produk
            </span>
            <span style={{ padding: "8px 13px", borderRadius: 11, backgroundColor: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.28)", color: T.violet, fontSize: 12, fontWeight: 700 }}>
              Auto-Mapping Interaktif
            </span>
            <span style={{ padding: "8px 14px", borderRadius: 11, backgroundColor: T.primary, color: "#ffffff", fontSize: 12, fontWeight: 700 }}>
              Impor Excel HPP
            </span>
          </div>
        </div>

        {/* 5 KPI Metric Badges */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
          {stats.map((s) => (
            <div
              key={s.lbl}
              style={{
                padding: "14px 16px",
                borderRadius: 18,
                backgroundColor: T.surfaceRaised,
                border: "1px solid rgba(255,255,255,0.06)",
                boxShadow: T.shadowRaised,
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 11,
                  backgroundColor: `${s.c}18`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <IconStore size={15} color={s.c} />
              </div>
              <div>
                <div style={{ fontSize: 11, color: T.textMuted, fontWeight: 600 }}>{s.lbl}</div>
                <div style={{ fontFamily: DISPLAY, fontSize: 16, fontWeight: 800, color: s.c }}>{s.val}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Mapping Rows */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {rows.map((r) => (
            <div
              key={r.name}
              style={{
                padding: "16px 20px",
                borderRadius: 20,
                backgroundColor: T.surfaceRaised,
                border: "1px solid rgba(255,255,255,0.06)",
                boxShadow: T.shadowRaised,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 13,
                    backgroundColor: `${r.chColor}18`,
                    border: `1px solid ${r.chColor}35`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <IconFactory size={17} color={r.chColor} />
                </div>
                <div>
                  <div style={{ fontFamily: DISPLAY, fontSize: 15.5, fontWeight: 800, color: T.text }}>
                    {r.name}
                  </div>
                  <div style={{ fontFamily: MONO, fontSize: 11.5, color: r.chColor, marginTop: 2 }}>
                    {r.ch} -&gt; Master Gudang: {r.master}
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 10.5, color: T.textDim }}>COGS / HPP Marketplace</div>
                  {privacyMode === "censored" ? (
                    <PrivacyBlurMask blurPx={5} variant="inline" showBadge={false}>
                      <span style={{ fontFamily: MONO, fontSize: 14, fontWeight: 700 }}>{rupiah(r.hpp)}</span>
                    </PrivacyBlurMask>
                  ) : (
                    <div style={{ fontFamily: MONO, fontSize: 14, fontWeight: 700, color: T.text }}>{rupiah(r.hpp)}</div>
                  )}
                </div>
                <span style={{ fontFamily: MONO, fontSize: 13, fontWeight: 700, color: T.success }}>
                  {r.margin}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
