import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  evaluateMotionCurve,
  resolveLensFocus,
  type MotionCurveName,
} from "./UnifiedPageCamera";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SCRAMBLE_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+/<>[]";

function isLightSurface(color?: string): boolean {
  if (!color) return false;
  const c = color.trim().toLowerCase();
  if (c === "white" || c === "#fff" || c === "#ffffff") return true;
  if (c.startsWith("#")) {
    const hex = c.slice(1);
    const full =
      hex.length === 3 || hex.length === 4
        ? hex
            .slice(0, 3)
            .split("")
            .map((ch) => ch + ch)
            .join("")
        : hex.slice(0, 6);
    if (full.length === 6) {
      const r = parseInt(full.slice(0, 2), 16);
      const g = parseInt(full.slice(2, 4), 16);
      const b = parseInt(full.slice(4, 6), 16);
      if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
        return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.58;
      }
    }
  }
  const m = c.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
  if (m) {
    return (0.299 * Number(m[1]) + 0.587 * Number(m[2]) + 0.114 * Number(m[3])) / 255 > 0.58;
  }
  return false;
}

function toTranslucentMidTint(tint: string, alpha = 0.52): string {
  const c = tint.trim().toLowerCase();
  if (c.startsWith("#")) {
    const hex = c.slice(1);
    const full =
      hex.length === 3 || hex.length === 4
        ? hex
            .slice(0, 3)
            .split("")
            .map((ch) => ch + ch)
            .join("")
        : hex.slice(0, 6);
    if (full.length === 6) {
      const r = parseInt(full.slice(0, 2), 16);
      const g = parseInt(full.slice(2, 4), 16);
      const b = parseInt(full.slice(4, 6), 16);
      if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
      }
    }
  }
  const m = c.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
  if (m) {
    return `rgba(${m[1]}, ${m[2]}, ${m[3]}, ${alpha})`;
  }
  return isLightSurface(tint) ? `rgba(248, 250, 252, ${alpha})` : `rgba(9, 13, 22, ${alpha})`;
}

function defaultCardShadow(surfaceBg?: string, emphasized = false): string {
  if (isLightSurface(surfaceBg)) {
    return emphasized
      ? "0 2px 5px rgba(15, 23, 42, 0.09), 0 14px 30px -4px rgba(30, 41, 59, 0.16), 0 24px 48px -8px rgba(30, 41, 59, 0.10), inset 0 1.5px 0 #ffffff"
      : "0 2px 4px rgba(15, 23, 42, 0.08), 0 8px 20px -3px rgba(30, 41, 59, 0.14), inset 0 1.5px 0 #ffffff";
  }
  return emphasized
    ? "0 10px 26px rgba(0, 0, 0, 0.44), inset 0 1px 0 rgba(255, 255, 255, 0.06)"
    : "0 6px 18px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.04)";
}

function resolveStepPosition(
  frame: number,
  switchFrames: number[],
  transitionFrames: number,
  curve: MotionCurveName
): number {
  let pos = 0;
  for (let i = 0; i < switchFrames.length; i++) {
    const sf = switchFrames[i];
    if (frame <= sf) break;
    const raw = Math.min(1, (frame - sf) / Math.max(1, transitionFrames));
    pos += evaluateMotionCurve(raw, curve);
  }
  return pos;
}

export interface Carousel3DRingItem {
  id: string;
  content: React.ReactNode;
}

/**
 * 3D cylindrical orbital carousel (`CarouselRing` / `CircularSlider`) with depth-sorted stacking,
 * front spotlight scaling, and physical f-stop rear aperture bokeh.
 */
