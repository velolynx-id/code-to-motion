import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  buildCameraMovementPath,
  UnifiedPageCamera,
  type CameraAnglePreset,
  type CameraMovementPreset,
} from "../components/UnifiedPageCamera";
import { type PrivacyMode } from "../ui/VelolynxRealChrome";
import { VelolynxRealDashboard } from "../ui/VelolynxRealDashboard";
import { VelolynxRealInventory, VelolynxRealMapping } from "../ui/VelolynxRealSubpages";
import { clamp, DISPLAY, MONO, SANS, type ShowcaseAspect, T } from "./theme";

export type VelolynxScreenKind = "dashboard" | "inventory" | "mapping";

/**
 * Crisp single-mode floating HUD docked at the bottom edge so upper/center real-case UI
 * stays 100% unobstructed and top kinetic chapter headers never collide.
 */
export const RealCaseModeHud: React.FC<{
  index: number;
  total?: number;
  flag: string;
  subtitle: string;
  accent?: string;
  durationFrames: number;
  aspect: ShowcaseAspect;
}> = ({ index, total = 55, flag, subtitle, accent = T.cyan, durationFrames, aspect }) => {
  const frame = useCurrentFrame();
  const isPortrait = aspect === "portrait";
  const enter = interpolate(frame, [0, 6], [0, 1], clamp);
  const exit = interpolate(frame, [durationFrames - 5, durationFrames], [1, 0], clamp);
  const opacity = Math.min(enter, exit);
  const progressPct = Math.min(100, Math.max(0, (frame / Math.max(1, durationFrames)) * 100));

  return (
    <div
      style={{
        position: "absolute",
        bottom: isPortrait ? 44 : 26,
        left: isPortrait ? "50%" : undefined,
        right: isPortrait ? undefined : 36,
        transform: isPortrait
          ? `translate3d(-50%, ${((1 - opacity) * 14).toFixed(2)}px, 0)`
          : `translate3d(0, ${((1 - opacity) * 14).toFixed(2)}px, 0)`,
        opacity,
        width: isPortrait ? "min(860px, 90%)" : 540,
        padding: isPortrait ? "13px 18px" : "11px 16px",
        borderRadius: 16,
        backgroundColor: "rgba(17, 22, 34, 0.94)",
        border: `1.5px solid ${accent}66`,
        boxShadow: T.shadowFloating,
        backdropFilter: "blur(10px)",
        display: "flex",
        flexDirection: "column",
        gap: 8,
        zIndex: 90,
        pointerEvents: "none",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
          <span
            style={{
              fontFamily: MONO,
              fontSize: 11.5,
              fontWeight: 700,
              color: T.textMuted,
              backgroundColor: T.surfaceInset,
              padding: "3px 8px",
              borderRadius: 8,
              border: `1px solid ${T.borderSoft}`,
              flexShrink: 0,
            }}
          >
            {String(index).padStart(2, "0")}/{total}
          </span>
          <span
            style={{
              fontFamily: MONO,
              fontSize: isPortrait ? 16 : 15,
              fontWeight: 700,
              color: accent,
              whiteSpace: "nowrap",
            }}
          >
            {flag}
          </span>
        </div>
        <span
          style={{
            fontFamily: SANS,
            fontSize: isPortrait ? 14 : 13,
            fontWeight: 600,
            color: T.text,
            textAlign: "right",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {subtitle}
        </span>
      </div>

      <div style={{ height: 3.5, borderRadius: 9999, backgroundColor: T.surfaceInset, overflow: "hidden" }}>
        <div
          style={{
            width: `${progressPct.toFixed(1)}%`,
            height: "100%",
            borderRadius: 9999,
            background: `linear-gradient(90deg, ${T.primary}, ${accent})`,
          }}
        />
      </div>
    </div>
  );
};

/**
 * Full-bleed studio-grade 1:1 Velolynx App canvas inside UnifiedPageCamera (50mm oblique + tilt-shift DoF).
 * Supports real /dashboard, /inventory, and /marketplace/mapping views with live in-DOM mode triggers.
 */
export const FullBleedAppBackdrop: React.FC<{
  aspect: ShowcaseAspect;
  durationFrames: number;
  screen?: VelolynxScreenKind;
  movement?: CameraMovementPreset;
  anglePreset?: CameraAnglePreset;
  fStop?: number;
  baseScaleOverride?: number;
  peakScaleOverride?: number;
  focusX?: number;
  focusY?: number;
  dimAndBlur?: number; // 0..1 when a foreground subject sits above it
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
}> = ({
  aspect,
  durationFrames,
  screen = "dashboard",
  movement = "macro-oblique-drift",
  anglePreset,
  fStop = 2.0,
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
}) => {
  const isPortrait = aspect === "portrait";
  const keyframes = buildCameraMovementPath({
    movement,
    anglePreset,
    durationFrames,
    baseScale: baseScaleOverride ?? (isPortrait ? 1.56 : 1.14),
    peakScale: peakScaleOverride ?? (isPortrait ? 1.72 : 1.25),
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
        tiltShiftDof={{ enabled: true, focalCenterY: 50, focalBandPct: 40 }}
      >
        {screenNode}
      </UnifiedPageCamera>
    </AbsoluteFill>
  );
};

/** Centered frame for authentic foreground overlays when a 3D focus card lifts above the app. */
export const FloatingHeroFrame: React.FC<{
  aspect: ShowcaseAspect;
  topOffsetPortrait?: number;
  topOffsetLandscape?: number;
  maxWidthPortrait?: number;
  maxWidthLandscape?: number;
  children: React.ReactNode;
}> = ({
  aspect,
  topOffsetPortrait = 300,
  topOffsetLandscape = 190,
  maxWidthPortrait = 900,
  maxWidthLandscape = 1140,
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
