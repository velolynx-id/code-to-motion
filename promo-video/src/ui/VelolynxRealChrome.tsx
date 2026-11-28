import React from "react";
import { PrivacyBlurMask } from "../components/MotionShowcasePrimitives";
import { DISPLAY, MONO, SANS, T, VELOLYNX_LIGHT } from "../showcase-v3/theme";
import { IconBell, IconBox, IconFactory, IconGrid, IconSettings, IconStore, IconUsers, IconWallet } from "./icons";
import { VelolynxBrandLogo } from "./VelolynxBrandLogo";

export type PrivacyMode = "real" | "mock" | "censored";

/**
 * Exact 1:1 mirror of src/components/layout/app-shell.tsx Floating Desktop Sticky Topbar.
 */
export const VelolynxDesktopTopbar: React.FC<{
  pageTitle?: string;
  hasSidebar?: boolean;
  privacyMode?: PrivacyMode;
  highlighted?: boolean;
  theme?: "dark" | "light";
}> = ({
  pageTitle = "Operasional ERP",
  hasSidebar = true,
  privacyMode = "censored",
  highlighted = false,
  theme = "dark",
}) => {
  const isLight = theme === "light";
  const pal = isLight ? VELOLYNX_LIGHT : T;
  const mutedBg = isLight ? "#f1f5f9" : T.muted;
  const subtleBorder = isLight ? "#cbd5e1" : "rgba(255,255,255,0.06)";
  const primaryText = isLight ? "#1d4ed8" : T.primarySoft;
  const brandTitle =
    privacyMode === "mock" ? "Toko Contoh ID" : "Brand Partner";

  return (
    <div
      style={{
        position: "absolute",
        top: 10,
        left: hasSidebar ? 222 + 20 : 28,
        right: 28,
        height: 56,
        borderRadius: 22,
        backgroundColor: isLight ? "rgba(255, 255, 255, 0.96)" : "rgba(17, 22, 34, 0.92)",
        border: highlighted
          ? `1.5px solid ${pal.cyan}`
          : isLight
            ? "1.5px solid #cbd5e1"
            : "1px solid rgb(30, 41, 59)",
        boxShadow: isLight
          ? VELOLYNX_LIGHT.shadowFloating
          : "0 14px 40px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
        backdropFilter: "blur(20px)",
        padding: "0 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        zIndex: 40,
        fontFamily: SANS,
      }}
    >
      {/* Left: Velolynx Brand Capsule + Breadcrumb */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
        <div style={{ color: pal.primary, display: "flex", alignItems: "center" }}>
          <VelolynxBrandLogo size={22} color={pal.primary} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
          {privacyMode === "censored" ? (
            <PrivacyBlurMask blurPx={4} variant="inline" showBadge={false}>
              <span style={{ fontSize: 12, fontWeight: 800, color: pal.text }}>
                Velolynx Store
              </span>
            </PrivacyBlurMask>
          ) : (
            <span style={{ fontSize: 12, fontWeight: 800, color: pal.text, letterSpacing: "-0.02em" }}>
              {brandTitle}
            </span>
          )}
          <span style={{ fontSize: 10.5, fontWeight: 600, color: pal.textMuted }}>
            Mobile ERP
          </span>
        </div>
        <span style={{ color: pal.textDim, fontSize: 12 }}>&gt;</span>
        <div
          style={{
            height: 30,
            padding: "0 10px",
            borderRadius: 11,
            backgroundColor: mutedBg,
            border: `1px solid ${subtleBorder}`,
            display: "flex",
            alignItems: "center",
            gap: 6,
            fontSize: 11.5,
            fontWeight: 600,
            color: pal.textMuted,
          }}
        >
          <IconGrid size={13} color={pal.primary} />
          <span>Dashboard</span>
        </div>
        <span style={{ color: pal.textDim, fontSize: 12 }}>&gt;</span>
        <span style={{ fontSize: 12.5, fontWeight: 700, color: pal.text }}>
          {pageTitle}
        </span>
      </div>

      {/* Right Utility Cluster from app-shell.tsx */}
      <div style={{ display: "flex", alignItems: "center", gap: 7, flexShrink: 0 }}>
        <span
          style={{
            height: 30,
            padding: "0 10px",
            borderRadius: 9,
            backgroundColor: isLight ? "rgba(37, 99, 235, 0.10)" : "rgba(59, 130, 246, 0.12)",
            border: `1px solid ${isLight ? "rgba(37, 99, 235, 0.25)" : "rgba(59, 130, 246, 0.24)"}`,
            color: primaryText,
            fontSize: 11.5,
            fontWeight: 700,
            display: "inline-flex",
            alignItems: "center",
          }}
        >
          Panduan
        </span>
        <span
          style={{
            height: 30,
            padding: "0 10px",
            borderRadius: 9,
            backgroundColor: mutedBg,
            border: `1px solid ${subtleBorder}`,
            color: pal.text,
            fontSize: 11.5,
            fontWeight: 700,
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
          }}
        >
          <IconGrid size={12} color={pal.primary} />
          <span>Modul</span>
        </span>
        <span
          style={{
            height: 30,
            padding: "0 10px",
            borderRadius: 9,
            backgroundColor: isLight ? "rgba(2, 132, 199, 0.10)" : "rgba(14, 165, 233, 0.12)",
            border: `1px solid ${isLight ? "rgba(2, 132, 199, 0.26)" : "rgba(56, 189, 248, 0.25)"}`,
            color: isLight ? "#0369a1" : "#38bdf8",
            fontSize: 11.5,
            fontWeight: 700,
            display: "inline-flex",
            alignItems: "center",
          }}
        >
          Tanya AI
        </span>
        <div
          style={{
            position: "relative",
            width: 30,
            height: 30,
            borderRadius: 9999,
            backgroundColor: "rgba(244, 63, 94, 0.12)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <IconBell size={14} color={pal.danger} />
          <span
            style={{
              position: "absolute",
              top: -2,
              right: -2,
              width: 14,
              height: 14,
              borderRadius: 9999,
              backgroundColor: "#e11d48",
              color: "#ffffff",
              fontSize: 9,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            3
          </span>
        </div>
        <span
          style={{
            height: 28,
            padding: "0 9px",
            borderRadius: 9999,
            backgroundColor:
              privacyMode === "censored"
                ? isLight
                  ? "rgba(245, 158, 11, 0.14)"
                  : "rgba(245, 158, 11, 0.16)"
                : pal.surfaceInset,
            border: `1px solid ${
              privacyMode === "censored"
                ? "rgba(217, 119, 6, 0.36)"
                : pal.border
            }`,
            color: privacyMode === "censored" ? (isLight ? "#b45309" : pal.warning) : pal.textMuted,
            fontSize: 11,
            fontWeight: 700,
            display: "inline-flex",
            alignItems: "center",
          }}
        >
          {privacyMode === "censored" ? "Mode Privasi: ON" : "Privasi"}
        </span>
        <div
          style={{
            padding: 2,
            borderRadius: 9999,
            backgroundColor: pal.surfaceInset,
            border: `1px solid ${pal.border}`,
            display: "flex",
            gap: 2,
            fontSize: 10.5,
            fontWeight: 700,
          }}
        >
          <span
            style={{
              padding: "2px 8px",
              borderRadius: 9999,
              backgroundColor: pal.primary,
              color: "#ffffff",
            }}
          >
            ID
          </span>
          <span style={{ padding: "2px 7px", color: pal.textMuted }}>EN</span>
        </div>
      </div>
    </div>
  );
};

/**
 * Exact 1:1 mirror of src/components/layout/app-shell.tsx Desktop Left Sidebar (222px).
 */
export const VelolynxDesktopSidebar: React.FC<{
  activeId?: string;
  privacyMode?: PrivacyMode;
}> = ({ activeId = "dashboard", privacyMode = "censored" }) => {
  const navItems = [
    { id: "dashboard", label: "Dashboard", childCount: 0, icon: <IconGrid size={15} color={activeId === "dashboard" ? "#ffffff" : T.textMuted} /> },
    { id: "wms", label: "Gudang (WMS)", childCount: 9, icon: <IconBox size={15} color={activeId === "wms" ? "#ffffff" : T.textMuted} /> },
    { id: "oms", label: "Marketplace (OMS)", childCount: 5, icon: <IconStore size={15} color={activeId === "oms" ? "#ffffff" : T.textMuted} /> },
    { id: "mes", label: "Produksi (MES)", childCount: 0, icon: <IconFactory size={15} color={T.textMuted} /> },
    { id: "finance", label: "Keuangan (FMS)", childCount: 7, icon: <IconWallet size={15} color={T.textMuted} /> },
    { id: "hris", label: "HRIS & Payroll", childCount: 8, icon: <IconUsers size={15} color={T.textMuted} /> },
  ];

  return (
    <aside
      style={{
        width: 222,
        height: "100%",
        backgroundColor: T.surfaceRaised,
        borderRight: `1px solid ${T.border}`,
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
        fontFamily: SANS,
      }}
    >
      {/* Sidebar Header */}
      <div
        style={{
          height: 56,
          padding: "0 14px",
          borderBottom: `1px solid ${T.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
          <div
            style={{
              width: 22,
              height: 22,
              borderRadius: 7,
              backgroundColor: "rgba(59, 130, 246, 0.12)",
              border: "1px solid rgba(59, 130, 246, 0.24)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: T.primary,
              flexShrink: 0,
            }}
          >
            <VelolynxBrandLogo size={13} color={T.primary} />
          </div>
          {privacyMode === "censored" ? (
            <PrivacyBlurMask blurPx={4} variant="inline" showBadge={false}>
              <span style={{ fontSize: 13, fontWeight: 700, color: T.text }}>Velolynx</span>
            </PrivacyBlurMask>
          ) : (
            <span style={{ fontSize: 13, fontWeight: 700, color: T.text }}>
              {privacyMode === "mock" ? "Toko Contoh" : "Brand Partner"}
            </span>
          )}
        </div>
        <span style={{ fontSize: 11, color: T.textDim }}>|&lt;</span>
      </div>

      {/* Role Nav Items */}
      <div style={{ flex: 1, padding: "12px 10px", display: "flex", flexDirection: "column", gap: 14 }}>
        <div>
          <div
            style={{
              padding: "0 10px 6px",
              fontSize: 10.5,
              fontWeight: 700,
              color: T.textDim,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            Operasional Toko
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {navItems.map((it) => {
              const active = it.id === activeId;
              return (
                <div
                  key={it.id}
                  style={{
                    padding: "8px 11px",
                    borderRadius: 11,
                    backgroundColor: active ? T.primary : "transparent",
                    color: active ? "#ffffff" : T.textMuted,
                    fontSize: 12,
                    fontWeight: active ? 700 : 500,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                    {it.icon}
                    <span>{it.label}</span>
                  </div>
                  {it.childCount > 0 ? (
                    <span style={{ fontSize: 10, opacity: 0.7 }}>v</span>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <div
            style={{
              padding: "0 10px 6px",
              fontSize: 10.5,
              fontWeight: 700,
              color: T.textDim,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            Kecerdasan AI
          </div>
          <div style={{ padding: "7px 11px", fontSize: 12, color: T.textMuted }}>
            Asisten AI Velolynx
          </div>
          <div style={{ padding: "7px 11px", fontSize: 12, color: T.primarySoft }}>
            Panduan Halaman Ini
          </div>
        </div>
      </div>

      {/* Bottom Subscription Card & Settings */}
      <div
        style={{
          padding: "10px",
          borderTop: `1px solid ${T.border}`,
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        <div
          style={{
            padding: "9px 11px",
            borderRadius: 14,
            backgroundColor: T.muted,
            border: `1px solid ${T.border}`,
            display: "flex",
            flexDirection: "column",
            gap: 5,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 10, fontWeight: 800, color: T.textMuted, letterSpacing: "0.05em" }}>
              MASA AKTIF
            </span>
            <span
              style={{
                fontFamily: MONO,
                fontSize: 10,
                fontWeight: 700,
                color: T.primarySoft,
                backgroundColor: "rgba(59,130,246,0.12)",
                border: "1px solid rgba(59,130,246,0.24)",
                padding: "1px 6px",
                borderRadius: 5,
              }}
            >
              PRO
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 11 }}>
            <span style={{ fontWeight: 700, color: T.text, display: "flex", alignItems: "center", gap: 5 }}>
              <span style={{ width: 6, height: 6, borderRadius: 9999, backgroundColor: T.success }} />
              Sisa 28 Hari
            </span>
            <span style={{ fontWeight: 700, color: T.primarySoft }}>Kelola &gt;</span>
          </div>
        </div>

        <div style={{ padding: "5px 10px", fontSize: 11.5, color: T.textMuted, display: "flex", alignItems: "center", gap: 8 }}>
          <IconSettings size={13} color={T.textMuted} />
          <span>Manajemen Staf &amp; Audit</span>
        </div>
        <div
          style={{
            padding: "7px 11px",
            borderRadius: 11,
            backgroundColor: "rgba(239, 68, 68, 0.12)",
            color: T.danger,
            fontSize: 12,
            fontWeight: 700,
          }}
        >
          Keluar
        </div>
      </div>
    </aside>
  );
};

/**
 * Exact 1:1 mirror of src/components/navigation/module-sub-nav.tsx
 */
export const VelolynxModuleSubNav: React.FC<{
  module: "wms" | "oms";
  activeHref: string;
  theme?: "dark" | "light";
}> = ({ module, activeHref, theme = "dark" }) => {
  const isLight = theme === "light";
  const pal = isLight ? VELOLYNX_LIGHT : T;
  const items =
    module === "wms"
      ? [
          { label: "Katalog Master SKU", href: "/inventory" },
          { label: "Stok Masuk", href: "/stock/in" },
          { label: "Cetak Massal Resi", href: "/fulfillment/print-hub" },
          { label: "Cetak Barcode Label", href: "/barcode-printer" },
          { label: "Transfer Stok", href: "/stock/transfer" },
          { label: "Stok Keluar", href: "/stock/out" },
          { label: "Manifest Pengiriman", href: "/stock/manifest" },
          { label: "Stok Kritis", href: "/stock/low-stock" },
        ]
      : [
          { label: "Ikhtisar Toko", href: "/marketplace" },
          { label: "Pesanan", href: "/marketplace/orders" },
          { label: "Cetak Massal Resi", href: "/fulfillment/print-hub" },
          { label: "Pemetaan SKU", href: "/marketplace/mapping" },
          { label: "Sinkronisasi Stok", href: "/marketplace/stock-sync" },
        ];

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "6px",
        borderRadius: 18,
        backgroundColor: pal.surfaceRaised,
        border: isLight ? "1.5px solid #cbd5e1" : "1px solid rgba(255, 255, 255, 0.06)",
        boxShadow: pal.shadowRaised,
        overflow: "hidden",
      }}
    >
      {items.map((it) => {
        const active = it.href === activeHref;
        return (
          <div
            key={it.href}
            style={{
              padding: "8px 13px",
              borderRadius: 12,
              backgroundColor: active ? pal.primary : pal.surfaceInset,
              border: active
                ? `1px solid ${isLight ? "#1d4ed8" : T.primarySoft}`
                : isLight
                  ? "1px solid #cbd5e1"
                  : "1px solid rgba(255,255,255,0.05)",
              boxShadow: active
                ? isLight
                  ? "0 4px 12px rgba(37, 99, 235, 0.30)"
                  : "0 4px 14px rgba(59,130,246,0.38)"
                : pal.shadowInset,
              color: active ? "#ffffff" : pal.textMuted,
              fontFamily: DISPLAY,
              fontSize: 12,
              fontWeight: 700,
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            {it.label}
          </div>
        );
      })}
    </div>
  );
};

/** Exact G1-smooth analytical tangent metaball path from src/components/layout/metaball-bottom-dock.tsx */
const METABALL_SVG_PATH =
  "M 34 5 L 238 5 " +
  "A 31 31 0 0 1 259.44 13.61 " +
  "A 18 18 0 0 0 285.09 12.86 " +
  "A 34 34 0 1 1 285.09 59.14 " +
  "A 18 18 0 0 0 259.44 58.39 " +
  "A 31 31 0 0 1 238 67 " +
  "L 34 67 A 31 31 0 0 1 34 5 Z";

/**
 * Exact 1:1 mirror of src/components/layout/metaball-bottom-dock.tsx (Dark Mode).
 * Supports `magnifyProgress` (0..1) so `--dock_magnify` drives magnification cleanly on the real Velolynx dock.
 */
export const VelolynxMetaballDock: React.FC<{
  activeIndex?: number;
  width?: number;
  magnifyProgress?: number; // 0..1 sweep across the 5 interactive controls
}> = ({ activeIndex = 0, width = 356, magnifyProgress }) => {
  const height = Math.round((width * 72) / 348);
  const slotIcons = [
    <IconGrid key="d" size={20} color="currentColor" />,
    <IconBox key="i" size={20} color="currentColor" />,
    <IconStore key="m" size={20} color="currentColor" />,
    <IconWallet key="f" size={20} color="currentColor" />,
  ];

  const boostForIndex = (idx: number) => {
    if (magnifyProgress === undefined) return 1;
    const targetPos = magnifyProgress * 4;
    const dist = Math.abs(idx - targetPos);
    const inf = Math.max(0, 1 - dist / 1.15);
    const smooth = inf * inf * (3 - 2 * inf);
    return 1 + 0.34 * smooth;
  };

  const plusBoost = boostForIndex(4);

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        userSelect: "none",
      }}
    >
      <svg
        viewBox="0 0 348 72"
        width="100%"
        height="100%"
        style={{ overflow: "visible", filter: "drop-shadow(0 18px 34px rgba(0, 0, 0, 0.72))" }}
      >
        <path
          d={METABALL_SVG_PATH}
          fill="#161822"
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth={1.2}
        />
        <path
          d="M 34 6 L 238 6 A 30 30 0 0 1 258.7 14.3"
          fill="none"
          stroke="rgba(255, 255, 255, 0.06)"
          strokeWidth={1}
          strokeLinecap="round"
        />
      </svg>

      {/* Left 4-Icon Capsule Grid */}
      <div
        style={{
          position: "absolute",
          top: "6.94%",
          bottom: "6.94%",
          left: "2.87%",
          width: `${(248 / 348) * 100}%`,
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          alignItems: "center",
          padding: "0 6px",
        }}
      >
        {slotIcons.map((icon, idx) => {
          const active = idx === activeIndex;
          const boost = boostForIndex(idx);
          const liftY = (boost - 1) * -28;
          return (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: "100%",
                transform: `translate3d(0, ${liftY.toFixed(1)}px, 0) scale(${boost.toFixed(3)})`,
                transformOrigin: "bottom center",
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 14,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: active ? T.primary : T.textMuted,
                  backgroundColor: active ? T.surfaceInset : "transparent",
                  border: active
                    ? "1px solid rgba(59, 130, 246, 0.22)"
                    : "1px solid transparent",
                  boxShadow: active
                    ? "inset 3px 3px 6px rgba(0, 0, 0, 0.45), inset -2px -2px 5px rgba(255, 255, 255, 0.05), 0 1px 0 rgba(255, 255, 255, 0.04)"
                    : undefined,
                }}
              >
                {icon}
              </div>
            </div>
          );
        })}
      </div>

      {/* Right Floating Concentric + Orb */}
      <div
        style={{
          position: "absolute",
          left: `${(310 / 348) * 100}%`,
          top: "50%",
          width: `${(56 / 348) * 100}%`,
          aspectRatio: "1 / 1",
          borderRadius: 9999,
          backgroundColor: T.primary,
          color: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 25,
          fontWeight: 700,
          lineHeight: 1,
          boxShadow: "0 6px 20px rgba(59, 130, 246, 0.55)",
          transform: `translate(-50%, -50%) scale(${plusBoost.toFixed(3)})`,
        }}
      >
        +
      </div>
    </div>
  );
};