export const Carousel3DRing: React.FC<{
  items: Carousel3DRingItem[];
  radius?: number;
  cardWidth?: number;
  cardHeight?: number;
  speedDegPerFrame?: number;
  startAngleDeg?: number;
  tiltXDeg?: number;
  fStop?: number;
  perspective?: number;
  width?: number;
  height?: number;
  surfaceBg?: string;
  borderColor?: string;
  accentColor?: string;
  style?: React.CSSProperties;
}> = ({
  items,
  radius = 340,
  cardWidth = 220,
  cardHeight = 280,
  speedDegPerFrame = 0.75,
  startAngleDeg = 0,
  tiltXDeg = -8,
  fStop = 3.2,
  perspective = 1200,
  width = 920,
  height = 420,
  surfaceBg = "rgba(15, 23, 42, 0.92)",
  borderColor = "rgba(148, 163, 184, 0.28)",
  accentColor = "#38bdf8",
  style,
}) => {
  const frame = useCurrentFrame();
  const lens = resolveLensFocus(fStop);
  const count = Math.max(1, items.length);

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        perspective,
        overflow: "visible",
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          transform: `rotateX(${tiltXDeg.toFixed(2)}deg)`,
        }}
      >
        {items.map((item, idx) => {
          const thetaDeg = startAngleDeg + (360 / count) * idx + frame * speedDegPerFrame;
          const thetaRad = (thetaDeg * Math.PI) / 180;
          const depth = Math.cos(thetaRad);
          const focus = interpolate(depth, [-1, 1], [0.15, 1], CLAMP);
          const scale = interpolate(depth, [-1, 1], [0.84, 1.08], CLAMP);
          const brightness = interpolate(depth, [-1, 1], [0.46, 1.0], CLAMP);
          const opacity = interpolate(depth, [-1, -0.35, 1], [0.28, 0.72, 1], CLAMP);
          const blurPx = Math.max(0, (0.45 - depth) * 0.65 * lens.maxBlurPx);
          const isFront = depth > 0.82;

          return (
            <div
              key={item.id}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: cardWidth,
                height: cardHeight,
                borderRadius: 20,
                backgroundColor: surfaceBg,
                border: `1.5px solid ${isFront ? accentColor : borderColor}`,
                boxShadow: defaultCardShadow(surfaceBg, isFront),
                transform: `translate(-50%, -50%) rotateY(${thetaDeg.toFixed(2)}deg) translateZ(${radius}px) scale(${scale.toFixed(4)})`,
                zIndex: Math.round(50 + focus * 50),
                opacity,
                filter: `${blurPx > 0.12 ? `blur(${blurPx.toFixed(2)}px) ` : ""}brightness(${brightness.toFixed(2)})`,
                overflow: "hidden",
                boxSizing: "border-box",
              }}
            >
              {item.content}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export interface ArcFanShowcaseItem {
  id: string;
  title?: string;
  content: React.ReactNode;
}

/**
 * Dual-mode radial `ArcCarousel` or layered `FanDeck` showcase driven strictly per-frame
 * with weighted curve interpolation and synchronized indicator dots.
 */
export const ArcFanShowcase: React.FC<{
  items: ArcFanShowcaseItem[];
  variant?: "arc" | "fan";
  activeIndex?: number;
  switchFrames?: number[];
  transitionFrames?: number;
  motionCurve?: MotionCurveName;
  cardWidth?: number;
  cardHeight?: number;
  arcRadius?: number;
  accentColor?: string;
  surfaceBg?: string;
  borderColor?: string;
  textColor?: string;
  fontFamily?: string;
  showDots?: boolean;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}> = ({
  items,
  variant = "fan",
  activeIndex = 0,
  switchFrames,
  transitionFrames = 20,
  motionCurve = "ease-bicubic",
  cardWidth = 220,
  cardHeight = 290,
  arcRadius = 320,
  accentColor = "#38bdf8",
  surfaceBg = "rgba(15, 23, 42, 0.94)",
  borderColor = "rgba(148, 163, 184, 0.28)",
  textColor = "#f8fafc",
  fontFamily = "Inter, system-ui, sans-serif",
  showDots = true,
  width = 860,
  height = 460,
  style,
}) => {
  const frame = useCurrentFrame();
  const count = Math.max(1, items.length);
  const rawPos =
    switchFrames && switchFrames.length > 0
      ? resolveStepPosition(frame, switchFrames, transitionFrames, motionCurve)
      : activeIndex;
  const activePos = Math.max(0, Math.min(count - 1, rawPos));
  const nearestIdx = Math.round(activePos);
  const activeTitle = items[nearestIdx]?.title;

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        perspective: 1250,
        fontFamily,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        ...style,
      }}
    >
      {items.map((item, idx) => {
        const offset = idx - activePos;
        const absOff = Math.abs(offset);
        const isCurrent = absOff < 0.45;

        let tx = 0;
        let ty = 0;
        let rotZ = 0;
        let rotY = 0;
        let scale = 1;

        if (variant === "arc") {
          const stepDeg = 20;
          const angleRad = ((offset * stepDeg) * Math.PI) / 180;
          tx = Math.sin(angleRad) * arcRadius;
          ty = (1 - Math.cos(angleRad)) * (arcRadius * 0.56) - 34;
          rotZ = offset * stepDeg * 0.85;
          scale = interpolate(absOff, [0, 1.5, 3], [1.06, 0.9, 0.76], CLAMP);
        } else {
          tx = offset * (cardWidth * 0.48);
          ty = absOff * 18 - (isCurrent ? 14 : 0);
          rotZ = offset * 8.5;
          rotY = -offset * 6.5;
          scale = interpolate(absOff, [0, 1.2, 3], [1.06, 0.92, 0.8], CLAMP);
        }

        const opacity = interpolate(absOff, [0, 1.5, 3], [1, 0.85, 0.46], CLAMP);
        const brightness = interpolate(absOff, [0, 2], [1, 0.58], CLAMP);

        return (
          <div
            key={item.id}
            style={{
              position: "absolute",
              left: "50%",
              top: variant === "arc" ? "44%" : "46%",
              width: cardWidth,
              height: cardHeight,
              borderRadius: 22,
              backgroundColor: surfaceBg,
              border: `1.5px solid ${isCurrent ? accentColor : borderColor}`,
              boxShadow: defaultCardShadow(surfaceBg, isCurrent),
              transformOrigin: variant === "arc" ? "50% 95%" : "50% 88%",
              transform: `translate(-50%, -50%) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) scale(${scale.toFixed(4)})`,
              zIndex: Math.round(50 - absOff * 10),
              opacity,
              filter: `brightness(${brightness.toFixed(2)})`,
              overflow: "hidden",
              boxSizing: "border-box",
            }}
          >
            {item.content}
          </div>
        );
      })}

      {activeTitle || showDots ? (
        <div
          style={{
            position: "absolute",
            bottom: 12,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
            zIndex: 80,
          }}
        >
          {activeTitle ? (
            <div
              style={{
                fontSize: 20,
                fontWeight: 800,
                color: textColor,
                letterSpacing: "-0.02em",
                textShadow: "0 6px 20px rgba(0, 0, 0, 0.8)",
              }}
            >
              {activeTitle}
            </div>
          ) : null}
          {showDots && count > 1 ? (
            <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
              {items.map((item, idx) => {
                const active = idx === nearestIdx;
                return (
                  <div
                    key={item.id}
                    style={{
                      width: active ? 22 : 7,
                      height: 7,
                      borderRadius: 9999,
                      backgroundColor: active ? accentColor : "rgba(148, 163, 184, 0.36)",
                    }}
                  />
                );
              })}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
};

/**
 * Deterministic typography kinetic reveals (`scramble`, `roll3d`, `diff`) inspired by
 * high-craft React motion primitives using pure seeded hashing.
 */
export const KineticTextFX: React.FC<{
  variant: "scramble" | "roll3d" | "diff";
  text: string;
  previousText?: string;
  startFrame?: number;
  durationFrames?: number;
  accentColor?: string;
  textColor?: string;
  mutedColor?: string;
  fontSize?: number;
  fontFamily?: string;
  fontWeight?: number;
  style?: React.CSSProperties;
}> = ({
  variant,
  text,
  previousText = "",
  startFrame = 0,
  durationFrames = 24,
  accentColor = "#38bdf8",
  textColor = "#f8fafc",
  mutedColor = "#94a3b8",
  fontSize = 36,
  fontFamily = "Inter, system-ui, sans-serif",
  fontWeight = 800,
  style,
}) => {
  const frame = useCurrentFrame();
  const rawT = interpolate(frame, [startFrame, startFrame + Math.max(1, durationFrames)], [0, 1], CLAMP);

  if (variant === "scramble") {
    const eased = evaluateMotionCurve(rawT, "ease-bicubic");
    const lockedCount = Math.floor(eased * text.length);
    const tick = Math.floor(Math.max(0, frame - startFrame) * 0.65);

    return (
      <span
        style={{
          display: "inline-flex",
          flexWrap: "wrap",
          fontFamily,
          fontSize,
          fontWeight,
          letterSpacing: "-0.02em",
          fontVariantNumeric: "tabular-nums",
          color: textColor,
          ...style,
        }}
      >
        {text.split("").map((ch, idx) => {
          const isLocked = idx < lockedCount || rawT >= 1 || ch === " ";
          const glyphIdx = Math.abs((idx * 31 + tick * 17 + text.length * 7) % SCRAMBLE_GLYPHS.length);
          const displayCh = isLocked ? ch : SCRAMBLE_GLYPHS[glyphIdx];
          return (
            <span
              key={idx}
              style={{
                display: "inline-block",
                minWidth: ch === " " ? "0.28em" : undefined,
                color: isLocked ? textColor : accentColor,
                opacity: isLocked ? 1 : 0.82,
              }}
            >
              {displayCh}
            </span>
          );
        })}
      </span>
    );
  }

  if (variant === "diff") {
    const strikeW = evaluateMotionCurve(interpolate(rawT, [0, 0.45], [0, 1], CLAMP), "ease-bicubic");
    const prevOpacity = interpolate(rawT, [0.35, 0.72], [0.95, 0.35], CLAMP);
    const nextReveal = evaluateMotionCurve(interpolate(rawT, [0.38, 1], [0, 1], CLAMP), "expo-snap");

    return (
      <div
        style={{
          display: "inline-flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 14,
          fontFamily,
          fontSize,
          fontWeight,
          letterSpacing: "-0.025em",
          ...style,
        }}
      >
        {previousText ? (
          <span style={{ position: "relative", color: mutedColor, opacity: prevOpacity }}>
            {previousText}
            <span
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: "52%",
                height: Math.max(2, Math.round(fontSize * 0.08)),
                backgroundColor: "#fb7185",
                transformOrigin: "left center",
                transform: `scaleX(${strikeW.toFixed(4)})`,
              }}
            />
          </span>
        ) : null}

        <span
          style={{
            position: "relative",
            padding: "2px 10px",
            borderRadius: 10,
            color: textColor,
            backgroundColor: `${accentColor}22`,
            border: `1px solid ${accentColor}55`,
            opacity: nextReveal,
            transform: `translate3d(0, ${((1 - nextReveal) * 14).toFixed(2)}px, 0)`,
          }}
        >
          {text}
        </span>
      </div>
    );
  }

  const chars = text.split("");
  const perCharOffset = durationFrames / Math.max(8, chars.length * 1.4);

  return (
    <span
      style={{
        display: "inline-flex",
        flexWrap: "wrap",
        perspective: 720,
        fontFamily,
        fontSize,
        fontWeight,
        letterSpacing: "-0.025em",
        color: textColor,
        ...style,
      }}
    >
      {chars.map((ch, idx) => {
        const cStart = startFrame + idx * perCharOffset;
        const cT = evaluateMotionCurve(interpolate(frame, [cStart, cStart + 14], [0, 1], CLAMP), "expo-snap");
        const rotX = interpolate(cT, [0, 1], [-88, 0], CLAMP);
        const y = interpolate(cT, [0, 1], [10, 0], CLAMP);

        return (
          <span
            key={idx}
            style={{
              display: "inline-block",
              minWidth: ch === " " ? "0.28em" : undefined,
              transformOrigin: "center bottom",
              transform: `translate3d(0, ${y.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg)`,
              opacity: cT,
            }}
          >
            {ch}
          </span>
        );
      })}
    </span>
  );
};

/**
 * Stateful 60fps-style interactive CTA (`idle -> tactile press -> spinner -> optional shake -> verified checkmark`)
 * with critically-damped click physics, crossfaded state layers, and strict outline-only SVG perimeter beam.
 */
export const MorphStateButton: React.FC<{
  idleLabel: string;
  loadingLabel?: string;
  successLabel?: string;
  pressFrame?: number;
  loadingFrames?: number;
  shakeFrame?: number;
  glowRing?: boolean;
  accentColor?: string;
  successColor?: string;
  surfaceBg?: string;
  textColor?: string;
  fontFamily?: string;
  width?: number;
  height?: number;
  borderRadius?: number;
  borderWidth?: number;
  baseShadow?: string;
  style?: React.CSSProperties;
}> = ({
  idleLabel,
  loadingLabel = "Processing",
  successLabel = "Confirmed",
  pressFrame = 24,
  loadingFrames = 26,
  shakeFrame,
  glowRing = true,
  accentColor = "#38bdf8",
  successColor = "#10b981",
  surfaceBg = "#0f172a",
  textColor = "#f8fafc",
  fontFamily = "Inter, system-ui, sans-serif",
  width = 240,
  height = 54,
  borderRadius = 14,
  borderWidth = 1.8,
  baseShadow,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const successFrame = pressFrame + loadingFrames;
  const hoverEase = Easing.bezier(0.22, 1, 0.36, 1);
  const sinkEase = Easing.bezier(0.32, 0, 0.22, 1);

  let pressTy = 0;
  let pressScale = 1;
  let pressDepth = 0;

  if (frame < pressFrame) {
    const hoverT = interpolate(frame, [pressFrame - 6, pressFrame], [0, 1], {
      ...CLAMP,
      easing: hoverEase,
    });
    pressTy = -1.4 * hoverT;
    pressScale = 1 + 0.012 * hoverT;
  } else if (frame <= pressFrame + 5) {
    const sinkT = interpolate(frame, [pressFrame, pressFrame + 5], [0, 1], {
      ...CLAMP,
      easing: sinkEase,
    });
    pressTy = interpolate(sinkT, [0, 1], [-1.4, 2.0]);
    pressScale = interpolate(sinkT, [0, 1], [1.012, 0.95]);
    pressDepth = sinkT;
  } else {
    const releaseT = spring({
      frame: frame - (pressFrame + 5),
      fps,
      config: { damping: 18, stiffness: 210, mass: 0.78 },
    });
    pressTy = interpolate(releaseT, [0, 1], [2.0, 0]);
    pressScale = interpolate(releaseT, [0, 1], [0.95, 1.0]);
    pressDepth = Math.max(0, 1 - releaseT);
  }

  const successT =
    frame >= successFrame
      ? spring({
          frame: frame - successFrame,
          fps,
          config: { damping: 20, stiffness: 165, mass: 0.85 },
        })
      : 0;
  const clampedSucc = Math.min(1, Math.max(0, successT));
  const confirmPulse = 1 + 0.022 * Math.sin(clampedSucc * Math.PI) * (1 - clampedSucc * 0.35);

  let shakeX = 0;
  if (shakeFrame !== undefined && frame >= shakeFrame && frame < shakeFrame + 16) {
    const dt = (frame - shakeFrame) / 16;
    shakeX = 9 * Math.exp(-3.6 * dt) * Math.sin(dt * Math.PI * 5);
  }

  const loadingIn = interpolate(frame, [pressFrame + 5, pressFrame + 9], [0, 1], {
    ...CLAMP,
    easing: hoverEase,
  });
  const loadingOut = interpolate(frame, [successFrame - 4, successFrame], [1, 0], {
    ...CLAMP,
    easing: hoverEase,
  });
  const successIn = interpolate(frame, [successFrame + 1, successFrame + 7], [0, 1], {
    ...CLAMP,
    easing: hoverEase,
  });
  const idleOpacity = interpolate(frame, [pressFrame + 1, pressFrame + 5], [1, 0], {
    ...CLAMP,
    easing: hoverEase,
  });
  const loadingOpacity = loadingIn * loadingOut;
  const successOpacity = successIn;

  const idleY = -6 * (1 - idleOpacity);
  const loadingY = (1 - loadingIn) * 6 - (1 - loadingOut) * 6;
  const successY = (1 - successIn) * 6;

  // Smooth C2-continuous perimeter comet travel (gentle loading boost via exact raised-cosine integral)
  const boostU = interpolate(frame, [pressFrame, successFrame], [0, 1], CLAMP);
  const extraTravel =
    0.85 * Math.max(1, loadingFrames) * (0.5 * boostU - Math.sin(2 * Math.PI * boostU) / (4 * Math.PI));
  const beamOffset = (frame * 1.05 + extraTravel) % 100;

  const spinAngle = ((frame - pressFrame) * 14) % 360;
  const checkProgress = interpolate(frame, [successFrame + 2, successFrame + 14], [0, 1], {
    ...CLAMP,
    easing: hoverEase,
  });

  const currentWidth = Math.round((width - width * 0.05 * clampedSucc) * 10) / 10;
  const totalScale = pressScale * confirmPulse;
  const labelFontSize = Math.min(15.5, Math.max(11, Math.round(height * 0.37)));
  const iconSize = height < 42 ? 14 : 18;
  const layerPad = height < 42 ? "0 10px" : "0 14px";
  const layerGap = height < 42 ? 6 : 10;

  const bw = Math.max(1, borderWidth);
  const rectW = Math.max(1, currentWidth - bw);
  const rectH = Math.max(1, height - bw);
  const pillRx = Math.max(1, Math.min(borderRadius, Math.min(rectW, rectH) / 2));

  const lightBtn = isLightSurface(surfaceBg);
  const dropRgb = lightBtn ? "30, 41, 59" : "0, 0, 0";
  const dropY = (lightBtn ? 6 : 9) - (lightBtn ? 4 : 5) * pressDepth;
  const dropBlur = (lightBtn ? 16 : 22) - (lightBtn ? 9 : 11) * pressDepth;
  const dropAlpha = (lightBtn ? 0.15 : 0.42) - (lightBtn ? 0.05 : 0.08) * pressDepth;
  const insetDark = (lightBtn ? 0.14 : 0.65) * pressDepth;
  const insetTopHighlight = (lightBtn ? 0.95 : 0.09) * (1 - pressDepth * 0.6);

  const renderBeamStrokeGroup = (strokeColor: string, opacityScale: number) => (
    <g opacity={opacityScale}>
      <rect
        x={bw / 2}
        y={bw / 2}
        width={rectW}
        height={rectH}
        rx={pillRx}
        ry={pillRx}
        pathLength={100}
        fill="none"
        stroke={strokeColor}
        strokeWidth={bw + 1.4}
        strokeOpacity={0.28}
        strokeDasharray="18 82"
        strokeDashoffset={-beamOffset}
        strokeLinecap="round"
        style={{ filter: "blur(0.8px)" }}
      />
      <rect
        x={bw / 2}
        y={bw / 2}
        width={rectW}
        height={rectH}
        rx={pillRx}
        ry={pillRx}
        pathLength={100}
        fill="none"
        stroke={strokeColor}
        strokeWidth={bw + 0.35}
        strokeOpacity={0.82}
        strokeDasharray="13 87"
        strokeDashoffset={-((beamOffset + 4) % 100)}
        strokeLinecap="round"
      />
      <rect
        x={bw / 2}
        y={bw / 2}
        width={rectW}
        height={rectH}
        rx={pillRx}
        ry={pillRx}
        pathLength={100}
        fill="none"
        stroke="#ffffff"
        strokeWidth={Math.max(1.2, bw - 0.2)}
        strokeOpacity={0.88}
        strokeDasharray="4 96"
        strokeDashoffset={-((beamOffset + 12) % 100)}
        strokeLinecap="round"
      />
    </g>
  );

  return (
    <div
      style={{
        position: "relative",
        width: currentWidth,
        height,
        borderRadius,
        backgroundColor: surfaceBg,
        border: style?.border ?? (lightBtn ? "1.5px solid #cbd5e1" : "1px solid rgba(148, 163, 184, 0.24)"),
        transform: `translate3d(${shakeX.toFixed(2)}px, ${pressTy.toFixed(2)}px, 0) scale(${totalScale.toFixed(4)})`,
        boxShadow:
          pressDepth < 0.08 && baseShadow
            ? baseShadow
            : `0 ${dropY.toFixed(1)}px ${dropBlur.toFixed(1)}px rgba(${dropRgb}, ${dropAlpha.toFixed(3)}), inset 0 ${(1 + 2 * pressDepth).toFixed(1)}px ${(1 + 5 * pressDepth).toFixed(1)}px rgba(${dropRgb}, ${insetDark.toFixed(3)}), inset 0 1px 0 rgba(255, 255, 255, ${insetTopHighlight.toFixed(3)})`,
        fontFamily,
        boxSizing: "border-box",
        overflow: "visible",
        ...style,
      }}
    >
      {/* Solid opaque interior: strict outline-only perimeter beam with zero interior fill wash or halo bleed */}

      {/* Crossfading Button Content States */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius,
          overflow: "hidden",
          color: textColor,
          fontSize: labelFontSize,
          fontWeight: 700,
          letterSpacing: "-0.01em",
          zIndex: 2,
        }}
      >
        {idleOpacity > 0.01 ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              padding: layerPad,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: layerGap,
              whiteSpace: "nowrap",
              opacity: Number(idleOpacity.toFixed(3)),
              transform: `translate3d(0, ${idleY.toFixed(2)}px, 0)`,
            }}
          >
            <span>{idleLabel}</span>
          </div>
        ) : null}

        {loadingOpacity > 0.01 ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              padding: layerPad,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: layerGap,
              whiteSpace: "nowrap",
              opacity: Number(loadingOpacity.toFixed(3)),
              transform: `translate3d(0, ${loadingY.toFixed(2)}px, 0)`,
            }}
          >
            <svg
              width={iconSize}
              height={iconSize}
              viewBox="0 0 24 24"
              style={{ transform: `rotate(${spinAngle.toFixed(1)}deg)`, flexShrink: 0 }}
            >
              <circle cx="12" cy="12" r="9" fill="none" stroke="rgba(148, 163, 184, 0.25)" strokeWidth="2.8" />
              <circle
                cx="12"
                cy="12"
                r="9"
                fill="none"
                stroke={accentColor}
                strokeWidth="2.8"
                strokeDasharray="36 22"
                strokeLinecap="round"
              />
            </svg>
            <span>{loadingLabel}</span>
          </div>
        ) : null}

        {successOpacity > 0.01 ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              padding: layerPad,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: layerGap,
              whiteSpace: "nowrap",
              opacity: Number(successOpacity.toFixed(3)),
              transform: `translate3d(0, ${successY.toFixed(2)}px, 0)`,
            }}
          >
            <svg width={iconSize + 1} height={iconSize + 1} viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
              <circle cx="12" cy="12" r="10" fill={`${successColor}30`} stroke={successColor} strokeWidth="2" />
              <path
                d="M7.5 12.5L10.6 15.5L16.8 9"
                stroke={successColor}
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={20}
                strokeDashoffset={(20 * (1 - checkProgress)).toFixed(2)}
              />
            </svg>
            <span style={{ color: successColor }}>{successLabel}</span>
          </div>
        ) : null}
      </div>

      {/* Strict Outline-Only SVG Perimeter Beam (zero interior fill bleed) */}
      <svg
        width={currentWidth}
        height={height}
        viewBox={`0 0 ${currentWidth} ${height}`}
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          overflow: "visible",
          zIndex: 4,
        }}
      >
        <rect
          x={bw / 2}
          y={bw / 2}
          width={rectW}
          height={rectH}
          rx={pillRx}
          ry={pillRx}
          fill="none"
          stroke={successIn >= 0.5 ? `${successColor}66` : "rgba(148, 163, 184, 0.28)"}
          strokeWidth={1.25}
        />
        {glowRing ? (
          <>
            {1 - successIn > 0.01 ? renderBeamStrokeGroup(accentColor, Number((1 - successIn).toFixed(3))) : null}
            {successIn > 0.01 ? renderBeamStrokeGroup(successColor, Number(successIn.toFixed(3))) : null}
          </>
        ) : null}
      </svg>
    </div>
  );
};

