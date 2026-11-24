import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FocusRegion } from "../components/UnifiedPageCamera";
import { MONO, SANS, T, clamp, idNumber, rupiah } from "../theme";
import {
  IconBell,
  IconBox,
  IconFactory,
  IconGrid,
  IconSettings,
  IconStore,
  IconUsers,
  IconWallet,
  VelolynxMark,
} from "./icons";

export type RegionKey =
  | "kpi0"
  | "kpi1"
  | "kpi2"
  | "kpi3"
  | "chart"
  | "orders"
  | "sync"
  | "production"
  | "attendance";

/** Canvas-space centers (1440x960) used by scenes to aim the camera. */
export const REGION_CENTER: Record<RegionKey, { x: number; y: number }> = {
  kpi0: { x: 399, y: 205 },
  kpi1: { x: 690, y: 205 },
  kpi2: { x: 981, y: 205 },
  kpi3: { x: 1272, y: 205 },
  chart: { x: 624, y: 487 },
  orders: { x: 1206, y: 487 },
  sync: { x: 455, y: 807 },
  production: { x: 836, y: 807 },
  attendance: { x: 1217, y: 807 },
};

export interface HighlightState {
  focus: Partial<Record<RegionKey, number>>;
  fStop?: number;
  sweepFrame?: number;
  accent?: string;
}

const Region: React.FC<{
  id: RegionKey;
  hl?: HighlightState;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ id, hl, style, children }) => {
  const card: React.CSSProperties = {
    backgroundColor: T.surfaceRaised,
    borderRadius: 22,
    border: `1px solid ${T.border}`,
    boxShadow: T.shadowRaised,
    overflow: "hidden",
    ...style,
  };
  if (!hl) return <div style={card}>{children}</div>;
  const accent = hl.accent ?? T.primary;
  return (
    <FocusRegion
      focus={hl.focus[id] ?? 0}
      fStop={hl.fStop}
      popScale={1.075}
      accentColor={accent}
      glowColor={`${accent}55`}
      sweepFrame={hl.sweepFrame}
      borderRadius={22}
      style={card}
    >
      {children}
    </FocusRegion>
  );
};

