import React, { useId } from "react";
import { interpolate } from "remotion";
import { clamp, DISPLAY, MONO, T } from "../showcase-v3/theme";

const stage = { width: 380, height: 280, x: 190, y: 140 };
const ring = { radius: 68, width: 36, overlayWidth: 37 };
const bubble = { distance: 139, radius: 40 };

const LEGACY_SATELLITES = {
  shopee: {
    key: "shopee",
    title: "Shopee",
    anchor: -146,
    gradient: [40, 28, 186, 178] as const,
    stops: ["#ff8a00", "#ff5146", "#ff3b8d"] as const,
    units: 2180,
  },
  tiktok_shop: {
    key: "tiktok_shop",
    title: "TikTok Shop",
    anchor: 34,
    gradient: [115, 55, 340, 250] as const,
    stops: ["#c026ff", "#8b30f6", "#6336e6"] as const,
    units: 1240,
  },
};

function point(angle: number, radial: number, lateral = 0) {
  const radians = (angle * Math.PI) / 180;
  return {
    x: stage.x + radial * Math.cos(radians) - lateral * Math.sin(radians),
    y: stage.y + radial * Math.sin(radians) + lateral * Math.cos(radians),
  };
}

function pathPoint(angle: number, radial: number, lateral = 0) {
  const { x, y } = point(angle, radial, lateral);
  return `${x.toFixed(2)} ${y.toFixed(2)}`;
}

/** Exact analytical concave metaball neck from src/components/dashboard/product-sales-ring.tsx */
function liquidMetaballNeck(anchor: number, isOverlay: boolean) {
  const wallRadius = ring.radius + (isOverlay ? ring.overlayWidth : ring.width) / 2;
  const ringAngle = (15 * Math.PI) / 180;
  const bubbleAngle = (30 * Math.PI) / 180;
  const ringX = wallRadius * Math.cos(ringAngle);
  const ringY = wallRadius * Math.sin(ringAngle);
  const bubbleX = bubble.distance - bubble.radius * Math.cos(bubbleAngle);
  const bubbleY = bubble.radius * Math.sin(bubbleAngle);
  const ringHandle = 20;
  const bubbleHandle = 19;
  const p = (u: number, v: number) => pathPoint(anchor, u, v);
  const c1x = ringX + ringHandle * Math.sin(ringAngle);
  const c1y = ringY - ringHandle * Math.cos(ringAngle);
  const c2x = bubbleX - bubbleHandle * Math.sin(bubbleAngle);
  const c2y = bubbleY - bubbleHandle * Math.cos(bubbleAngle);

  return [
    "M", p(ringX, ringY),
    "C", p(c1x, c1y), p(c2x, c2y), p(bubbleX, bubbleY),
    "L", p(bubbleX + 6, 0),
    "L", p(bubbleX, -bubbleY),
    "C", p(c2x, -c2y), p(c1x, -c1y), p(ringX, -ringY),
    "L", p(ringX - 6, 0),
    "Z",
  ].join(" ");
}

function fullRingPath(startAngle: number) {
  const mid = startAngle + 180;
  return [
    "M", pathPoint(startAngle, ring.radius),
    "A", ring.radius, ring.radius, 0, 1, 1, pathPoint(mid, ring.radius),
    "A", ring.radius, ring.radius, 0, 1, 1, pathPoint(startAngle, ring.radius),
  ].join(" ");
}

const capInsetDeg = (Math.asin(ring.overlayWidth / (2 * ring.radius)) * 180) / Math.PI;

function overlayArcPath(anchor: number, share: number) {
  const rawSweep = 360 * share - 2 * capInsetDeg;
  const effectiveSweep = Math.max(54, Math.min(195, rawSweep));
  const start = anchor - effectiveSweep / 2;
  const end = anchor + effectiveSweep / 2;
  const largeArc = end - start > 180 ? 1 : 0;
  return `M ${pathPoint(start, ring.radius)} A ${ring.radius} ${ring.radius} 0 ${largeArc} 1 ${pathPoint(end, ring.radius)}`;
}

/**
 * Exact 1:1 port of src/components/dashboard/product-sales-ring.tsx
 * with Shopee & TikTok Shop liquid metaball bridges + animated sweep support.
 */