/**
 * Deterministic Fibonacci-sphere point-cloud globe (`ParticleGlobe`) projected directly to SVG
 * with sorted depth opacity and dot scaling for crisp zero-overhead ambient backdrops.
 */
export const ParticleGlobeStage: React.FC<{
  size?: number;
  pointCount?: number;
  speedDegPerFrame?: number;
  tiltXDeg?: number;
  dotColor?: string;
  highlightColor?: string;
  showRings?: boolean;
  style?: React.CSSProperties;
}> = ({
  size = 360,
  pointCount = 180,
  speedDegPerFrame = 0.45,
  tiltXDeg = 18,
  dotColor = "#38bdf8",
  highlightColor = "#34d399",
  showRings = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const rotY = (frame * speedDegPerFrame * Math.PI) / 180;
  const tiltX = (tiltXDeg * Math.PI) / 180;
  const sinTilt = Math.sin(tiltX);
  const cosTilt = Math.cos(tiltX);
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.39;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  const points: Array<{ sx: number; sy: number; z: number; idx: number }> = [];
  for (let i = 0; i < pointCount; i++) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / pointCount);
    const theta = goldenAngle * i + rotY;
    const x0 = Math.sin(phi) * Math.cos(theta);
    const y0 = Math.cos(phi);
    const z0 = Math.sin(phi) * Math.sin(theta);

    const y1 = y0 * cosTilt - z0 * sinTilt;
    const z1 = y0 * sinTilt + z0 * cosTilt;
    points.push({
      sx: cx + x0 * radius,
      sy: cy + y1 * radius,
      z: z1,
      idx: i,
    });
  }

  points.sort((a, b) => a.z - b.z);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ overflow: "visible", ...style }}
    >
      {showRings ? (
        <g opacity={0.28}>
          <circle cx={cx} cy={cy} r={radius} fill="none" stroke={dotColor} strokeWidth="1" strokeDasharray="4 6" />
          <ellipse cx={cx} cy={cy} rx={radius} ry={radius * 0.34} fill="none" stroke={dotColor} strokeWidth="1" />
        </g>
      ) : null}

      {points.map((p) => {
        const depthNorm = (p.z + 1) * 0.5;
        const r = 1.2 + depthNorm * 2.1;
        const opacity = 0.14 + Math.pow(depthNorm, 1.35) * 0.82;
        const isAccent = p.idx % 11 === 0 && depthNorm > 0.65;
        return (
          <circle
            key={p.idx}
            cx={p.sx.toFixed(1)}
            cy={p.sy.toFixed(1)}
            r={isAccent ? (r * 1.35).toFixed(2) : r.toFixed(2)}
            fill={isAccent ? highlightColor : dotColor}
            fillOpacity={opacity.toFixed(3)}
          />
        );
      })}
    </svg>
  );
};

