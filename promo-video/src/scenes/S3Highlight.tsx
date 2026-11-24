import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FocusCard3D, UnifiedPageCamera, type UnifiedCameraKeyframe } from "../components/UnifiedPageCamera";
import { VelolynxDesktop } from "../ui/VelolynxDesktop";
import { IconAlert } from "../ui/icons";
import { SANS, T, clamp, rupiah } from "../theme";

const POPUP_IN = 78;
const POPUP_OUT = 136;
const ANNO_IN = 146;

const MARGIN_ROWS = [
  { channel: "Shopee", color: T.shopee, omzet: 28200000, fee: 3102000, hpp: 15968000, laba: 9130000 },
  { channel: "TikTok Shop", color: T.tiktok, omzet: 20550000, fee: 2466000, hpp: 11906500, laba: 6177500 },
];

const LOW_STOCK = [
  { code: "KMJ-LN-M", name: "Kemeja Linen M", qty: 4, min: 20 },
  { code: "TAS-KV-01", name: "Tas Kanvas", qty: 6, min: 15 },
  { code: "TMB-500", name: "Tumbler 500 ml", qty: 3, min: 12 },
];

/** --highlight-inplace, --highlight-popup, --highlight-annotated on the live dashboard. */
export const S3Highlight: React.FC = () => {
  const frame = useCurrentFrame();

  const keyframes: UnifiedCameraKeyframe[] = [
    { frame: 0, scale: 1.04, x: 0, y: 40, rotateX: 3 },
    { frame: 40, scale: 1.17, x: 130, y: 150, rotateX: 1.5 },
    { frame: 120, scale: 1.12, x: 0, y: 110, rotateX: 1 },
    { frame: 210, scale: 1.16, x: -150, y: 150, rotateX: 1.5, rotateY: -1.5 },
  ];

  const kpi0 = interpolate(frame, [8, 26, 70, 84], [0.15, 1, 1, 0.15], clamp);
  const kpi3 = interpolate(frame, [ANNO_IN - 6, ANNO_IN + 10], [0.15, 0.9], clamp);
  const rest = 0.15;

  const backdrop = Math.max(
    interpolate(frame, [POPUP_IN - 4, POPUP_IN + 12, POPUP_OUT, POPUP_OUT + 12], [0, 1, 1, 0.55], clamp),
    interpolate(frame, [ANNO_IN, ANNO_IN + 12], [0, 0.55], clamp)
  );

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ filter: backdrop > 0.01 ? `blur(${(backdrop * 6.5).toFixed(2)}px) brightness(${(1 - backdrop * 0.55).toFixed(3)})` : undefined }}>
        <UnifiedPageCamera keyframes={keyframes} surfaceBase={T.surfaceBase} borderColor="rgba(148, 163, 184, 0.16)" fontFamily={SANS} motionCurve="hermite-c1" fStop={1.8}>
          <VelolynxDesktop
            countFrom={4}
            hl={{
              focus: {
                kpi0,
                kpi1: rest,
                kpi2: rest,
                kpi3,
                chart: rest,
                orders: rest,
                sync: rest,
                production: rest,
                attendance: rest,
              },
              fStop: 1.8,
              sweepFrame: 22,
              accent: T.primary,
            }}
          />
        </UnifiedPageCamera>
      </AbsoluteFill>

      {/* --highlight-popup: dense margin breakdown lifted into Z-space */}
      {frame >= POPUP_IN - 2 && frame < ANNO_IN + 4 ? (
        <AbsoluteFill style={{ alignItems: "center", paddingTop: 140 }}>
          <div style={{ transform: "scale(1.14)", transformOrigin: "top center" }}>
          <FocusCard3D enterFrame={POPUP_IN} blurOutFrame={POPUP_OUT} blurOutAmount={8} width={900} surfaceBg={T.surfaceRaised} accentBorder="rgba(16, 185, 129, 0.85)" glowColor="rgba(16, 185, 129, 0.32)" sweepFrame={POPUP_IN + 14} rotateX={3} rotateY={-3}>
            <div style={{ padding: "26px 30px", fontFamily: SANS, color: T.text, opacity: interpolate(frame, [POPUP_OUT + 6, POPUP_OUT + 16], [1, 0], clamp) }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-0.02em" }}>Rincian Margin per Channel</span>
                <span style={{ fontSize: 15, color: T.textMuted, fontWeight: 600 }}>Hari ini</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr 1fr 1fr", marginTop: 20, fontSize: 15, color: T.textMuted, fontWeight: 700, padding: "0 14px" }}>
                <span>Channel</span>
                <span style={{ textAlign: "right" }}>Omzet</span>
                <span style={{ textAlign: "right" }}>Biaya Platform</span>
                <span style={{ textAlign: "right" }}>HPP</span>
                <span style={{ textAlign: "right" }}>Laba Kotor</span>
              </div>
              {MARGIN_ROWS.map((r) => (
                <div key={r.channel} style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr 1fr 1fr", marginTop: 10, padding: "14px", borderRadius: 14, backgroundColor: T.surfaceInset, fontSize: 17, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 700 }}>
                    <span style={{ width: 11, height: 11, borderRadius: 3, backgroundColor: r.color }} />
                    {r.channel}
                  </span>
                  <span style={{ textAlign: "right" }}>{rupiah(r.omzet)}</span>
                  <span style={{ textAlign: "right", color: "#fda4af" }}>({rupiah(r.fee)})</span>
                  <span style={{ textAlign: "right", color: "#fda4af" }}>({rupiah(r.hpp)})</span>
                  <span style={{ textAlign: "right", color: "#6ee7b7", fontWeight: 800 }}>{rupiah(r.laba)}</span>
                </div>
              ))}
              <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr 1fr 1fr", marginTop: 12, padding: "14px", borderTop: `1px solid ${T.borderSoft}`, fontSize: 17, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>
                <span>Total</span>
                <span style={{ textAlign: "right" }}>{rupiah(48750000)}</span>
                <span style={{ textAlign: "right" }}>({rupiah(5568000)})</span>
                <span style={{ textAlign: "right" }}>({rupiah(27874500)})</span>
                <span style={{ textAlign: "right", color: "#6ee7b7" }}>{rupiah(15307500)}</span>
              </div>
            </div>
          </FocusCard3D>
          </div>
        </AbsoluteFill>
      ) : null}

      {/* --highlight-annotated: label docked on the card perimeter */}
      {frame >= ANNO_IN - 2 ? (
        <AbsoluteFill style={{ alignItems: "flex-end", paddingTop: 150, paddingRight: 130 }}>
          <div style={{ transform: "scale(1.32)", transformOrigin: "top right" }}>
          <FocusCard3D enterFrame={ANNO_IN} width={560} surfaceBg={T.surfaceRaised} accentBorder="rgba(244, 63, 94, 0.85)" glowColor="rgba(244, 63, 94, 0.30)" annotationLabel="7 SKU di bawah batas minimum, segera restock" annotationAccent={T.danger} sweepFrame={ANNO_IN + 16} rotateX={2} rotateY={4}>
            <div style={{ padding: "34px 28px 24px", fontFamily: SANS, color: T.text }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <IconAlert size={24} color={T.danger} />
                <span style={{ fontSize: 24, fontWeight: 800 }}>Stok Kritis</span>
              </div>
              {LOW_STOCK.map((s) => (
                <div key={s.code} style={{ marginTop: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16, fontWeight: 700 }}>
                    <span>
                      {s.name} <span style={{ color: T.textDim, fontWeight: 600 }}>· {s.code}</span>
                    </span>
                    <span style={{ color: "#fda4af", fontVariantNumeric: "tabular-nums" }}>
                      {s.qty} / {s.min} pcs
                    </span>
                  </div>
                  <div style={{ height: 10, borderRadius: 9999, backgroundColor: T.surfaceInset, boxShadow: T.shadowInset, marginTop: 8 }}>
                    <div style={{ width: `${(s.qty / s.min) * 100}%`, height: "100%", borderRadius: 9999, backgroundColor: T.danger }} />
                  </div>
                </div>
              ))}
            </div>
          </FocusCard3D>
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
