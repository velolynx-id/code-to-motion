import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import {
  buildCameraMovementPath,
  UnifiedPageCamera,
  type CameraAnglePreset,
  type CameraMovementPreset,
} from "../components/UnifiedPageCamera";
import { type PrivacyMode } from "../ui/VelolynxRealChrome";
import { VelolynxRealDashboard } from "../ui/VelolynxRealDashboard";
import { VelolynxRealInventory, VelolynxRealMapping } from "../ui/VelolynxRealSubpages";
import { clamp, DISPLAY, MONO, SANS, type ShowcaseAspect, T, VELOLYNX_LIGHT } from "./theme";

export type VelolynxScreenKind = "dashboard" | "inventory" | "mapping";

export type StudioStageVariant =
  | "obsidian"
  | "obsidian-grid"
  | "editorial-spotlight"
  | "velolynx-light"
  | "daylight-neu"
  | "deep-space"
  | "antigravity-graphite";

/**
 * Clean, zero-slop stage polarity variants without dot grids or synthetic mesh clutter:
 * dark slate, editorial spotlight, exact Velolynx `:root` light mode, native Antigravity graphite,
 * and deep space stage.
 */
export const StudioStageBackdrop: React.FC<{
  variant: StudioStageVariant;
  accent?: string;
}> = ({ variant, accent = T.cyan }) => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame * 0.012) * 12;

  if (variant === "velolynx-light" || variant === "daylight-neu") {
    return (
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 88% 72% at 50% 22%, #ffffff 0%, ${VELOLYNX_LIGHT.surfaceBase} 56%, ${VELOLYNX_LIGHT.surfaceInset} 100%)`,
        }}
      />
    );
  }

  if (variant === "antigravity-graphite") {
    return (
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 80% 66% at 50% 34%, #1f2128 0%, #15171c 58%, #0e1014 100%)",
        }}
      />
    );
  }

  if (variant === "deep-space") {
    return (
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${(44 + drift * 0.28).toFixed(1)}% 34%, rgba(56, 189, 248, 0.10) 0%, transparent 46%), radial-gradient(circle at ${(62 - drift * 0.24).toFixed(1)}% 64%, rgba(167, 139, 250, 0.08) 0%, transparent 48%), linear-gradient(180deg, #050811 0%, #090d16 100%)`,
        }}
      />
    );
  }

  if (variant === "editorial-spotlight") {
    return (
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 70% 56% at ${(50 + drift * 0.16).toFixed(1)}% 32%, ${accent}1a 0%, #0d1320 50%, #060910 100%)`,
        }}
      />
    );
  }

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 78% 60% at ${(50 + drift * 0.14).toFixed(1)}% 26%, ${accent}14 0%, ${T.surfaceBase} 62%, #05070e 100%)`,
      }}
    />
  );
};

/**
 * Quiet top-left plain monospace technical readout for global scene flags
 * (--promo, --explain, --tutorial, tempo, aspect) with zero pill boxes or chrome.
 */
export const CornerModeSpec: React.FC<{
  flags: string[];
  aspect: ShowcaseAspect;
  lightSurface?: boolean;
  durationFrames: number;
}> = ({ flags, aspect, lightSurface = false, durationFrames }) => {
  const frame = useCurrentFrame();
  const isPortrait = aspect === "portrait";
  const enter = interpolate(frame, [0, 8], [0, 1], clamp);
  const exit = interpolate(frame, [Math.max(8, durationFrames - 7), durationFrames], [1, 0], clamp);
  const opacity = Math.min(enter, exit);

  return (
    <div
      style={{
        position: "absolute",
        top: isPortrait ? 38 : 22,
        left: isPortrait ? 32 : 36,
        fontFamily: MONO,
        fontSize: isPortrait ? 12 : 12.5,
        fontWeight: 500,
        letterSpacing: "0.01em",
        color: lightSurface ? "rgba(15, 23, 42, 0.56)" : "rgba(148, 163, 184, 0.68)",
        opacity,
        zIndex: 88,
        pointerEvents: "none",
        whiteSpace: "nowrap",
      }}
    >
      {flags.join("  ·  ")}
    </div>
  );
};

const EASE_LEADER = Easing.bezier(0.22, 1, 0.36, 1);

/**
 * Non-slop architectural spatial pointer anchored directly to the UI element
 * executing a mode: 4px precision tick + animated 1px hairline leader + matte tag.
 */