/**
 * Stacked multi-layer progressive edge blur (`A softer edge` from Subframe Motion) creating
 * smooth optical focus attenuation along viewport edges without solid black rectangles.
 */
export const ProgressiveEdgeBlur: React.FC<{
  edge: "top" | "bottom";
  height?: number;
  layers?: number;
  maxBlurPx?: number;
  tint?: string;
  zIndex?: number;
}> = ({
  edge,
  height = 240,
  layers = 6,
  maxBlurPx = 14,
  tint = "rgba(3, 5, 10, 0.72)",
  zIndex = 36,
}) => {
  const safeLayers = Math.max(2, Math.min(10, layers));
  const seg = 1 / safeLayers;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        ...(edge === "top" ? { top: 0 } : { bottom: 0 }),
        height,
        pointerEvents: "none",
        zIndex,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            edge === "top"
              ? `linear-gradient(180deg, ${tint} 0%, ${toTranslucentMidTint(tint, 0.52)} 58%, transparent 100%)`
              : `linear-gradient(0deg, ${tint} 0%, ${toTranslucentMidTint(tint, 0.52)} 58%, transparent 100%)`,
        }}
      />
      {Array.from({ length: safeLayers }, (_, idx) => {
        const blur = (((idx + 1) / safeLayers) * maxBlurPx).toFixed(2);
        const start = Math.max(0, (idx - 0.35) * seg) * 100;
        const midA = Math.min(100, idx * seg * 100);
        const midB = Math.min(100, (idx + 1) * seg * 100);
        const end = Math.min(100, (idx + 1.45) * seg * 100);
        const gradDir = edge === "top" ? "0deg" : "180deg";
        const mask = `linear-gradient(${gradDir}, transparent ${start.toFixed(1)}%, #000 ${midA.toFixed(1)}%, #000 ${midB.toFixed(1)}%, transparent ${end.toFixed(1)}%)`;

        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              inset: 0,
              backdropFilter: `blur(${blur}px)`,
              WebkitBackdropFilter: `blur(${blur}px)`,
              maskImage: mask,
              WebkitMaskImage: mask,
            }}
          />
        );
      })}
    </div>
  );
};

export interface StackedPopupItem {
  id: string;
  badge?: string;
  title: string;
  subtitle?: string;
  metric?: string;
  accentColor?: string;
}

/**
 * Stacked toast / notification expansion deck (`Notification deck` from Subframe Motion):
 * fans cleanly from compact Z-ordered stack into spaced audit rows via spring easing.
 */