export const VelolynxProductSalesRing: React.FC<{
  animProgress?: number; // 0..1
  width?: number;
  height?: number;
}> = ({ animProgress = 1, width = 340, height = 250 }) => {
  const chartId = useId().replace(/:/g, "");
  const p = Math.max(0.05, Math.min(1, animProgress));
  const satScale = interpolate(p, [0.45, 0.95], [0.2, 1], clamp);
  const satOpacity = interpolate(p, [0.45, 0.85], [0, 1], clamp);

  const totalUnits = LEGACY_SATELLITES.shopee.units + LEGACY_SATELLITES.tiktok_shop.units;
  const displayedTotal = Math.round(totalUnits * p);

  const shopeePos = point(LEGACY_SATELLITES.shopee.anchor, bubble.distance);
  const tiktokPos = point(LEGACY_SATELLITES.tiktok_shop.anchor, bubble.distance);

  return (
    <div style={{ position: "relative", width, height, margin: "0 auto" }}>
      <svg
        viewBox={`0 0 ${stage.width} ${stage.height}`}
        style={{ width: "100%", height: "100%", overflow: "visible" }}
      >
        <defs>
          <linearGradient
            id={`${chartId}-shopee`}
            gradientUnits="userSpaceOnUse"
            x1={LEGACY_SATELLITES.shopee.gradient[0]}
            y1={LEGACY_SATELLITES.shopee.gradient[1]}
            x2={LEGACY_SATELLITES.shopee.gradient[2]}
            y2={LEGACY_SATELLITES.shopee.gradient[3]}
          >
            <stop offset="0%" stopColor={LEGACY_SATELLITES.shopee.stops[0]} />
            <stop offset="52%" stopColor={LEGACY_SATELLITES.shopee.stops[1]} />
            <stop offset="100%" stopColor={LEGACY_SATELLITES.shopee.stops[2]} />
          </linearGradient>
          <linearGradient
            id={`${chartId}-tiktok`}
            gradientUnits="userSpaceOnUse"
            x1={LEGACY_SATELLITES.tiktok_shop.gradient[0]}
            y1={LEGACY_SATELLITES.tiktok_shop.gradient[1]}
            x2={LEGACY_SATELLITES.tiktok_shop.gradient[2]}
            y2={LEGACY_SATELLITES.tiktok_shop.gradient[3]}
          >
            <stop offset="0%" stopColor={LEGACY_SATELLITES.tiktok_shop.stops[0]} />
            <stop offset="52%" stopColor={LEGACY_SATELLITES.tiktok_shop.stops[1]} />
            <stop offset="100%" stopColor={LEGACY_SATELLITES.tiktok_shop.stops[2]} />
          </linearGradient>
          <filter
            id={`${chartId}-shadow`}
            filterUnits="userSpaceOnUse"
            x={-48}
            y={-48}
            width={stage.width + 96}
            height={stage.height + 96}
          >
            <feDropShadow dx="0" dy="5" stdDeviation="6.5" floodColor="#14082b" floodOpacity="0.28" />
          </filter>
        </defs>

        {/* Subtle Track Ring */}
        <circle
          cx={stage.x}
          cy={stage.y}
          r={ring.radius}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={ring.width}
        />

        {/* Base Full Ring (Shopee) */}
        <path
          d={fullRingPath(LEGACY_SATELLITES.shopee.anchor + 90)}
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={(1 - p).toFixed(3)}
          fill="none"
          stroke={`url(#${chartId}-shopee)`}
          strokeWidth={ring.width}
          strokeLinecap="round"
        />

        {/* Overlay Arc (TikTok Shop) */}
        <path
          d={overlayArcPath(LEGACY_SATELLITES.tiktok_shop.anchor, LEGACY_SATELLITES.tiktok_shop.units / totalUnits)}
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={(1 - p).toFixed(3)}
          fill="none"
          stroke={`url(#${chartId}-tiktok)`}
          strokeWidth={ring.overlayWidth}
          strokeLinecap="round"
          filter={`url(#${chartId}-shadow)`}
        />

        {/* Concave Liquid Metaball Satellites */}
        <g style={{ opacity: satOpacity, transform: `scale(${satScale.toFixed(3)})`, transformOrigin: "190px 140px" }}>
          <path d={liquidMetaballNeck(LEGACY_SATELLITES.shopee.anchor, false)} fill={`url(#${chartId}-shopee)`} />
          <circle cx={shopeePos.x} cy={shopeePos.y} r={bubble.radius} fill={`url(#${chartId}-shopee)`} />

          <path d={liquidMetaballNeck(LEGACY_SATELLITES.tiktok_shop.anchor, true)} fill={`url(#${chartId}-tiktok)`} />
          <circle cx={tiktokPos.x} cy={tiktokPos.y} r={bubble.radius} fill={`url(#${chartId}-tiktok)`} />
        </g>
      </svg>

      {/* Center Readout */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontFamily: DISPLAY,
            fontSize: 22,
            fontWeight: 800,
            color: T.text,
            fontVariantNumeric: "tabular-nums",
            lineHeight: 1.05,
          }}
        >
          {new Intl.NumberFormat("id-ID").format(displayedTotal)}
        </span>
        <span style={{ fontSize: 10, fontWeight: 600, color: T.textMuted, marginTop: 2 }}>
          Total terjual
        </span>
      </div>

      {/* Satellite Callouts */}
      {[
        { title: "Shopee", units: LEGACY_SATELLITES.shopee.units, pos: shopeePos },
        { title: "TikTok Shop", units: LEGACY_SATELLITES.tiktok_shop.units, pos: tiktokPos },
      ].map((sat) => (
        <div
          key={sat.title}
          style={{
            position: "absolute",
            left: `${(sat.pos.x / stage.width) * 100}%`,
            top: `${(sat.pos.y / stage.height) * 100}%`,
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            opacity: satOpacity,
            color: "#ffffff",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            pointerEvents: "none",
          }}
        >
          <span style={{ fontSize: 8.5, fontWeight: 700, opacity: 0.92, lineHeight: 1.1 }}>{sat.title}</span>
          <span style={{ fontFamily: MONO, fontSize: 11.5, fontWeight: 700, lineHeight: 1.15 }}>
            {new Intl.NumberFormat("id-ID").format(Math.round(sat.units * p))}
          </span>
          <span style={{ fontSize: 8, opacity: 0.85 }}>pcs</span>
        </div>
      ))}
    </div>
  );
};