export const SpatialModePin: React.FC<{
  x: number;
  y: number;
  dx?: number;
  dy?: number;
  label: string;
  sublabel?: string;
  lightSurface?: boolean;
  accent?: string;
  startFrame?: number;
  durationFrames?: number;
  zIndex?: number;
}> = ({
  x,
  y,
  dx = 46,
  dy = -42,
  label,
  sublabel,
  lightSurface = false,
  accent,
  startFrame = 10,
  durationFrames = 9999,
  zIndex = 84,
}) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [startFrame, startFrame + 14], [0, 1], {
    ...clamp,
    easing: EASE_LEADER,
  });
  const exit = interpolate(
    frame,
    [Math.max(startFrame + 14, durationFrames - 8), durationFrames],
    [1, 0],
    clamp
  );
  const t = Math.min(enter, exit);
  if (t <= 0.01) return null;

  const endX = x + dx;
  const endY = y + dy;
  const elbowX = x + dx * 0.42;
  const elbowY = endY;

  const dotColor = accent ?? (lightSurface ? VELOLYNX_LIGHT.primary : T.cyan);
  const lineStroke = lightSurface ? "rgba(15, 23, 42, 0.32)" : "rgba(148, 163, 184, 0.46)";
  const tagBg = lightSurface ? "rgba(255, 255, 255, 0.94)" : "rgba(12, 16, 26, 0.92)";
  const tagBorder = lightSurface ? "1px solid rgba(15, 23, 42, 0.14)" : "1px solid rgba(148, 163, 184, 0.24)";
  const tagShadow = lightSurface
    ? "0 2px 10px rgba(15, 23, 42, 0.06)"
    : "0 4px 14px rgba(0, 0, 0, 0.36)";
  const textColor = lightSurface ? VELOLYNX_LIGHT.text : T.text;
  const subColor = lightSurface ? VELOLYNX_LIGHT.textMuted : T.textMuted;

  const seg1 = Math.hypot(elbowX - x, elbowY - y);
  const seg2 = Math.abs(endX - elbowX);
  const totalLen = Math.max(1, seg1 + seg2);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex,
        opacity: t,
      }}
    >
      <svg
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0, overflow: "visible" }}
      >
        <polyline
          points={`${x},${y} ${elbowX.toFixed(1)},${elbowY.toFixed(1)} ${endX},${endY}`}
          fill="none"
          stroke={lineStroke}
          strokeWidth={1.1}
          strokeDasharray={totalLen}
          strokeDashoffset={(1 - t) * totalLen}
        />
        <circle cx={x} cy={y} r={3.5} fill={dotColor} />
      </svg>

      <div
        style={{
          position: "absolute",
          left: dx >= 0 ? endX : undefined,
          right: dx < 0 ? undefined : undefined,
          top: endY,
          transform: `translate(${dx < 0 ? "-100%" : "0%"}, -50%) translateY(${((1 - t) * 5).toFixed(2)}px)`,
          ...(dx < 0 ? { left: endX } : {}),
          padding: "5px 10px",
          borderRadius: 6,
          backgroundColor: tagBg,
          border: tagBorder,
          boxShadow: tagShadow,
          whiteSpace: "nowrap",
        }}
      >
        <div
          style={{
            fontFamily: MONO,
            fontSize: 11.5,
            fontWeight: 700,
            color: textColor,
            letterSpacing: "0.01em",
          }}
        >
          {label}
        </div>
        {sublabel ? (
          <div
            style={{
              fontFamily: SANS,
              fontSize: 10.5,
              fontWeight: 500,
              color: subColor,
              marginTop: 1,
            }}
          >
            {sublabel}
          </div>
        ) : null}
      </div>
    </div>
  );
};

/**
 * Renders an authentic full-bleed Velolynx route inside `UnifiedPageCamera` with 50mm
 * tilt-shift optics, log-space perceptual zoom, and 1:1 component interactivity.
 */