export const StackedPopupDeck: React.FC<{
  items: StackedPopupItem[];
  expandFrame?: number;
  itemHeight?: number;
  expandedGap?: number;
  collapsedGap?: number;
  width?: number;
  surfaceBg?: string;
  borderColor?: string;
  textColor?: string;
  mutedColor?: string;
  fontFamily?: string;
  showLeftStripe?: boolean;
  showBadges?: boolean;
  cardShadow?: string;
  style?: React.CSSProperties;
}> = ({
  items,
  expandFrame = 28,
  itemHeight = 84,
  expandedGap = 96,
  collapsedGap = 14,
  width = 780,
  surfaceBg = "rgba(15, 23, 42, 0.96)",
  borderColor = "rgba(148, 163, 184, 0.28)",
  textColor = "#f8fafc",
  mutedColor = "#94a3b8",
  fontFamily = "Inter, system-ui, sans-serif",
  showLeftStripe = false,
  showBadges = false,
  cardShadow,
  style,
}) => {
  const lightDeck = isLightSurface(surfaceBg);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const expandT = spring({
    frame: Math.max(0, frame - expandFrame),
    fps,
    config: { damping: 16, stiffness: 175, mass: 0.85 },
  });
  const count = Math.max(1, items.length);
  const totalHeight = Math.round(
    itemHeight + (count - 1) * interpolate(expandT, [0, 1], [collapsedGap, expandedGap], CLAMP)
  );

  return (
    <div
      style={{
        position: "relative",
        width,
        height: totalHeight,
        fontFamily,
        ...style,
      }}
    >
      {items.map((item, idx) => {
        const y = idx * interpolate(expandT, [0, 1], [collapsedGap, expandedGap], CLAMP);
        const scale = interpolate(expandT, [0, 1], [1 - idx * 0.045, 1], CLAMP);
        const opacity = interpolate(expandT, [0, 1], [1 - idx * 0.16, 1], CLAMP);
        const accent = item.accentColor ?? "#38bdf8";

        return (
          <div
            key={item.id}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 0,
              height: itemHeight,
              padding: "14px 20px",
              borderRadius: 16,
              backgroundColor: surfaceBg,
              border: lightDeck ? `1.5px solid ${borderColor}` : `1px solid ${expandT > 0.45 ? `${accent}55` : borderColor}`,
              boxShadow: cardShadow ?? defaultCardShadow(surfaceBg, expandT > 0.45),
              transformOrigin: "center top",
              transform: `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`,
              zIndex: items.length - idx,
              opacity,
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
              {showLeftStripe ? (
                <div
                  style={{
                    width: 4,
                    height: 30,
                    borderRadius: 9999,
                    backgroundColor: accent,
                    flexShrink: 0,
                  }}
                />
              ) : (
                <div
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: 9999,
                    backgroundColor: accent,
                    flexShrink: 0,
                  }}
                />
              )}
              <div style={{ minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {item.badge && showBadges ? (
                    <span
                      style={{
                        padding: "2px 7px",
                        borderRadius: 6,
                        backgroundColor: lightDeck ? "rgba(15, 23, 42, 0.05)" : "rgba(148, 163, 184, 0.12)",
                        color: mutedColor,
                        fontSize: 10.5,
                        fontWeight: 700,
                      }}
                    >
                      {item.badge}
                    </span>
                  ) : item.badge ? (
                    <span style={{ fontSize: 10.5, fontWeight: 700, color: mutedColor, letterSpacing: "0.04em" }}>
                      {item.badge}
                    </span>
                  ) : null}
                  <span style={{ fontSize: 15.5, fontWeight: 700, color: textColor }}>
                    {item.title}
                  </span>
                </div>
                {item.subtitle ? (
                  <div style={{ fontSize: 12.5, color: mutedColor, marginTop: 3 }}>
                    {item.subtitle}
                  </div>
                ) : null}
              </div>
            </div>

            {item.metric ? (
              <div style={{ fontSize: 16, fontWeight: 900, color: accent, flexShrink: 0 }}>
                {item.metric}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};

/**
 * Two-beat cinematic macro camera dive -> shallow-DOF background dim -> elevated 3D center
 * popup or shared-element bottom sheet (`Parapet` + `Plasma Duo` + `Reelfolio Unveil`).
 */
export const MacroZoomPopupStage: React.FC<{
  children: React.ReactNode;
  popup?: React.ReactNode;
  popupVariant?: "center-card" | "bottom-sheet";
  popupAlign?: "center" | "left" | "right";
  popupRotateX?: number;
  popupRotateY?: number;
  popupRotateZ?: number;
  zoomStartFrame?: number;
  zoomDuration?: number;
  startScale?: number;
  peakScale?: number;
  focusX?: number;
  focusY?: number;
  startTiltX?: number;
  startTiltY?: number;
  endTiltX?: number;
  endTiltY?: number;
  popupEnterFrame?: number;
  fStop?: number;
  motionCurve?: MotionCurveName;
  canvasWidth?: number;
  canvasHeight?: number;
  background?: string;
  stageStyle?: React.CSSProperties;
}> = ({
  children,
  popup,
  popupVariant = "center-card",
  popupAlign = "center",
  popupRotateX = 0,
  popupRotateY = 0,
  popupRotateZ = 0,
  zoomStartFrame = 6,
  zoomDuration = 42,
  startScale = 1.04,
  peakScale = 1.62,
  focusX = 0,
  focusY = 0,
  startTiltX = -14,
  startTiltY = 8,
  endTiltX = 0,
  endTiltY = 0,
  popupEnterFrame = 44,
  fStop = 1.8,
  motionCurve = "smooth-cinematic",
  canvasWidth = 1440,
  canvasHeight = 900,
  background = "#04070f",
  stageStyle,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isPortrait = height > width;
  const lens = resolveLensFocus(fStop);

  const zoomRaw = interpolate(
    frame,
    [zoomStartFrame, zoomStartFrame + Math.max(1, zoomDuration)],
    [0, 1],
    CLAMP
  );
  const zoomEased = evaluateMotionCurve(zoomRaw, motionCurve);
  const currentScale = startScale * Math.pow(Math.max(0.1, peakScale) / Math.max(0.1, startScale), zoomEased);
  const rx = interpolate(zoomEased, [0, 1], [startTiltX, endTiltX], CLAMP);
  const ry = interpolate(zoomEased, [0, 1], [startTiltY, endTiltY], CLAMP);
  const tx = interpolate(zoomEased, [0, 1], [0, focusX], CLAMP);
  const ty = interpolate(zoomEased, [0, 1], [0, focusY], CLAMP);

  const popupSpring = spring({
    frame: Math.max(0, frame - popupEnterFrame),
    fps,
    config: { damping: 16, stiffness: 170, mass: 0.88 },
  });
  const hasPopup = Boolean(popup) && frame >= popupEnterFrame;
  const dofBlend = hasPopup ? Math.min(1, popupSpring * 1.15) : 0;
  const bgBlur = dofBlend * Math.min(10, lens.maxBlurPx * 0.72);
  const bgBright = interpolate(dofBlend, [0, 1], [1, 0.36], CLAMP);

  const sheetY = interpolate(popupSpring, [0, 1], [320, 0], {
    ...CLAMP,
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const cardScale = interpolate(popupSpring, [0, 1], [0.76, 1.0], CLAMP);
  const cardY = interpolate(popupSpring, [0, 1], [72, 0], CLAMP);
  const justifyPopup =
    popupAlign === "left" ? "flex-start" : popupAlign === "right" ? "flex-end" : "center";
  const popupPadding = isPortrait
    ? popupVariant === "bottom-sheet"
      ? "0 48px 250px"
      : "260px 44px 210px"
    : popupVariant === "bottom-sheet"
      ? "0 64px 120px"
      : "215px 68px 105px";

  return (
    <AbsoluteFill style={{ backgroundColor: background, overflow: "hidden", ...stageStyle }}>
      {/* Macro Camera Stage (bounded overflow so background transforms never bleed) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          perspective: 1250,
          overflow: "hidden",
          filter: `${bgBlur > 0.15 ? `blur(${bgBlur.toFixed(2)}px) ` : ""}brightness(${bgBright.toFixed(3)})`,
        }}
      >
        <div
          style={{
            width: canvasWidth,
            height: canvasHeight,
            transform: `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${currentScale.toFixed(4)}) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`,
            transformStyle: "preserve-3d",
            flexShrink: 0,
          }}
        >
          {children}
        </div>
      </div>

      {/* Foreground Elevated Popup / Shared-Element Bottom Sheet */}
      {hasPopup ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: popupVariant === "bottom-sheet" ? "flex-end" : "center",
            justifyContent: justifyPopup,
            padding: popupPadding,
            perspective: 1300,
            pointerEvents: "none",
            zIndex: 25,
          }}
        >
          <div
            style={{
              opacity: Math.min(1, popupSpring * 1.4),
              transform:
                popupVariant === "bottom-sheet"
                  ? `translate3d(0, ${sheetY.toFixed(2)}px, 0) scale(${(0.95 + 0.05 * popupSpring).toFixed(4)}) rotateX(${popupRotateX}deg) rotateY(${popupRotateY}deg) rotateZ(${popupRotateZ}deg)`
                  : `translate3d(0, ${cardY.toFixed(2)}px, 0) scale(${cardScale.toFixed(4)}) rotateX(${popupRotateX}deg) rotateY(${popupRotateY}deg) rotateZ(${popupRotateZ}deg)`,
              transformOrigin: popupVariant === "bottom-sheet" ? "center bottom" : "center center",
              filter: dofBlend < 0.85 ? `blur(${((1 - dofBlend) * 3).toFixed(2)}px)` : undefined,
            }}
          >
            {popup}
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/**
 * Liquid-fill finance metric card (`Slosh Pots` from Scrolltide) powered by dual-frequency
 * deterministic SVG wave paths synced cleanly per frame.
 */
export const LiquidMetricCard: React.FC<{
  label: string;
  value: string;
  fillPercent: number;
  sublabel?: string;
  startFrame?: number;
  durationFrames?: number;
  accentColor?: string;
  surfaceBg?: string;
  borderColor?: string;
  textColor?: string;
  mutedColor?: string;
  width?: number | string;
  height?: number;
  fontFamily?: string;
  style?: React.CSSProperties;
}> = ({
  label,
  value,
  fillPercent,
  sublabel,
  startFrame = 8,
  durationFrames = 32,
  accentColor = "#10b981",
  surfaceBg = "#0c1322",
  borderColor = "rgba(148, 163, 184, 0.28)",
  textColor = "#f8fafc",
  mutedColor = "#94a3b8",
  width = "100%",
  height = 186,
  fontFamily = "Inter, system-ui, sans-serif",
  style,
}) => {
  const frame = useCurrentFrame();
  const riseT = evaluateMotionCurve(
    interpolate(frame, [startFrame, startFrame + Math.max(1, durationFrames)], [0, 1], CLAMP),
    "ease-bicubic"
  );
  const clampedFill = Math.max(6, Math.min(94, fillPercent)) * riseT;
  const svgW = 360;
  const svgH = 200;
  const baseY = svgH * (1 - clampedFill / 100);
  const phase = frame * 0.13;

  const wavePts: string[] = [];
  for (let i = 0; i <= 24; i++) {
    const x = (i / 24) * svgW;
    const wy =
      baseY +
      Math.sin((i / 24) * Math.PI * 3 + phase) * 5.5 +
      Math.cos((i / 24) * Math.PI * 5 - phase * 0.7) * 2.8;
    wavePts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)},${wy.toFixed(1)}`);
  }
  const wavePath = `${wavePts.join(" ")} L ${svgW},${svgH} L 0,${svgH} Z`;

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        borderRadius: 20,
        backgroundColor: surfaceBg,
        border: `1px solid ${isLightSurface(surfaceBg) ? borderColor : `${accentColor}44`}`,
        boxShadow: defaultCardShadow(surfaceBg, true),
        overflow: "hidden",
        fontFamily,
        padding: "18px 20px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        ...style,
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${svgW} ${svgH}`}
        preserveAspectRatio="none"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <linearGradient id={`liq-${label.replace(/[^a-zA-Z0-9]/g, "")}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.34" />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0.12" />
          </linearGradient>
        </defs>
        <path d={wavePath} fill={`url(#liq-${label.replace(/[^a-zA-Z0-9]/g, "")})`} />
      </svg>

      <div style={{ position: "relative", zIndex: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: mutedColor }}>{label}</span>
        <span
          style={{
            padding: "3px 9px",
            borderRadius: 9999,
            backgroundColor: `${accentColor}26`,
            border: `1px solid ${borderColor}`,
            fontSize: 11.5,
            fontWeight: 800,
            color: accentColor,
          }}
        >
          {Math.round(clampedFill)}%
        </span>
      </div>

      <div style={{ position: "relative", zIndex: 2 }}>
        <div style={{ fontSize: 32, fontWeight: 900, color: textColor, letterSpacing: "-0.025em" }}>
          {value}
        </div>
        {sublabel ? (
          <div style={{ fontSize: 12.5, fontWeight: 600, color: accentColor, marginTop: 4 }}>
            {sublabel}
          </div>
        ) : null}
      </div>
    </div>
  );
};

/**
 * Orbiting perimeter beam card calibrated from Subframe Motion `border-beam` (MIT, adapted from Magic UI)
 * and `vanta.supply` dark hairline glass surfaces. Strictly frame-driven with outline-only CSS mask isolation.
 */
export const BorderBeamCard: React.FC<{
  children: React.ReactNode;
  width?: number | string;
  padding?: number | string;
  borderRadius?: number;
  borderWidth?: number;
  startFrame?: number;
  speedDegPerFrame?: number;
  beamArcDeg?: number;
  beamColor?: string;
  secondaryBeamColor?: string;
  surfaceBg?: string;
  baseBorderColor?: string;
  style?: React.CSSProperties;
}> = ({
  children,
  width = "100%",
  padding = 22,
  borderRadius = 20,
  borderWidth = 1.8,
  startFrame = 0,
  speedDegPerFrame = 2.4,
  beamArcDeg = 110,
  beamColor = "#38bdf8",
  secondaryBeamColor = "#a855f7",
  surfaceBg = "#0f172a",
  baseBorderColor = "rgba(148, 163, 184, 0.22)",
  style,
}) => {
  const frame = useCurrentFrame();
  const elapsed = Math.max(0, frame - startFrame);
  const angleDeg = (elapsed * speedDegPerFrame) % 360;

  return (
    <div
      style={{
        position: "relative",
        width,
        padding,
        borderRadius,
        backgroundColor: surfaceBg,
        boxShadow: `inset 0 0 0 1px ${baseBorderColor}, ${defaultCardShadow(surfaceBg, false)}`,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          zIndex: 1,
          flex: 1,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {children}
      </div>

      {/* Strict outline-only conic perimeter beam overlay (masked to border stroke only) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          padding: borderWidth,
          backgroundImage: `conic-gradient(from ${angleDeg.toFixed(2)}deg, transparent 0deg, ${beamColor} ${(beamArcDeg * 0.45).toFixed(1)}deg, ${secondaryBeamColor} ${(beamArcDeg * 0.85).toFixed(1)}deg, transparent ${beamArcDeg.toFixed(1)}deg)`,
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          pointerEvents: "none",
          zIndex: 4,
          boxSizing: "border-box",
        }}
      />
    </div>
  );
};

export type BottomSheetDetent = "peek" | "half" | "full";

/**
 * Multi-detent mobile/portrait bottom sheet calibrated from Subframe Motion `snap-sheet` (MIT)
 * and `60fps.design` #2126 Plasma Duo shared-element sheet transitions.
 */
export const DetentBottomSheet: React.FC<{
  children: React.ReactNode;
  detents?: BottomSheetDetent[];
  switchFrames?: number[];
  heightsPx?: { peek: number; half: number; full: number };
  backgroundContent?: React.ReactNode;
  sheetBg?: string;
  borderColor?: string;
  handleColor?: string;
  width?: number | string;
  height?: number | string;
  style?: React.CSSProperties;
}> = ({
  children,
  detents = ["peek", "half", "full"],
  switchFrames = [24, 68],
  heightsPx = { peek: 148, half: 320, full: 510 },
  backgroundContent,
  sheetBg = "#0f172a",
  borderColor = "rgba(148, 163, 184, 0.28)",
  handleColor = "rgba(148, 163, 184, 0.55)",
  width = "100%",
  height = 640,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const resolvedHeights = detents.map((d) => heightsPx[d]);
  let currentHeight = resolvedHeights[0] ?? heightsPx.peek;
  let dimProgress = detents[0] === "full" ? 1 : detents[0] === "half" ? 0.55 : 0.15;

  for (let i = 0; i < switchFrames.length; i++) {
    const sf = switchFrames[i];
    if (frame <= sf || i + 1 >= resolvedHeights.length) continue;
    const sp = spring({
      frame: frame - sf,
      fps,
      config: { damping: 22, stiffness: 175, mass: 0.9 },
    });
    const prevH = resolvedHeights[i];
    const nextH = resolvedHeights[i + 1];
    currentHeight = prevH + (nextH - prevH) * sp;

    const prevDim = detents[i] === "full" ? 1 : detents[i] === "half" ? 0.55 : 0.15;
    const nextDim = detents[i + 1] === "full" ? 1 : detents[i + 1] === "half" ? 0.55 : 0.15;
    dimProgress = prevDim + (nextDim - prevDim) * sp;
  }

  const lightSheet = isLightSurface(sheetBg);

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        overflow: "hidden",
        borderRadius: 24,
        ...style,
      }}
    >
      {backgroundContent ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            filter: lightSheet
              ? dimProgress > 0.2
                ? `blur(${(dimProgress * 3.5).toFixed(2)}px)`
                : undefined
              : dimProgress > 0.2
                ? `blur(${(dimProgress * 5).toFixed(2)}px) brightness(${(1 - dimProgress * 0.35).toFixed(3)})`
                : undefined,
          }}
        >
          {backgroundContent}
        </div>
      ) : null}

      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: lightSheet
            ? `rgba(218, 228, 240, ${(dimProgress * 0.55).toFixed(3)})`
            : `rgba(2, 6, 23, ${(dimProgress * 0.52).toFixed(3)})`,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: currentHeight,
          backgroundColor: sheetBg,
          borderTop: `${lightSheet ? "1.5px" : "1px"} solid ${borderColor}`,
          borderLeft: `${lightSheet ? "1.5px" : "1px"} solid ${borderColor}`,
          borderRight: `${lightSheet ? "1.5px" : "1px"} solid ${borderColor}`,
          borderRadius: "22px 22px 0 0",
          boxShadow: lightSheet
            ? "0 -6px 24px -2px rgba(30, 41, 59, 0.16), 0 -2px 6px rgba(15, 23, 42, 0.08), inset 0 1.5px 0 #ffffff"
            : "0 -10px 28px rgba(0, 0, 0, 0.44), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
          padding: "10px 20px 20px",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ display: "flex", justifyContent: "center", paddingBottom: 12, flexShrink: 0 }}>
          <div style={{ width: 38, height: 4, borderRadius: 9999, backgroundColor: handleColor }} />
        </div>
        <div style={{ flex: 1, minHeight: 0, overflow: "hidden" }}>{children}</div>
      </div>
    </div>
  );
};

export interface RefractiveTabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

/**
 * Refractive liquid-glass tab rail combining `Glass Tabs` (Scrolltide) squash-and-stretch optical lens
 * with `fluid-tab-rail` (Subframe Motion MIT) Gaussian track bulge driven strictly per frame.
 */
export const RefractiveGlassTabs: React.FC<{
  tabs: RefractiveTabItem[];
  switchFrames?: number[];
  transitionFrames?: number;
  curve?: MotionCurveName;
  tabWidth?: number;
  tabHeight?: number;
  trackBg?: string;
  lensBg?: string;
  accentColor?: string;
  activeTextColor?: string;
  mutedTextColor?: string;
  fontFamily?: string;
  style?: React.CSSProperties;
}> = ({
  tabs,
  switchFrames = [24, 58, 92],
  transitionFrames = 16,
  curve = "ease-bicubic",
  tabWidth = 116,
  tabHeight = 48,
  trackBg = "rgba(15, 23, 42, 0.88)",
  lensBg = "rgba(255, 255, 255, 0.16)",
  accentColor = "#38bdf8",
  activeTextColor = "#f8fafc",
  mutedTextColor = "#94a3b8",
  fontFamily = "Inter, system-ui, sans-serif",
  style,
}) => {
  const frame = useCurrentFrame();
  const count = Math.max(1, tabs.length);
  const rawPos = resolveStepPosition(frame, switchFrames, transitionFrames, curve);
  const prevPos = resolveStepPosition(Math.max(0, frame - 1), switchFrames, transitionFrames, curve);
  const pos = Math.min(count - 1, Math.max(0, rawPos));
  const vel = Math.abs(pos - Math.min(count - 1, Math.max(0, prevPos)));

  const scaleX = 1 + Math.min(0.2, vel * 1.4);
  const scaleY = 1 - Math.min(0.1, vel * 0.68);
  const pad = 6;
  const totalW = count * tabWidth + pad * 2;
  const totalH = tabHeight + pad * 2;
  const pillX = pad + pos * tabWidth;
  const glintDeg = (frame * 3.4) % 360;

  return (
    <div
      style={{
        position: "relative",
        width: totalW,
        height: totalH,
        borderRadius: 9999,
        backgroundColor: trackBg,
        border: isLightSurface(trackBg) ? "1.5px solid #cbd5e1" : "1px solid rgba(148, 163, 184, 0.26)",
        boxShadow: isLightSurface(trackBg)
          ? "inset 0 2px 5px rgba(15, 23, 42, 0.11), 0 1px 2px rgba(255, 255, 255, 0.95)"
          : "inset 0 2px 4px rgba(0, 0, 0, 0.65), 0 1px 0 rgba(255, 255, 255, 0.04)",
        display: "flex",
        alignItems: "center",
        padding: pad,
        boxSizing: "border-box",
        fontFamily,
        ...style,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: pillX,
          top: pad,
          width: tabWidth,
          height: tabHeight,
          borderRadius: 9999,
          backgroundColor: lensBg,
          backgroundImage: `conic-gradient(from ${glintDeg.toFixed(1)}deg, rgba(255,255,255,0.22) 0deg, ${accentColor}55 68deg, transparent 140deg, rgba(255,255,255,0.18) 260deg, transparent 360deg)`,
          border: isLightSurface(lensBg) ? `1.5px solid ${accentColor}aa` : `1px solid ${accentColor}88`,
          boxShadow: isLightSurface(lensBg)
            ? "0 3px 10px rgba(30, 41, 59, 0.15), 0 1px 3px rgba(15, 23, 42, 0.09), inset 0 1.5px 0 #ffffff"
            : "0 4px 12px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.16)",
          transform: `scale(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)})`,
          transformOrigin: "center center",
          pointerEvents: "none",
        }}
      />

      {tabs.map((tab, idx) => {
        const dist = Math.abs(idx - pos);
        const isActive = dist < 0.45;
        return (
          <div
            key={tab.id}
            style={{
              position: "relative",
              zIndex: 2,
              width: tabWidth,
              height: tabHeight,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 7,
              fontSize: 13.5,
              fontWeight: isActive ? 800 : 600,
              color: isActive ? activeTextColor : mutedTextColor,
            }}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </div>
        );
      })}
    </div>
  );
};

export interface CrosshairDataPoint {
  label: string;
  value: number;
}

/**
 * Interactive-style scrubbed telemetry chart with dashed hairline crosshair, ringed dot lock,
 * and `tabular-nums` HUD calibrated from Subframe Motion `chart-crosshair` (MIT).
 */
export const ChartCrosshairLens: React.FC<{
  title: string;
  unitLabel?: string;
  data: CrosshairDataPoint[];
  valuePrefix?: string;
  startFrame?: number;
  sweepFrames?: number;
  width?: number;
  height?: number;
  accentColor?: string;
  surfaceBg?: string;
  borderColor?: string;
  textColor?: string;
  mutedColor?: string;
  fontFamily?: string;
  style?: React.CSSProperties;
}> = ({
  title,
  unitLabel = "",
  data,
  valuePrefix = "",
  startFrame = 10,
  sweepFrames = 72,
  width = 480,
  height = 250,
  accentColor = "#10b981",
  surfaceBg = "#0e1726",
  borderColor = "rgba(148, 163, 184, 0.25)",
  textColor = "#f8fafc",
  mutedColor = "#94a3b8",
  fontFamily = "Inter, system-ui, sans-serif",
  style,
}) => {
  const frame = useCurrentFrame();
  const safeData = data.length > 1 ? data : [{ label: "Start", value: 0 }, { label: "Now", value: 1 }];
  const t = evaluateMotionCurve(
    interpolate(frame, [startFrame, startFrame + Math.max(1, sweepFrames)], [0, 1], CLAMP),
    "ease-bicubic"
  );
  const drawT = evaluateMotionCurve(
    interpolate(frame, [Math.max(0, startFrame - 8), startFrame + 20], [0, 1], CLAMP),
    "expo-snap"
  );

  const count = safeData.length;
  const maxVal = Math.max(1, ...safeData.map((d) => d.value));
  const minVal = Math.min(...safeData.map((d) => d.value));
  const span = Math.max(1, maxVal - minVal);

  const svgW = width - 48;
  const svgH = Math.max(100, height - 122);
  const padX = 14;
  const padY = 16;
  const plotW = svgW - padX * 2;
  const plotH = svgH - padY * 2;

  const points = safeData.map((d, i) => {
    const x = padX + (i / (count - 1)) * plotW;
    const y = padY + (1 - (d.value - minVal) / span) * plotH;
    return { x, y, ...d };
  });

  const activeIdx = Math.min(count - 1, Math.max(0, Math.round(t * (count - 1))));
  const activePt = points[activeIdx];
  const pathD = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaD = `${pathD} L${points[count - 1].x.toFixed(1)},${(padY + plotH).toFixed(1)} L${points[0].x.toFixed(1)},${(padY + plotH).toFixed(1)} Z`;

  return (
    <div
      style={{
        width,
        height,
        padding: "20px 24px",
        borderRadius: 18,
        backgroundColor: surfaceBg,
        border: `1px solid ${borderColor}`,
        boxShadow: defaultCardShadow(surfaceBg, false),
        boxSizing: "border-box",
        fontFamily,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        ...style,
      }}
    >
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: mutedColor }}>{title}</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: accentColor }}>{activePt.label}</span>
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 6 }}>
          <strong
            style={{
              fontSize: 30,
              fontWeight: 900,
              letterSpacing: "-0.025em",
              color: textColor,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {valuePrefix}
            {activePt.value.toLocaleString("en-US")}
          </strong>
          {unitLabel ? <span style={{ fontSize: 12, fontWeight: 600, color: mutedColor }}>{unitLabel}</span> : null}
        </div>
      </div>

      <svg width={svgW} height={svgH} viewBox={`0 0 ${svgW} ${svgH}`} style={{ overflow: "visible" }}>
        <defs>
          <linearGradient id={`cross-fill-${title.replace(/[^a-zA-Z0-9]/g, "")}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.28" />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0.02" />
          </linearGradient>
          <clipPath id={`cross-clip-${title.replace(/[^a-zA-Z0-9]/g, "")}`}>
            <rect x={0} y={0} width={svgW * drawT} height={svgH} />
          </clipPath>
        </defs>

        <g clipPath={`url(#cross-clip-${title.replace(/[^a-zA-Z0-9]/g, "")})`}>
          <path d={areaD} fill={`url(#cross-fill-${title.replace(/[^a-zA-Z0-9]/g, "")})`} />
          <path d={pathD} fill="none" stroke={accentColor} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        <line
          x1={activePt.x}
          y1={padY - 4}
          x2={activePt.x}
          y2={padY + plotH + 4}
          stroke={mutedColor}
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <circle cx={activePt.x} cy={activePt.y} r="11" fill={accentColor} fillOpacity="0.22" />
        <circle cx={activePt.x} cy={activePt.y} r="5.5" fill={surfaceBg} stroke={accentColor} strokeWidth="2.8" />
      </svg>

      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10.5, fontWeight: 600, color: mutedColor }}>
        <span>{safeData[0].label}</span>
        <span>{safeData[Math.floor(count / 2)].label}</span>
        <span>{safeData[count - 1].label}</span>
      </div>
    </div>
  );
};

export interface GravityDockItem {
  id: string;
  label: string;
  accentColor?: string;
  icon: React.ReactNode;
}

/**
 * Tactile horizontal gravity dock calibrated from Subframe Motion `magnifying-dock`
 * (MIT, adapted from Motion Primitives). Proximity magnification packs cleanly inside an expanding glass pill.
 */
export const TactileGravityDock: React.FC<{
  items: GravityDockItem[];
  sweepStartFrame?: number;
  sweepDurationFrames?: number;
  itemSize?: number;
  maxBoostPx?: number;
  gap?: number;
  influencePx?: number;
  shellBg?: string;
  shellBorderColor?: string;
  style?: React.CSSProperties;
}> = ({
  items,
  sweepStartFrame = 10,
  sweepDurationFrames = 90,
  itemSize = 48,
  maxBoostPx = 22,
  gap = 12,
  influencePx = 120,
  shellBg = "rgba(15, 23, 42, 0.84)",
  shellBorderColor = "rgba(255, 255, 255, 0.16)",
  style,
}) => {
  const frame = useCurrentFrame();
  const count = Math.max(1, items.length);
  const dockW = count * itemSize + (count - 1) * gap;

  const sweepT = evaluateMotionCurve(
    interpolate(frame, [sweepStartFrame, sweepStartFrame + Math.max(1, sweepDurationFrames)], [0, 1], CLAMP),
    "ease-bicubic"
  );
  const pointerPx = sweepT * dockW;
  const isActive = frame >= sweepStartFrame && frame <= sweepStartFrame + sweepDurationFrames;
  const strength = isActive
    ? interpolate(
        frame,
        [sweepStartFrame, sweepStartFrame + 10, sweepStartFrame + sweepDurationFrames - 10, sweepStartFrame + sweepDurationFrames],
        [0, 1, 1, 0],
        CLAMP
      )
    : 0;

  const sizes = items.map((_, i) => {
    const center = i * (itemSize + gap) + itemSize / 2;
    const prox = Math.max(0, 1 - Math.abs(pointerPx - center) / influencePx);
    return itemSize + maxBoostPx * strength * prox;
  });

  const totalExpansion = sizes.reduce((sum, s) => sum + (s - itemSize), 0);
  const shellScaleX = (dockW + 28 + totalExpansion) / (dockW + 28);

  return (
    <div
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "flex-end",
        gap,
        padding: "12px 14px",
        isolation: "isolate",
        ...style,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 22,
          backgroundColor: shellBg,
          border: `${isLightSurface(shellBg) ? "1.5px" : "1px"} solid ${shellBorderColor}`,
          boxShadow: isLightSurface(shellBg)
            ? "0 4px 8px rgba(15, 23, 42, 0.08), 0 14px 32px -4px rgba(30, 41, 59, 0.16), inset 0 1.5px 0 #ffffff"
            : "0 10px 28px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
          transform: `scaleX(${shellScaleX.toFixed(4)})`,
          transformOrigin: "center bottom",
          zIndex: -1,
          pointerEvents: "none",
        }}
      />

      {items.map((item, i) => {
        const size = sizes[i];
        const preceding = sizes.slice(0, i).reduce((sum, s) => sum + (s - itemSize), 0);
        const shiftX = preceding + (size - itemSize) / 2 - totalExpansion / 2;
        const liftY = -((size - itemSize) / 2);
        const scale = size / itemSize;
        const accent = item.accentColor ?? "#38bdf8";
        const lightShell = isLightSurface(shellBg);

        return (
          <div
            key={item.id}
            style={{
              width: itemSize,
              height: itemSize,
              borderRadius: 14,
              backgroundColor: lightShell ? `${accent}1f` : `${accent}24`,
              border: `${lightShell ? "1.5px" : "1px"} solid ${accent}66`,
              color: lightShell ? "#0f172a" : "#f8fafc",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `translate(${shiftX.toFixed(2)}px, ${liftY.toFixed(2)}px) scale(${scale.toFixed(4)})`,
              transformOrigin: "center bottom",
              boxShadow: lightShell
                ? "0 3px 8px rgba(30, 41, 59, 0.13), inset 0 1px 0 #ffffff"
                : "0 4px 10px rgba(0, 0, 0, 0.30)",
            }}
          >
            {item.icon}
          </div>
        );
      })}
    </div>
  );
};

/**
 * Optical Gaussian blur privacy shield for sensitive business identifiers, product photos,
 * SKUs, personal names, NIK, GPS decimal coordinates, and bank accounts.
 */
export const PrivacyBlurMask: React.FC<{
  children: React.ReactNode;
  blurPx?: number;
  variant?: "inline" | "photo" | "field";
  showBadge?: boolean;
  badgeText?: string;
  style?: React.CSSProperties;
}> = ({
  children,
  blurPx = 6.5,
  variant = "inline",
  showBadge = false,
  badgeText = "PRIVACY SHIELD",
  style,
}) => {
  const radius = variant === "photo" ? 10 : variant === "field" ? 8 : 6;
  const pad = variant === "inline" ? "0 4px" : variant === "field" ? "2px 6px" : "0";

  return (
    <span
      style={{
        position: variant === "inline" ? "relative" : "relative",
        display: variant === "inline" ? "inline-flex" : "inline-flex",
        alignItems: "center",
        justifyContent: variant === "photo" ? "center" : "flex-start",
        borderRadius: radius,
        padding: pad,
        backgroundColor: variant === "photo" ? "rgba(15, 23, 42, 0.55)" : "rgba(148, 163, 184, 0.08)",
        overflow: "hidden",
        verticalAlign: "middle",
        ...style,
      }}
    >
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          filter: `blur(${blurPx}px)`,
          opacity: 0.72,
          userSelect: "none",
        }}
      >
        {children}
      </span>
      {showBadge ? (
        <span
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 8.5,
            fontWeight: 800,
            letterSpacing: "0.08em",
            color: "rgba(226, 232, 240, 0.85)",
            backgroundColor: "rgba(9, 13, 22, 0.28)",
            backdropFilter: "blur(2px)",
          }}
        >
          {badgeText}
        </span>
      ) : null}
    </span>
  );
};