const Sparkline: React.FC<{ points: number[]; color: string; width?: number; height?: number }> = ({
  points,
  color,
  width = 110,
  height = 36,
}) => {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const d = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * width;
      const y = height - ((p - min) / Math.max(1e-6, max - min)) * (height - 4) - 2;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  return (
    <svg width={width} height={height}>
      <path d={d} fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const NAV = [
  { label: "Dashboard", Icon: IconGrid },
  { label: "Marketplace", Icon: IconStore },
  { label: "Gudang & WMS", Icon: IconBox },
  { label: "Produksi", Icon: IconFactory },
  { label: "Keuangan", Icon: IconWallet },
  { label: "HRIS & Payroll", Icon: IconUsers },
  { label: "Pengaturan", Icon: IconSettings },
];

const KPIS = [
  { label: "Omzet Hari Ini", value: 48750000, kind: "rp", delta: "+12,4%", up: true, color: T.primary, spark: [12, 14, 13, 17, 16, 20, 24] },
  { label: "Pesanan Masuk", value: 1284, kind: "int", delta: "+86 pesanan", up: true, color: T.cyan, spark: [8, 9, 12, 11, 13, 15, 17] },
  { label: "Margin Kotor", value: 31.4, kind: "pct", delta: "+1,8 poin", up: true, color: T.success, spark: [27, 28, 28, 29, 30, 30, 31] },
  { label: "Stok Kritis", value: 7, kind: "sku", delta: "Perlu restock", up: false, color: T.danger, spark: [3, 4, 4, 5, 6, 6, 7] },
];

const formatKpi = (kind: string, v: number) => {
  if (kind === "rp") return rupiah(v);
  if (kind === "pct") return `${idNumber(v, 1)}%`;
  if (kind === "sku") return `${Math.round(v)} SKU`;
  return idNumber(v);
};

export const SALES_7D = [
  { day: "Sen", shopee: 21.4, tiktok: 12.8 },
  { day: "Sel", shopee: 19.6, tiktok: 14.1 },
  { day: "Rab", shopee: 23.9, tiktok: 15.6 },
  { day: "Kam", shopee: 22.1, tiktok: 17.9 },
  { day: "Jum", shopee: 26.8, tiktok: 18.4 },
  { day: "Sab", shopee: 29.5, tiktok: 21.2 },
  { day: "Min", shopee: 28.2, tiktok: 20.5 },
];

const ORDERS = [
  { id: "SPX-24112-0381", channel: "Shopee", total: 389000, status: "Dikemas", color: T.warning },
  { id: "TTS-24112-1147", channel: "TikTok Shop", total: 254000, status: "Dikirim", color: T.primary },
  { id: "SPX-24112-0377", channel: "Shopee", total: 612000, status: "Selesai", color: T.success },
  { id: "TTS-24112-1139", channel: "TikTok Shop", total: 178000, status: "Dikemas", color: T.warning },
  { id: "SPX-24112-0369", channel: "Shopee", total: 445000, status: "Selesai", color: T.success },
];

export const VelolynxDesktop: React.FC<{
  hl?: HighlightState;
  /** Local frame at which numbers start counting up; omit to show final values. */
  countFrom?: number;
  chartGrow?: number;
}> = ({ hl, countFrom, chartGrow = 1 }) => {
  const frame = useCurrentFrame();
  const count = countFrom === undefined ? 1 : interpolate(frame, [countFrom, countFrom + 40], [0, 1], { ...clamp, easing: (t) => 1 - Math.pow(1 - t, 3) });
  const chartMax = 52;

  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", fontFamily: SANS, color: T.text, backgroundColor: T.surfaceBase }}>
      {/* Sidebar */}
      <div style={{ width: 232, borderRight: `1px solid ${T.border}`, backgroundColor: "#0b0f19", padding: "28px 18px", boxSizing: "border-box" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, paddingLeft: 6 }}>
          <VelolynxMark size={30} />
          <div>
            <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: "-0.02em" }}>Velolynx</div>
            <div style={{ fontSize: 12, color: T.textMuted, fontWeight: 600 }}>Mobile ERP</div>
          </div>
        </div>
        <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 6 }}>
          {NAV.map(({ label, Icon }, i) => {
            const active = i === 0;
            return (
              <div
                key={label}
                style={{
                  height: 46,
                  borderRadius: 14,
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "0 14px",
                  fontSize: 14.5,
                  fontWeight: active ? 700 : 500,
                  color: active ? T.text : T.textMuted,
                  backgroundColor: active ? T.surfaceInset : "transparent",
                  boxShadow: active ? T.shadowInset : undefined,
                }}
              >
                <Icon size={19} color={active ? T.primarySoft : T.textMuted} />
                {label}
              </div>
            );
          })}
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: "28px 32px", boxSizing: "border-box", position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <div>
            <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.025em" }}>Dashboard</div>
            <div style={{ fontSize: 14, color: T.textMuted, marginTop: 4, fontWeight: 500 }}>Brand Partner · Senin, 24 November 2026</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ padding: "10px 16px", borderRadius: 14, backgroundColor: T.surfaceInset, boxShadow: T.shadowInset, fontSize: 13.5, fontWeight: 600, color: T.textMuted }}>
              18 Nov 2026 – 24 Nov 2026
            </div>
            <div style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: T.surfaceRaised, boxShadow: T.shadowRaised, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <IconBell size={19} color={T.textMuted} />
            </div>
            <div style={{ width: 42, height: 42, borderRadius: 9999, background: "linear-gradient(135deg, #3b82f6, #22d3ee)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 800 }}>
              BP
            </div>
          </div>
        </div>

        {/* KPI row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, marginTop: 28 }}>
          {KPIS.map((k, i) => (
            <Region key={k.label} id={`kpi${i}` as RegionKey} hl={hl} style={{ height: 170, padding: "20px 22px", boxSizing: "border-box" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: T.textMuted }}>{k.label}</span>
                <span style={{ width: 10, height: 10, borderRadius: 9999, backgroundColor: k.color }} />
              </div>
              <div style={{ fontSize: 29, fontWeight: 800, letterSpacing: "-0.03em", marginTop: 14, fontVariantNumeric: "tabular-nums" }}>
                {formatKpi(k.kind, k.value * count)}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 12 }}>
                <span
                  style={{
                    fontSize: 12.5,
                    fontWeight: 700,
                    padding: "5px 10px",
                    borderRadius: 9999,
                    color: k.up ? "#6ee7b7" : "#fda4af",
                    backgroundColor: k.up ? "rgba(16, 185, 129, 0.14)" : "rgba(244, 63, 94, 0.14)",
                    border: `1px solid ${k.up ? "rgba(16, 185, 129, 0.35)" : "rgba(244, 63, 94, 0.35)"}`,
                  }}
                >
                  {k.delta}
                </span>
                <Sparkline points={k.spark} color={k.color} />
              </div>
            </Region>
          ))}
        </div>

        {/* Row 2 */}
        <div style={{ display: "flex", gap: 20, marginTop: 24 }}>
          <Region id="chart" hl={hl} style={{ width: 720, height: 346, padding: "22px 24px", boxSizing: "border-box" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 17, fontWeight: 700 }}>Penjualan 7 Hari</div>
                <div style={{ fontSize: 13, color: T.textMuted, marginTop: 3 }}>Omzet per channel (juta rupiah)</div>
              </div>
              <div style={{ display: "flex", gap: 14, fontSize: 12.5, fontWeight: 600, color: T.textMuted }}>
                <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ width: 10, height: 10, borderRadius: 3, backgroundColor: T.shopee }} /> Shopee
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ width: 10, height: 10, borderRadius: 3, backgroundColor: T.tiktok }} /> TikTok Shop
                </span>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 26, height: 220, marginTop: 22, paddingLeft: 8 }}>
              {SALES_7D.map((d, i) => {
                const g = Math.max(0, Math.min(1, chartGrow * 1.4 - i * 0.06));
                const total = d.shopee + d.tiktok;
                const h = (total / chartMax) * 200 * g;
                return (
                  <div key={d.day} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                    <div style={{ width: "100%", height: 200, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                      <div style={{ height: h * (d.tiktok / total), backgroundColor: T.tiktok, borderRadius: "8px 8px 0 0", opacity: 0.9 }} />
                      <div style={{ height: h * (d.shopee / total), backgroundColor: T.shopee, borderRadius: "0 0 6px 6px" }} />
                    </div>
                    <span style={{ fontSize: 12.5, color: T.textMuted, fontWeight: 600 }}>{d.day}</span>
                  </div>
                );
              })}
            </div>
          </Region>

          <Region id="orders" hl={hl} style={{ flex: 1, height: 346, padding: "22px 22px", boxSizing: "border-box" }}>
            <div style={{ fontSize: 17, fontWeight: 700 }}>Pesanan Terbaru</div>
            <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 8 }}>
              {ORDERS.map((o) => (
                <div key={o.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "9px 12px", borderRadius: 12, backgroundColor: T.surfaceInset }}>
                  <div>
                    <div style={{ fontFamily: MONO, fontSize: 12.5, fontWeight: 700 }}>{o.id}</div>
                    <div style={{ fontSize: 11.5, color: T.textMuted, marginTop: 2 }}>{o.channel}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 13, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{rupiah(o.total)}</div>
                    <div style={{ fontSize: 11.5, fontWeight: 700, color: o.color, marginTop: 2 }}>{o.status}</div>
                  </div>
                </div>
              ))}
            </div>
          </Region>
        </div>

        {/* Row 3 */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, marginTop: 24 }}>
          <Region id="sync" hl={hl} style={{ height: 230, padding: "20px 22px", boxSizing: "border-box" }}>
            <div style={{ fontSize: 16, fontWeight: 700 }}>Sinkron Stok Marketplace</div>
            {[
              { name: "Shopee", color: T.shopee, pct: 100, note: "412 SKU tersinkron" },
              { name: "TikTok Shop", color: T.tiktok, pct: 96, note: "396 SKU tersinkron" },
            ].map((c) => (
              <div key={c.name} style={{ marginTop: 18 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 600 }}>
                  <span>{c.name}</span>
                  <span style={{ color: T.textMuted }}>{c.note}</span>
                </div>
                <div style={{ height: 10, borderRadius: 9999, backgroundColor: T.surfaceInset, boxShadow: T.shadowInset, marginTop: 8 }}>
                  <div style={{ width: `${c.pct}%`, height: "100%", borderRadius: 9999, backgroundColor: c.color }} />
                </div>
              </div>
            ))}
          </Region>
          <Region id="production" hl={hl} style={{ height: 230, padding: "20px 22px", boxSizing: "border-box" }}>
            <div style={{ fontSize: 16, fontWeight: 700 }}>Produksi Berjalan</div>
            {[
              { name: "SPK-1124 Kemeja Linen", pct: 72, stage: "Finishing" },
              { name: "SPK-1121 Tas Kanvas", pct: 45, stage: "Assembly" },
              { name: "SPK-1118 Tumbler 500 ml", pct: 90, stage: "QC" },
            ].map((p) => (
              <div key={p.name} style={{ marginTop: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, fontWeight: 600 }}>
                  <span>{p.name}</span>
                  <span style={{ color: T.textMuted }}>{p.stage}</span>
                </div>
                <div style={{ height: 8, borderRadius: 9999, backgroundColor: T.surfaceInset, marginTop: 6 }}>
                  <div style={{ width: `${p.pct}%`, height: "100%", borderRadius: 9999, backgroundColor: T.violet }} />
                </div>
              </div>
            ))}
          </Region>
          <Region id="attendance" hl={hl} style={{ height: 230, padding: "20px 22px", boxSizing: "border-box" }}>
            <div style={{ fontSize: 16, fontWeight: 700 }}>Kehadiran Hari Ini</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 16 }}>
              <span style={{ fontSize: 36, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>42</span>
              <span style={{ fontSize: 14, color: T.textMuted, fontWeight: 600 }}>dari 46 karyawan</span>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
              {[
                { l: "Tepat waktu", v: "38", c: T.success },
                { l: "Terlambat", v: "4", c: T.warning },
                { l: "Cuti", v: "4", c: T.textMuted },
              ].map((s) => (
                <div key={s.l} style={{ flex: 1, padding: "10px 12px", borderRadius: 12, backgroundColor: T.surfaceInset }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: s.c }}>{s.v}</div>
                  <div style={{ fontSize: 11.5, color: T.textMuted, marginTop: 2, fontWeight: 600 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </Region>
        </div>
      </div>
    </div>
  );
};