export const LiveAppViewport: React.FC<{
  aspect: ShowcaseAspect;
  durationFrames: number;
  screen?: VelolynxScreenKind;
  movement?: CameraMovementPreset;
  anglePreset?: CameraAnglePreset;
  fStop?: number;
  focalBandPct?: number;
  baseScaleOverride?: number;
  peakScaleOverride?: number;
  focusX?: number;
  focusY?: number;
  dimAndBlur?: number;
  privacyMode?: PrivacyMode;
  animateNumbersFrom?: number;
  chartProgress?: number;
  crosshairProgress?: number;
  focusKpiIndex?: number;
  borderBeamKpiIndex?: number;
  scrollOffsetY?: number;
  showRightStoreDropdown?: boolean;
  activeSubNavHref?: string;
  highlightSkuCode?: string;
  beamAddButton?: boolean;
  beamManifestRow?: boolean;
  warehouseFilterSlot?: React.ReactNode;
  addButtonSlot?: React.ReactNode;
}> = ({
  aspect,
  durationFrames,
  screen = "dashboard",
  movement = "macro-oblique-drift",
  anglePreset,
  fStop = 1.8,
  focalBandPct = 34,
  baseScaleOverride,
  peakScaleOverride,
  focusX = 0,
  focusY = -10,
  dimAndBlur = 0,
  privacyMode = "censored",
  animateNumbersFrom,
  chartProgress = 1,
  crosshairProgress,
  focusKpiIndex,
  borderBeamKpiIndex,
  scrollOffsetY = 0,
  showRightStoreDropdown = false,
  activeSubNavHref = "/inventory",
  highlightSkuCode,
  beamAddButton = false,
  beamManifestRow = false,
  warehouseFilterSlot,
  addButtonSlot,
}) => {
  const isPortrait = aspect === "portrait";
  const keyframes = buildCameraMovementPath({
    movement,
    anglePreset,
    durationFrames,
    baseScale: baseScaleOverride ?? (isPortrait ? 1.78 : 1.38),
    peakScale: peakScaleOverride ?? (isPortrait ? 2.15 : 1.72),
    panDistanceX: isPortrait ? 45 : 32,
    focusX,
    focusY,
  });

  const blurPx = (dimAndBlur * 5.0).toFixed(2);
  const bright = (1 - dimAndBlur * 0.45).toFixed(3);

  const screenNode =
    screen === "inventory" ? (
      <VelolynxRealInventory
        activeSubNavHref={activeSubNavHref}
        highlightSkuCode={highlightSkuCode}
        beamAddButton={beamAddButton}
        beamManifestRow={beamManifestRow}
        privacyMode={privacyMode}
        warehouseFilterSlot={warehouseFilterSlot}
        addButtonSlot={addButtonSlot}
      />
    ) : screen === "mapping" ? (
      <VelolynxRealMapping privacyMode={privacyMode} />
    ) : (
      <VelolynxRealDashboard
        privacyMode={privacyMode}
        animateNumbersFrom={animateNumbersFrom}
        chartProgress={chartProgress}
        crosshairProgress={crosshairProgress}
        focusKpiIndex={focusKpiIndex}
        borderBeamKpiIndex={borderBeamKpiIndex}
        scrollOffsetY={scrollOffsetY}
        showRightStoreDropdown={showRightStoreDropdown}
      />
    );

  return (
    <AbsoluteFill
      style={{
        filter: dimAndBlur > 0.01 ? `blur(${blurPx}px) brightness(${bright})` : undefined,
      }}
    >
      <UnifiedPageCamera
        keyframes={keyframes}
        canvasWidth={1440}
        canvasHeight={960}
        surfaceBase={T.surfaceBase}
        borderColor={T.border}
        fontFamily={SANS}
        motionCurve="smooth-cinematic"
        perceptualZoom
        fStop={fStop}
        fullBleedMacro
        tiltShiftDof={{ enabled: true, focalCenterY: 50, focalBandPct }}
      >
        {screenNode}
      </UnifiedPageCamera>
    </AbsoluteFill>
  );
};

/** Centered foreground container above scrims (default zIndex 20). */
export const FloatingHeroFrame: React.FC<{
  aspect: ShowcaseAspect;
  topOffsetPortrait?: number;
  topOffsetLandscape?: number;
  maxWidthPortrait?: number;
  maxWidthLandscape?: number;
  zIndex?: number;
  children: React.ReactNode;
}> = ({
  aspect,
  topOffsetPortrait = 300,
  topOffsetLandscape = 190,
  maxWidthPortrait = 900,
  maxWidthLandscape = 1140,
  zIndex = 20,
  children,
}) => {
  const isPortrait = aspect === "portrait";
  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingTop: isPortrait ? topOffsetPortrait : topOffsetLandscape,
        paddingLeft: isPortrait ? 40 : 64,
        paddingRight: isPortrait ? 40 : 64,
        color: T.text,
        pointerEvents: "none",
        zIndex,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: isPortrait ? maxWidthPortrait : maxWidthLandscape,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: DISPLAY,
          color: T.text,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
