import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { MONO, SANS, T, clamp, rupiah } from "../theme";
import { TouchEffectSurface } from "../components/TouchEffectSurface";
import { IconBox, IconGrid, IconScan, IconStore, IconWallet, VelolynxMark } from "./icons";
import { SALES_7D } from "./VelolynxDesktop";

/** 390x844 Velolynx mobile dashboard screen rendered inside IPhone3DMockup. */
export const MobileDashboard: React.FC<{ countFrom?: number; tapFrame?: number }> = ({ countFrom = 0, tapFrame }) => {
  const frame = useCurrentFrame();
  const count = interpolate(frame, [countFrom, countFrom + 36], [0, 1], { ...clamp, easing: (t) => 1 - Math.pow(1 - t, 3) });
  const dock = [IconGrid, IconStore, IconScan, IconBox, IconWallet];

  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: T.surfaceBase, fontFamily: SANS, color: T.text, padding: "62px 18px 0", boxSizing: "border-box" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <VelolynxMark size={24} />
          <div>
            <div style={{ fontSize: 17, fontWeight: 800 }}>Halo, Owner</div>
            <div style={{ fontSize: 12, color: T.textMuted, fontWeight: 600 }}>Brand Partner</div>
          </div>
        </div>
        <div style={{ width: 36, height: 36, borderRadius: 9999, background: "linear-gradient(135deg, #3b82f6, #22d3ee)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800 }}>BP</div>
      </div>

      <TouchEffectSurface
        effects={["highlighted_animated_prismatic_line", "tactile_touch"]}
        pressFrame={tapFrame}
        borderRadius={22}
        surfaceBg={T.surfaceRaised}
        style={{ marginTop: 20 }}
      >
        <div style={{ padding: "18px 18px 16px" }}>
          <div style={{ fontSize: 13, color: T.textMuted, fontWeight: 600 }}>Omzet Hari Ini</div>
          <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", marginTop: 6, fontVariantNumeric: "tabular-nums" }}>{rupiah(48750000 * count)}</div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 7, height: 64, marginTop: 14 }}>
            {SALES_7D.map((d, i) => {
              const h = ((d.shopee + d.tiktok) / 52) * 60 * Math.max(0, Math.min(1, count * 1.3 - i * 0.04));
              return <div key={d.day} style={{ flex: 1, height: h, borderRadius: 6, background: "linear-gradient(180deg, #60a5fa, #3b82f6)" }} />;
            })}
          </div>
        </div>
      </TouchEffectSurface>

      <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
        {[
          { l: "Pesanan", v: "1.284", c: T.cyan },
          { l: "Margin", v: "31,4%", c: T.success },
        ].map((k) => (
          <div key={k.l} style={{ flex: 1, padding: "14px 16px", borderRadius: 18, backgroundColor: T.surfaceRaised, boxShadow: T.shadowRaised, border: `1px solid ${T.border}` }}>
            <div style={{ fontSize: 12, color: T.textMuted, fontWeight: 600 }}>{k.l}</div>
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, color: k.c }}>{k.v}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 18, fontSize: 15, fontWeight: 700 }}>Pesanan Terbaru</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 10 }}>
        {[
          { id: "SPX-24112-0381", s: "Dikemas", c: T.warning, t: 389000 },
          { id: "TTS-24112-1147", s: "Dikirim", c: T.primary, t: 254000 },
          { id: "SPX-24112-0377", s: "Selesai", c: T.success, t: 612000 },
        ].map((o) => (
          <div key={o.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "11px 14px", borderRadius: 14, backgroundColor: T.surfaceInset }}>
            <div>
              <div style={{ fontFamily: MONO, fontSize: 12, fontWeight: 700 }}>{o.id}</div>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: o.c, marginTop: 2 }}>{o.s}</div>
            </div>
            <div style={{ fontSize: 13, fontWeight: 700 }}>{rupiah(o.t)}</div>
          </div>
        ))}
      </div>

      {/* Floating bottom dock with 44x44 inset active slot (no dot indicator) */}
      <div style={{ position: "absolute", left: 18, right: 18, bottom: 26, height: 68, borderRadius: 26, backgroundColor: "rgba(17, 22, 34, 0.96)", boxShadow: T.shadowFloating, border: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "space-around" }}>
        {dock.map((Icon, i) => (
          <div
            key={i}
            style={{
              width: 44,
              height: 44,
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: i === 0 ? T.surfaceInset : "transparent",
              boxShadow: i === 0 ? "inset 2px 2px 5px rgba(0,0,0,0.75), inset -1px -1px 3px rgba(255,255,255,0.05)" : undefined,
            }}
          >
            <Icon size={21} color={i === 0 ? T.primarySoft : T.textMuted} />
          </div>
        ))}
      </div>
    </div>
  );
};
