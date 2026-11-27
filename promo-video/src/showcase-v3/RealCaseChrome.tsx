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

export type StudioStageVariant =
  | "obsidian-grid"
  | "editorial-spotlight"
  | "daylight-neu"
  | "deep-space"
  | "antigravity-graphite";

/**
 * High-contrast, non-repetitive studio backdrops breaking dashboard wallpaper fatigue
 * across dark architectural grids, editorial spotlights, Antigravity graphite, and
 * authentic Velolynx Light Mode Neumorphic (#e9eef5) stages.
 */
export const StudioStageBackdrop: React.FC<{
  variant: StudioStageVariant;
  accent?: string;
}> = ({ variant, accent = T.cyan }) => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame * 0.012) * 14;

  if (variant === "daylight-neu") {
    return (
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 85% 70% at 50% 24%, #f5f8fc 0%, #e9eef5 54%, #d6e0ee 100%)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "radial-gradient(rgba(15, 23, 42, 0.075) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            opacity: 0.72,
          }}
        />
      </AbsoluteFill>
    );
  }

  if (variant === "antigravity-graphite") {
    return (
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 78% 64% at 50% 34%, #202228 0%, #151619 58%, #0f1013 100%)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </AbsoluteFill>
    );
  }

  if (variant === "deep-space") {
    return (
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${(42 + drift * 0.3).toFixed(1)}% 32%, rgba(167, 139, 250, 0.14) 0%, transparent 48%), radial-gradient(circle at ${(64 - drift * 0.25).toFixed(1)}% 64%, rgba(34, 211, 238, 0.12) 0%, transparent 46%), linear-gradient(180deg, #04060d 0%, #070b16 100%)`,
        }}
      />
    );
  }

  if (variant === "editorial-spotlight") {
    return (
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 68% 54% at ${(50 + drift * 0.18).toFixed(1)}% 36%, ${accent}22 0%, rgba(15, 23, 42, 0.92) 48%, #04070e 100%)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "12%",
            right: "12%",
            bottom: 0,
            height: 220,
            background:
              "linear-gradient(180deg, rgba(148,163,184,0.06) 0%, rgba(15,23,42,0.02) 38%, transparent 100%)",
            borderTop: "1px solid rgba(148, 163, 184, 0.12)",
          }}
        />
      </AbsoluteFill>
    );
  }

  // obsidian-grid
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 75% 58% at ${(50 + drift * 0.16).toFixed(1)}% 26%, ${accent}1a 0%, #070b14 62%, #04060c 100%)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(rgba(148, 163, 184, 0.15) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          opacity: 0.65,
        }}
      />
    </AbsoluteFill>
  );
};

export interface LayeredModeChip {
  flag: string;
  activeFrom?: number;
}

/**
 * Director telemetry bar docked at the bottom viewport edge showing the scene chapter
 * plus actively firing layered `--mode_name` switches without blocking center stage.
 */
export const DirectorModeStrip: React.FC<{
  sceneId: string;
  totalScenes?: number;
  title: string;
  modes: Array<string | LayeredModeChip>;
  accent?: string;
  durationFrames: number;
  aspect: ShowcaseAspect;
  lightSurface?: boolean;
}> = ({
  sceneId,
  totalScenes = 13,
  title,
  modes,
  accent = T.cyan,
  durationFrames,
  aspect,
  lightSurface = false,
}) => {
  const frame = useCurrentFrame();
  const isPortrait = aspect === "portrait";
  const enter = interpolate(frame, [0, 7], [0, 1], clamp);
  const exit = interpolate(frame, [Math.max(8, durationFrames - 6), durationFrames], [1, 0], clamp);
  const opacity = Math.min(enter, exit);
  const progressPct = Math.min(100, Math.max(0, (frame / Math.max(1, durationFrames)) * 100));

  const bg = lightSurface ? "rgba(255, 255, 255, 0.92)" : "rgba(13, 18, 30, 0.92)";
  const border = lightSurface ? "rgba(15, 23, 42, 0.12)" : `${accent}55`;
  const titleColor = lightSurface ? "#0f172a" : T.text;
  const mutedColor = lightSurface ? "#475569" : T.textMuted;
  const chipBg = lightSurface ? "#e2e8f0" : T.surfaceInset;
  const activeFlagColor = lightSurface ? "#1d4ed8" : accent;
  const activeBg = lightSurface ? "rgba(37, 99, 235, 0.14)" : `${accent}22`;

  return (
    <div
      style={{
        position: "absolute",
        bottom: isPortrait ? 38 : 22,
        left: "50%",
        transform: `translate3d(-50%, ${((1 - opacity) * 14).toFixed(2)}px, 0)`,
        opacity,
        width: isPortrait ? "min(920px, 92%)" : "min(1340px, 90%)",
        padding: isPortrait ? "12px 16px" : "10px 18px",
        borderRadius: 16,
        backgroundColor: bg,
        border: `1.5px solid ${border}`,
        boxShadow: lightSurface
          ? "0 12px 32px rgba(15, 23, 42, 0.14)"
          : "0 16px 40px rgba(0, 0, 0, 0.72)",
        backdropFilter: "blur(10px)",
        display: "flex",
        flexDirection: "column",
        gap: 7,
        zIndex: 90,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          flexWrap: isPortrait ? "wrap" : "nowrap",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
          <span
            style={{
              fontFamily: MONO,
              fontSize: 11.5,
              fontWeight: 700,
              color: mutedColor,
              backgroundColor: chipBg,
              padding: "3px 8px",
              borderRadius: 7,
              flexShrink: 0,
            }}
          >
            SCENE {sceneId}/{String(totalScenes).padStart(2, "0")}
          </span>
          <span
            style={{
              fontFamily: SANS,
              fontSize: isPortrait ? 14 : 13.5,
              fontWeight: 700,
              color: titleColor,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {title}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", justifyContent: isPortrait ? "flex-start" : "flex-end" }}>
          {modes.map((m) => {
            const flag = typeof m === "string" ? m : m.flag;
            const activeFrom = typeof m === "string" ? 0 : (m.activeFrom ?? 0);
            const isLit = frame >= activeFrom;
            return (
              <span
                key={flag}
                style={{
                  fontFamily: MONO,
                  fontSize: isPortrait ? 11.5 : 12,
                  fontWeight: 700,
                  padding: "3px 8px",
                  borderRadius: 7,
                  backgroundColor: isLit ? activeBg : chipBg,
                  color: isLit ? activeFlagColor : mutedColor,
                  border: `1px solid ${isLit ? `${activeFlagColor}66` : "transparent"}`,
                  whiteSpace: "nowrap",
                }}
              >
                {flag}
              </span>
            );
          })}
        </div>
      </div>

      <div style={{ height: 3, borderRadius: 9999, backgroundColor: chipBg, overflow: "hidden" }}>
        <div
          style={{
            width: `${progressPct.toFixed(1)}%`,
            height: "100%",
            borderRadius: 9999,
            background: `linear-gradient(90deg, ${T.primary}, ${activeFlagColor})`,
          }}
        />
      </div>
    </div>
  );
};

/**
 * Full-bleed studio-grade 1:1 Velolynx App canvas inside UnifiedPageCamera (50mm oblique + deep macro DoF).
 * Supports real /dashboard, /inventory, and /marketplace/mapping views with live in-DOM mode triggers.
 */
export const FullBleedAppBackdrop: React.FC<{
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

/** Centered foreground container strictly above visibility scrims (default zIndex 20). */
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
