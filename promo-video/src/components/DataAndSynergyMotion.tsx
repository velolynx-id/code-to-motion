import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  evaluateMotionCurve,
  resolveCameraAngle,
  resolveLensFocus,
  type CameraAnglePreset,
  type MotionCurveName,
} from "./UnifiedPageCamera";

/**
 * Mode --number_animation:
 * Smooth velocity-curved numeric roll/count-up with tabular-nums stability and subtle settle pop.
 */
export const AnimatedNumber: React.FC<{
  value: number;
  from?: number;
  startFrame?: number;
  durationFrames?: number;
  motionCurve?: MotionCurveName;
  decimals?: number;
  locale?: string;
  prefix?: string;
  suffix?: string;
  highlightPop?: boolean;
  style?: React.CSSProperties;
}> = ({
  value,
  from = 0,
  startFrame = 0,
  durationFrames = 36,
  motionCurve = "expo-snap",
  decimals = 0,
  locale = "id-ID",
  prefix = "",
  suffix = "",
  highlightPop = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rawT = interpolate(frame, [startFrame, startFrame + Math.max(1, durationFrames)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = evaluateMotionCurve(rawT, motionCurve);
  const current = from + (value - from) * eased;
  const rounded = decimals === 0 ? Math.round(current) : Number(current.toFixed(decimals));

  const settleFrame = startFrame + durationFrames;
  const pop =
    highlightPop && frame >= settleFrame && frame <= settleFrame + 16
      ? spring({
          frame: frame - settleFrame,
          fps,
          config: { damping: 14, stiffness: 240 },
        })
      : 0;
  const scale = 1 + 0.045 * Math.sin(pop * Math.PI);

  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(rounded);

  return (
    <span
      style={{
        display: "inline-block",
        fontVariantNumeric: "tabular-nums",
        transform: scale !== 1 ? `scale(${scale.toFixed(4)})` : undefined,
        ...style,
      }}
    >
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

export interface ChartDataPoint {
  label: string;
  value: number;
  color?: string;
}

/**
 * Mode --chart_animation:
 * Synthesizes cinematic bar, line, area, and donut charts synchronized with active theme tokens
 * when target codebase charts lack built-in motion.
 */
export const CinematicChart: React.FC<{
  variant: "bar" | "line" | "area" | "donut";
  data: ChartDataPoint[];
  startFrame?: number;
  durationFrames?: number;
  motionCurve?: MotionCurveName;
  width?: number;
  height?: number;
  accentColor?: string;
  secondaryColor?: string;
  textColor?: string;
  mutedColor?: string;
  gridColor?: string;
  valuePrefix?: string;
  valueSuffix?: string;
  showValues?: boolean;
  centerLabel?: string;
  chartId?: string;
  fontFamily?: string;
}> = ({
  variant,
  data,
  startFrame = 0,
  durationFrames = 38,
  motionCurve = "ease-bicubic",
  width = 560,
  height = 240,
  accentColor = "#3b82f6",
  secondaryColor = "#10b981",
  textColor = "#f8fafc",
  mutedColor = "#94a3b8",
  gridColor = "rgba(148, 163, 184, 0.16)",
  valuePrefix = "",
  valueSuffix = "",
  showValues = true,
  centerLabel,
  chartId = "ctm-chart",
  fontFamily = "Inter, system-ui, sans-serif",
}) => {
  const frame = useCurrentFrame();
  if (data.length === 0) return null;

  const rawT = interpolate(frame, [startFrame, startFrame + Math.max(1, durationFrames)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const progress = evaluateMotionCurve(rawT, motionCurve);
  const maxVal = Math.max(1, ...data.map((d) => d.value));

  if (variant === "donut") {
    const total = Math.max(1, data.reduce((acc, d) => acc + Math.max(0, d.value), 0));
    const size = Math.min(width, height);
    const strokeW = Math.round(size * 0.14);
    const radius = size / 2 - strokeW;
    const circ = 2 * Math.PI * radius;
    const palette = [accentColor, secondaryColor, "#818cf8", "#f59e0b", "#ec4899"];
    let offsetAcc = 0;

    return (
      <div
        style={{
          position: "relative",
          width,
          height,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
          fontFamily,
        }}
      >
        <div style={{ position: "relative", width: size, height: size }}>
          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: "rotate(-90deg)" }}>
            <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={gridColor} strokeWidth={strokeW} />
            {data.map((d, idx) => {
              const frac = Math.max(0, d.value) / total;
              const segLen = frac * circ * progress;
              const dashOffset = -offsetAcc * progress;
              offsetAcc += frac * circ;
              const col = d.color ?? palette[idx % palette.length];
              return (
                <circle
                  key={d.label}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke={col}
                  strokeWidth={strokeW}
                  strokeLinecap="round"
                  strokeDasharray={`${segLen.toFixed(2)} ${(circ + 4).toFixed(2)}`}
                  strokeDashoffset={dashOffset.toFixed(2)}
                />
              );
            })}
          </svg>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <AnimatedNumber
              value={total}
              startFrame={startFrame}
              durationFrames={durationFrames}
              motionCurve={motionCurve}
              prefix={valuePrefix}
              suffix={valueSuffix}
              style={{ fontSize: 24, fontWeight: 900, color: textColor }}
            />
            {centerLabel ? (
              <span style={{ fontSize: 11.5, fontWeight: 600, color: mutedColor, marginTop: 2 }}>{centerLabel}</span>
            ) : null}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {data.map((d, idx) => {
            const col = d.color ?? palette[idx % palette.length];
            return (
              <div key={d.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 10, height: 10, borderRadius: 3, backgroundColor: col }} />
                <span style={{ fontSize: 13, color: textColor, fontWeight: 700 }}>{d.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const padL = 22;
  const padR = 22;
  const padT = 32;
  const padB = 34;
  const plotW = Math.max(40, width - padL - padR);
  const plotH = Math.max(40, height - padT - padB);

  if (variant === "bar") {
    const slotW = plotW / data.length;
    const barW = Math.min(54, slotW * 0.56);

    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ fontFamily, overflow: "visible" }}>
        {[0.25, 0.5, 0.75, 1].map((g) => (
          <line
            key={g}
            x1={padL}
            x2={width - padR}
            y1={padT + plotH * (1 - g)}
            y2={padT + plotH * (1 - g)}
            stroke={gridColor}
            strokeDasharray="4 4"
          />
        ))}
        {data.map((d, idx) => {
          const stagger = interpolate(
            frame,
            [startFrame + idx * 3, startFrame + idx * 3 + Math.max(12, durationFrames - data.length * 2)],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );
          const barEase = evaluateMotionCurve(stagger, motionCurve);
          const barH = Math.max(4, (d.value / maxVal) * plotH * barEase);
          const x = padL + idx * slotW + (slotW - barW) / 2;
          const y = padT + plotH - barH;
          const col = d.color ?? (idx === data.length - 1 ? secondaryColor : accentColor);

          return (
            <g key={d.label}>
              <rect x={x} y={y} width={barW} height={barH} rx={8} fill={col} fillOpacity={0.92} />
              <rect x={x + 2} y={y + 2} width={Math.max(0, barW - 4)} height={4} rx={2} fill="#ffffff" fillOpacity={0.28} />
              {showValues ? (
                <text
                  x={x + barW / 2}
                  y={y - 8}
                  textAnchor="middle"
                  fill={textColor}
                  fontSize="12"
                  fontWeight="800"
                  opacity={barEase}
                >
                  {valuePrefix}
                  {Math.round(d.value * barEase)}
                  {valueSuffix}
                </text>
              ) : null}
              <text x={x + barW / 2} y={height - 10} textAnchor="middle" fill={mutedColor} fontSize="12" fontWeight="600">
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  const pts = data.map((d, idx) => {
    const x = padL + (data.length === 1 ? plotW / 2 : (idx / (data.length - 1)) * plotW);
    const y = padT + plotH - (d.value / maxVal) * plotH;
    return { x, y, ...d };
  });

  const linePath = pts
    .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
    .join(" ");
  const areaPath = `${linePath} L ${pts[pts.length - 1].x.toFixed(2)} ${(padT + plotH).toFixed(2)} L ${pts[0].x.toFixed(2)} ${(padT + plotH).toFixed(2)} Z`;

  let pathLen = 0;
  for (let i = 1; i < pts.length; i++) {
    pathLen += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  }
  pathLen = Math.max(1, pathLen);

  const revealX = padL + plotW * progress;
  const tracerIdx = Math.min(pts.length - 1, Math.floor(progress * (pts.length - 1)));
  const nextIdx = Math.min(pts.length - 1, tracerIdx + 1);
  const segT = pts.length > 1 ? progress * (pts.length - 1) - tracerIdx : 0;
  const headX = pts[tracerIdx].x + (pts[nextIdx].x - pts[tracerIdx].x) * segT;
  const headY = pts[tracerIdx].y + (pts[nextIdx].y - pts[tracerIdx].y) * segT;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ fontFamily, overflow: "visible" }}>
      <defs>
        <linearGradient id={`${chartId}-area`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accentColor} stopOpacity="0.42" />
          <stop offset="100%" stopColor={accentColor} stopOpacity="0.02" />
        </linearGradient>
        <clipPath id={`${chartId}-clip`}>
          <rect x={padL - 8} y={0} width={revealX - padL + 16} height={height} />
        </clipPath>
      </defs>

      {[0.25, 0.5, 0.75, 1].map((g) => (
        <line
          key={g}
          x1={padL}
          x2={width - padR}
          y1={padT + plotH * (1 - g)}
          y2={padT + plotH * (1 - g)}
          stroke={gridColor}
          strokeDasharray="4 4"
        />
      ))}

      {variant === "area" ? (
        <path d={areaPath} fill={`url(#${chartId}-area)`} clipPath={`url(#${chartId}-clip)`} />
      ) : null}

      <path
        d={linePath}
        fill="none"
        stroke={accentColor}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={pathLen}
        strokeDashoffset={pathLen * (1 - progress)}
      />

      {pts.map((p) => {
        const dotVisible = p.x <= revealX + 2;
        return (
          <g key={p.label}>
            {dotVisible ? (
              <circle cx={p.x} cy={p.y} r="4.5" fill="#ffffff" stroke={accentColor} strokeWidth="2.5" />
            ) : null}
            <text x={p.x} y={height - 10} textAnchor="middle" fill={mutedColor} fontSize="11.5" fontWeight="600">
              {p.label}
            </text>
          </g>
        );
      })}

      <circle cx={headX} cy={headY} r="10" fill={accentColor} fillOpacity="0.28" />
      <circle cx={headX} cy={headY} r="5" fill="#ffffff" />
    </svg>
  );
};

export interface SynergyNodeItem {
  id: string;
  /** 0..100 percentage X inside container */
  xPct: number;
  /** 0..100 percentage Y inside container */
  yPct: number;
  label: string;
  subtitle?: string;
  accentColor?: string;
  icon?: React.ReactNode;
}

export interface SynergyEdgeItem {
  from: string;
  to: string;
  label?: string;
  color?: string;
  activeAtFrame?: number;
}

function cubicBezierPoint(
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number],
  t: number
): [number, number] {
  const u = 1 - t;
  const x = u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0];
  const y = u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1];
  return [x, y];
}

/**
 * Mode --node_animation:
 * Renders connected feature-synergy graphs with animated Bezier signal pulses,
 * camera projection angles (--camera_angle), and f-stop lens focus isolation (--lens_focus).
 */
export const SynergyNodeGraph: React.FC<{
  nodes: SynergyNodeItem[];
  edges: SynergyEdgeItem[];
  width?: number;
  height?: number;
  activeNodeId?: string;
  cameraAngle?: CameraAnglePreset;
  fStop?: number;
  startFrame?: number;
  motionCurve?: MotionCurveName;
  surfaceBg?: string;
  borderColor?: string;
  fontFamily?: string;
  style?: React.CSSProperties;
}> = ({
  nodes,
  edges,
  width = 780,
  height = 420,
  activeNodeId,
  cameraAngle = { rx: 6, ry: -5, rz: 0, perspective: 1300 },
  fStop = 5.0,
  startFrame = 0,
  motionCurve = "ease-bicubic",
  surfaceBg = "rgba(15, 23, 42, 0.94)",
  borderColor = "rgba(148, 163, 184, 0.24)",
  fontFamily = "Inter, system-ui, sans-serif",
  style,
}) => {
  const frame = useCurrentFrame();
  const lens = resolveLensFocus(fStop);
  const angle = resolveCameraAngle(cameraAngle);
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  const connectedToActive = new Set<string>();
  if (activeNodeId) {
    connectedToActive.add(activeNodeId);
    for (const e of edges) {
      if (e.from === activeNodeId) connectedToActive.add(e.to);
      if (e.to === activeNodeId) connectedToActive.add(e.from);
    }
  }

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        perspective: angle.perspective,
        fontFamily,
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          transform: `rotateX(${angle.rx.toFixed(2)}deg) rotateY(${angle.ry.toFixed(2)}deg) rotateZ(${angle.rz.toFixed(2)}deg)`,
        }}
      >
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "visible" }}
        >
          {edges.map((edge, idx) => {
            const a = nodeMap.get(edge.from);
            const b = nodeMap.get(edge.to);
            if (!a || !b) return null;

            const x1 = (a.xPct / 100) * width;
            const y1 = (a.yPct / 100) * height;
            const x2 = (b.xPct / 100) * width;
            const y2 = (b.yPct / 100) * height;
            const dx = (x2 - x1) * 0.45;
            const p0: [number, number] = [x1, y1];
            const p1: [number, number] = [x1 + dx, y1];
            const p2: [number, number] = [x2 - dx, y2];
            const p3: [number, number] = [x2, y2];
            const dStr = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;

            const drawStart = edge.activeAtFrame ?? startFrame + idx * 5;
            const drawT = evaluateMotionCurve(
              interpolate(frame, [drawStart, drawStart + 24], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              motionCurve
            );
            const approxLen = Math.hypot(x2 - x1, y2 - y1) * 1.25;
            const isHighlighted =
              !activeNodeId || edge.from === activeNodeId || edge.to === activeNodeId;
            const edgeColor = edge.color ?? a.accentColor ?? "#60a5fa";
            const pulseT = ((frame - drawStart) * 0.032) % 1;
            const [bx, by] = cubicBezierPoint(p0, p1, p2, p3, Math.max(0, pulseT));

            return (
              <g key={`${edge.from}-${edge.to}-${idx}`} opacity={isHighlighted ? 1 : 0.25}>
                <path
                  d={dStr}
                  fill="none"
                  stroke={edgeColor}
                  strokeOpacity={0.28}
                  strokeWidth="4"
                />
                <path
                  d={dStr}
                  fill="none"
                  stroke={edgeColor}
                  strokeWidth="2.2"
                  strokeDasharray={approxLen}
                  strokeDashoffset={approxLen * (1 - drawT)}
                  strokeLinecap="round"
                />
                {drawT > 0.75 && isHighlighted ? (
                  <>
                    <circle cx={bx} cy={by} r="7" fill={edgeColor} fillOpacity="0.35" />
                    <circle cx={bx} cy={by} r="3.6" fill="#ffffff" />
                  </>
                ) : null}
              </g>
            );
          })}
        </svg>

        {nodes.map((node, idx) => {
          const cx = (node.xPct / 100) * width;
          const cy = (node.yPct / 100) * height;
          const accent = node.accentColor ?? "#60a5fa";
          const enterT = evaluateMotionCurve(
            interpolate(frame, [startFrame + idx * 4, startFrame + idx * 4 + 18], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            motionCurve
          );

          const isPrimary = !activeNodeId || node.id === activeNodeId;
          const isLinked = connectedToActive.has(node.id);
          const focusVal = isPrimary ? 1 : isLinked ? 0.85 : 0.45;
          const blurPx = Math.min(1.2, (1 - focusVal) * lens.maxBlurPx * 0.35);
          const opacity = enterT * (0.72 + 0.28 * focusVal);
          const scale = (0.88 + 0.12 * enterT) * (isPrimary && activeNodeId ? 1.07 : 1);

          return (
            <div
              key={node.id}
              style={{
                position: "absolute",
                left: cx,
                top: cy,
                minWidth: 168,
                transform: `translate(-50%, -50%) scale(${scale.toFixed(4)})`,
                opacity,
                filter: blurPx > 0.15 ? `blur(${blurPx.toFixed(2)}px)` : undefined,
                zIndex: isPrimary ? 30 : 10,
              }}
            >
              <div
                style={{
                  padding: "11px 14px",
                  borderRadius: 16,
                  backgroundColor: surfaceBg,
                  border: `1.6px solid ${isPrimary && activeNodeId ? accent : borderColor}`,
                  boxShadow:
                    isPrimary && activeNodeId
                      ? `0 22px 46px rgba(0, 0, 0, 0.88), 0 0 28px ${accent}55`
                      : "0 14px 32px rgba(0, 0, 0, 0.75)",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                {node.icon ? (
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 10,
                      backgroundColor: `${accent}24`,
                      color: accent,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {node.icon}
                  </div>
                ) : (
                  <div
                    style={{
                      width: 11,
                      height: 11,
                      borderRadius: 9999,
                      backgroundColor: accent,
                      boxShadow: `0 0 12px ${accent}`,
                      flexShrink: 0,
                    }}
                  />
                )}
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 800, color: "#f8fafc", whiteSpace: "nowrap" }}>
                    {node.label}
                  </div>
                  {node.subtitle ? (
                    <div style={{ fontSize: 11, color: "#94a3b8", whiteSpace: "nowrap" }}>{node.subtitle}</div>
                  ) : null}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