export type MotionShowcaseModeFlag =
  | "--tilt_shift_macro"
  | "--macro_popup"
  | "--smooth_camera"
  | "--carousel_3d"
  | "--arc_fan"
  | "--kinetic_text_fx"
  | "--morph_button"
  | "--border_beam"
  | "--liquid_card"
  | "--stacked_notifications"
  | "--bottom_sheet"
  | "--glass_tabs"
  | "--chart_crosshair"
  | "--dock_magnify"
  | "--particle_globe"
  | "--edge_blur"
  | "--kinetic_scrim"
  | "--outline_beam"
  | "--data"
  | "--hardware_gpu"
  | "--reuse_remotion"
  | "--auto_cleanup"
  | "--session_brain"
  | "--preflight_ui_audit"
  | "--reuse_skills";

export interface MotionShowcaseModeSpec {
  flag: MotionShowcaseModeFlag;
  aliases: string[];
  group: "camera" | "showcase" | "typography" | "runtime";
  component: string;
  defaultEnabled: boolean;
  values?: string[];
  summary: string;
}

/**
 * Selectable `--mode_name` registry mapping every camera, 6-site showcase, typography,
 * privacy, and runtime hygiene revision to its concrete Remotion component or script.
 */
export const MOTION_SHOWCASE_MODES: readonly MotionShowcaseModeSpec[] = [
  {
    flag: "--tilt_shift_macro",
    aliases: ["--tilt_zoom", "--tilt_shift", "--macro_tilt", "--flat_focus"],
    group: "camera",
    component: "UnifiedPageCamera",
    defaultEnabled: true,
    summary: "50mm edge-to-edge macro framing with oblique drift and 2-layer diagonal tilt-shift DoF.",
  },
  {
    flag: "--macro_popup",
    aliases: ["--popup_macro"],
    group: "camera",
    component: "MacroZoomPopupStage",
    defaultEnabled: false,
    values: ["center-card", "bottom-sheet"],
    summary: "Two-beat macro dive -> shallow-DoF background blur -> elevated 3D center card or bottom sheet.",
  },
  {
    flag: "--smooth_camera",
    aliases: ["--smooth_cinematic"],
    group: "camera",
    component: "UnifiedPageCamera",
    defaultEnabled: true,
    summary: "Continuous C1 log-space Hermite curves with logarithmic perceptualZoom.",
  },
  {
    flag: "--carousel_3d",
    aliases: ["--3d_carousel", "--orbit_ring"],
    group: "showcase",
    component: "Carousel3DRing",
    defaultEnabled: false,
    summary: "3D cylindrical orbital carousel with front spotlight scaling and rear aperture bokeh.",
  },
  {
    flag: "--arc_fan",
    aliases: ["--fan_deck", "--arc_carousel"],
    group: "showcase",
    component: "ArcFanShowcase",
    defaultEnabled: false,
    values: ["fan", "arc"],
    summary: "Radial semicircular arc carousel or fanned 3D deck with dot indicators.",
  },
  {
    flag: "--kinetic_text_fx",
    aliases: ["--kinetic_fx", "--text_scramble", "--text_roll", "--text_diff"],
    group: "showcase",
    component: "KineticTextFX",
    defaultEnabled: false,
    values: ["scramble", "roll3d", "diff"],
    summary: "Deterministic text scramble, 3D char roll, or strikethrough diff revision.",
  },
  {
    flag: "--morph_button",
    aliases: ["--glow_button", "--state_button"],
    group: "showcase",
    component: "MorphStateButton",
    defaultEnabled: false,
    summary: "Idle -> press -> spinner -> verified CTA pill with outline-only SVG comet beam.",
  },
  {
    flag: "--border_beam",
    aliases: ["--beam_card"],
    group: "showcase",
    component: "BorderBeamCard",
    defaultEnabled: false,
    summary: "Dark hairline card framed by an outline-only orbiting conic border beam.",
  },
  {
    flag: "--liquid_card",
    aliases: ["--slosh_card", "--liquid_metric"],
    group: "showcase",
    component: "LiquidMetricCard",
    defaultEnabled: false,
    summary: "KPI metric card animated with dual-frequency SVG wave liquid fill.",
  },
  {
    flag: "--stacked_notifications",
    aliases: ["--notification_deck", "--stacked_toasts"],
    group: "showcase",
    component: "StackedPopupDeck",
    defaultEnabled: false,
    summary: "Stacked notification/audit deck expanding smoothly from pill pile to rows.",
  },
  {
    flag: "--bottom_sheet",
    aliases: ["--snap_sheet", "--detent_sheet"],
    group: "showcase",
    component: "DetentBottomSheet",
    defaultEnabled: false,
    values: ["peek", "half", "full"],
    summary: "Multi-detent spring bottom sheet with blurred backdrop and drag handle.",
  },
  {
    flag: "--glass_tabs",
    aliases: ["--fluid_tabs", "--refractive_tabs"],
    group: "showcase",
    component: "RefractiveGlassTabs",
    defaultEnabled: false,
    summary: "Velocity-squashing liquid-glass active tab lens with rotating rim glint.",
  },
  {
    flag: "--chart_crosshair",
    aliases: ["--scrub_chart"],
    group: "showcase",
    component: "ChartCrosshairLens",
    defaultEnabled: false,
    summary: "Scrubbed telemetry line chart with dashed crosshair guide and tabular HUD.",
  },
  {
    flag: "--dock_magnify",
    aliases: ["--magnifying_dock", "--gravity_dock"],
    group: "showcase",
    component: "TactileGravityDock",
    defaultEnabled: false,
    summary: "Proximity-magnifying horizontal dock with dynamic sibling packing.",
  },
  {
    flag: "--particle_globe",
    aliases: ["--point_globe"],
    group: "showcase",
    component: "ParticleGlobeStage",
    defaultEnabled: false,
    summary: "Deterministic Fibonacci point-cloud 3D SVG globe ambient backdrop.",
  },
  {
    flag: "--edge_blur",
    aliases: ["--soft_edge_blur"],
    group: "showcase",
    component: "ProgressiveEdgeBlur",
    defaultEnabled: false,
    summary: "Multi-layer gradient edge blur for scrolling lists (avoid over 3D phones/popups).",
  },
  {
    flag: "--kinetic_scrim",
    aliases: ["--visibility_scrim", "--clipped_kinetic"],
    group: "typography",
    component: "CinematicKineticText",
    defaultEnabled: true,
    summary: "Aspect-proportional typography, 3-layer visibility scrim, baseline-only clipPath reveal.",
  },
  {
    flag: "--outline_beam",
    aliases: ["--outline_only_beam"],
    group: "typography",
    component: "MorphStateButton + BorderBeamCard + TouchEffectSurface",
    defaultEnabled: true,
    summary: "Isolates conic/SVG beams strictly to outlines with C1 spring click physics.",
  },
  {
    flag: "--data",
    aliases: ["--real_data", "--mock_data", "--privacy_blur", "--censored"],
    group: "runtime",
    component: "PrivacyBlurMask",
    defaultEnabled: true,
    values: ["real", "mock", "censored", "mock+censored"],
    summary: "Pre-flight Gate 3 control for real, synthetic mock, or optical-blur data masking.",
  },
  {
    flag: "--hardware_gpu",
    aliases: ["--nvidia_gpu", "--force_nvidia"],
    group: "runtime",
    component: "render_director.py",
    defaultEnabled: true,
    summary: "Forces Windows hybrid laptops onto dedicated dGPU via force_high_performance_gpu and UserGpuPreferences.",
  },
  {
    flag: "--reuse_remotion",
    aliases: ["--no_reinstall"],
    group: "runtime",
    component: "render_director.py",
    defaultEnabled: true,
    summary: "Reuses existing workspace Remotion installs and cached Chromium without reinstalling.",
  },
  {
    flag: "--auto_cleanup",
    aliases: ["--zero_bloat", "--no_auto_cleanup"],
    group: "runtime",
    component: "render_director.py",
    defaultEnabled: true,
    summary: "Auto-purges spawned OS temp Chrome profiles, build caches, and shrinks probe frames to JPG.",
  },
  {
    flag: "--session_brain",
    aliases: ["--reuse_brain", "--low_token"],
    group: "runtime",
    component: "session_brain.py",
    defaultEnabled: true,
    summary: "Creates/reuses compact .code-to-motion/brain.json to slash repeat-session token usage.",
  },
  {
    flag: "--preflight_ui_audit",
    aliases: ["--ui_bug_audit", "--ui_audit"],
    group: "runtime",
    component: "session_brain.py audit-ui",
    defaultEnabled: true,
    summary: "Scans frontend UI/UX bugs during preflight and writes ui-ux-preflight-audit.md.",
  },
  {
    flag: "--reuse_skills",
    aliases: ["--no_skill_redownload", "--reuse_local_skills"],
    group: "runtime",
    component: "session_brain.py + install.ps1",
    defaultEnabled: true,
    summary: "Detects and reuses existing local/global companion skills without re-downloading.",
  },
] as const;

export function resolveMotionShowcaseMode(rawFlag: string): MotionShowcaseModeSpec | null {
  const base = rawFlag.trim().split("=")[0].toLowerCase().replace(/^--?/, "").replace(/-/g, "_");
  if (!base) return null;
  for (const spec of MOTION_SHOWCASE_MODES) {
    const canon = spec.flag.replace(/^--/, "").replace(/-/g, "_");
    if (canon === base) return spec;
    if (spec.aliases.some((alias) => alias.replace(/^--/, "").replace(/-/g, "_").toLowerCase() === base)) {
      return spec;
    }
  }
  return null;
}



