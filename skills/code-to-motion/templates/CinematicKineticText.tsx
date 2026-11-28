import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type KineticAccentTone = "primary" | "success" | "danger" | "cyan";
export type KineticAnchorZone = "top-hook" | "bottom-impact";
export type KineticScrimZone = "top-left" | "top-center" | "bottom-left" | "bottom-center";

export interface KineticBeat {
  id: string;
  startFrame: number;
  endFrame: number;
  /** Short Title-Case topic lead (e.g. "Pusat Kendali Toko"), never uppercase monospace HUD text */
  contextLead?: string;
  line1: string;
  line2Accent: string;
  accent: KineticAccentTone;
  portraitZone: KineticAnchorZone;
  landscapeZone?: "top-left" | "bottom-left" | "top-center";
  landscapeAlign?: "left" | "center";
}

export interface KineticPalette {
  primary: { gradient: string; glow: string };
  success: { gradient: string; glow: string };
  danger: { gradient: string; glow: string };
  cyan: { gradient: string; glow: string };
}

export const DEFAULT_KINETIC_PALETTE: KineticPalette = {
  primary: {
    gradient: "linear-gradient(180deg, #dbeafe 0%, #93c5fd 52%, #60a5fa 100%)",
    glow: "rgba(96, 165, 250, 0.44)",
  },
  success: {
    gradient: "linear-gradient(180deg, #d1fae5 0%, #6ee7b7 52%, #34d399 100%)",
    glow: "rgba(52, 211, 153, 0.44)",
  },
  danger: {
    gradient: "linear-gradient(180deg, #ffe4e6 0%, #fda4af 52%, #fb7185 100%)",
    glow: "rgba(251, 113, 133, 0.46)",
  },
  cyan: {
    gradient: "linear-gradient(180deg, #e0f2fe 0%, #7dd3fc 52%, #38bdf8 100%)",
    glow: "rgba(56, 189, 248, 0.44)",
  },
};

export interface ProportionalKineticMetrics {
  isPortrait: boolean;
  safePaddingX: number;
  headlineSize: number;
  captionSize: number;
  safeTop: number;
  safeBottom: number;
  topScrimHeight: number;
  bottomScrimHeight: number;
}

const EXIT_EASE = Easing.bezier(0.4, 0, 1, 1);

export function computeProportionalKineticScale(
  line1: string,
  line2: string,
  width: number,
  height: number,
  options?: { align?: "center" | "left" }
): ProportionalKineticMetrics {
  const isPortrait = height > width;
  const align = options?.align ?? (isPortrait ? "center" : "left");
  const maxChars = Math.max(10, line1.length, line2.length);

  if (isPortrait) {
    const safePaddingX = Math.round(width * 0.045);
    const maxLinePx = width - safePaddingX * 2;
    const rawFit = Math.floor(maxLinePx / Math.max(11, maxChars * 0.56));
    const headlineSize = Math.max(
      Math.round(width * 0.072),
      Math.min(Math.round(width * 0.089), rawFit)
    );
    return {
      isPortrait: true,
      safePaddingX,
      headlineSize,
      captionSize: Math.round(width * 0.041),
      safeTop: Math.round(height * 0.044),
      safeBottom: Math.round(height * 0.048),
      topScrimHeight: Math.round(height * 0.25),
      bottomScrimHeight: Math.round(height * 0.17),
    };
  }

  const safePaddingX = Math.round(width * 0.034);
  const maxLinePx = Math.round(width * (align === "center" ? 0.82 : 0.62));
  const rawFit = Math.floor(maxLinePx / Math.max(11, maxChars * 0.56));
  const headlineSize = Math.max(
    Math.round(height * 0.068),
    Math.min(Math.round(height * 0.080), rawFit)
  );
  return {
    isPortrait: false,
    safePaddingX,
    headlineSize,
    captionSize: Math.round(height * 0.033),
    safeTop: Math.round(height * 0.032),
    safeBottom: Math.round(height * 0.032),
    topScrimHeight: Math.round(height * 0.30),
    bottomScrimHeight: Math.round(height * 0.18),
  };
}

/**
 * 3-layer high-contrast exponential visibility scrim that guarantees foreground kinetic
 * display headlines and synced bottom captions stay AAA-readable over busy/bright app chrome.
 */
export const KineticVisibilityScrim: React.FC<{
  isPortrait: boolean;
  zone: KineticScrimZone;
  topScrimHeight?: number;
  bottomScrimHeight?: number;
  showBottomCaptionScrim?: boolean;
  lightSurface?: boolean;
  opacity?: number;
  zIndex?: number;
}> = ({
  isPortrait,
  zone,
  topScrimHeight,
  bottomScrimHeight,
  showBottomCaptionScrim = false,
  lightSurface = false,
  opacity = 1,
  zIndex = 1,
}) => {
  const resolvedTopHeight = topScrimHeight ?? (isPortrait ? 480 : 324);
  const resolvedBottomHeight = bottomScrimHeight ?? (isPortrait ? 326 : 194);
  const isTop = zone === "top-left" || zone === "top-center";
  const scrimRgb = lightSurface ? "237,242,248" : "2,4,10";

  const radialStyle: React.CSSProperties =
    zone === "top-left"
      ? {
          position: "absolute",
          top: 0,
          left: 0,
          width: "78%",
          height: "44%",
          background:
            `radial-gradient(ellipse 92% 96% at 14% 12%, rgba(${scrimRgb},0.96) 0%, rgba(${scrimRgb},0.84) 42%, rgba(${scrimRgb},0.42) 70%, rgba(${scrimRgb},0) 100%)`,
        }
      : zone === "top-center"
        ? {
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: isPortrait ? "30%" : "36%",
            background:
              `radial-gradient(ellipse 95% 92% at 50% 0%, rgba(${scrimRgb},0.96) 0%, rgba(${scrimRgb},0.82) 52%, rgba(${scrimRgb},0.32) 78%, rgba(${scrimRgb},0) 100%)`,
          }
        : zone === "bottom-left"
          ? {
              position: "absolute",
              bottom: 0,
              left: 0,
              width: "78%",
              height: "44%",
              background:
                `radial-gradient(ellipse 92% 96% at 14% 88%, rgba(${scrimRgb},0.96) 0%, rgba(${scrimRgb},0.84) 42%, rgba(${scrimRgb},0.42) 70%, rgba(${scrimRgb},0) 100%)`,
            }
          : {
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: isPortrait ? "34%" : "36%",
              background:
                `radial-gradient(ellipse 95% 92% at 50% 100%, rgba(${scrimRgb},0.96) 0%, rgba(${scrimRgb},0.82) 52%, rgba(${scrimRgb},0.32) 78%, rgba(${scrimRgb},0) 100%)`,
            };

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex, opacity }}>
      {/* Layer 1: Multi-stop smooth exponential vertical edge scrim */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          ...(isTop
            ? {
                top: 0,
                height: resolvedTopHeight,
                background:
                  `linear-gradient(180deg, rgba(${scrimRgb},0.96) 0%, rgba(${scrimRgb},0.82) 38%, rgba(${scrimRgb},0.44) 68%, rgba(${scrimRgb},0.14) 86%, transparent 100%)`,
              }
            : {
                bottom: 0,
                height: resolvedBottomHeight,
                background:
                  `linear-gradient(0deg, rgba(${scrimRgb},0.96) 0%, rgba(${scrimRgb},0.82) 38%, rgba(${scrimRgb},0.44) 68%, rgba(${scrimRgb},0.14) 86%, transparent 100%)`,
              }),
        }}
      />

      {/* Layer 2: Localized elliptical corner/dome vignette directly behind headline zone */}
      <div style={radialStyle} />

      {/* Layer 3: Bottom contrast scrim */}
      {showBottomCaptionScrim && isTop ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: resolvedBottomHeight,
            background:
              `linear-gradient(0deg, rgba(${scrimRgb},0.95) 0%, rgba(${scrimRgb},0.72) 44%, rgba(${scrimRgb},0.20) 76%, transparent 100%)`,
          }}
        />
      ) : null}
    </div>
  );
};

export const MaskedCinemaLine: React.FC<{
  text: string;
  localFrame: number;
  baseDelay: number;
  fps: number;
  fontSans: string;
  textColor: string;
  fontSize: number;
  letterSpacingEm: number;
  accentShadow?: string;
  lightSurface?: boolean;
  justify: "center" | "flex-start";
}> = ({
  text,
  localFrame,
  baseDelay,
  fps,
  fontSans,
  textColor,
  fontSize,
  letterSpacingEm,
  accentShadow,
  lightSurface = false,
  justify,
}) => {
  const words = text.split(" ");
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "nowrap",
        whiteSpace: "nowrap",
        justifyContent: justify,
        gap: `0 ${Math.round(fontSize * 0.23)}px`,
        lineHeight: 1.03,
      }}
    >
      {words.map((word, idx) => {
        const sp = spring({
          frame: Math.max(0, localFrame - (baseDelay + idx * 2.5)),
          fps,
          config: { damping: 17, stiffness: 195, mass: 0.78 },
        });
        const yPct = (1 - sp) * 112;
        const wordBlur = Math.max(0, (1 - sp) * 10);
        const wordScale = 1 + (1 - sp) * 0.08;
        const wordOpacity = interpolate(sp, [0, 0.35, 1], [0, 0.92, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <span
            key={`${word}-${idx}`}
            style={{
              display: "inline-block",
              padding: "4px 2px 8px 2px",
              margin: "-4px -2px -8px -2px",
              verticalAlign: "bottom",
              clipPath: sp < 0.985 ? "inset(-60% -60% 2% -60%)" : undefined,
            }}
          >
            <span
              style={{
                display: "inline-block",
                fontFamily: fontSans,
                fontSize,
                fontWeight: 900,
                letterSpacing: `${letterSpacingEm.toFixed(4)}em`,
                color: textColor,
                textShadow: lightSurface
                  ? "0 1px 0 rgba(255, 255, 255, 0.95), 0 4px 14px rgba(15, 23, 42, 0.08)"
                  : accentShadow
                    ? `0 2px 6px rgba(2, 4, 10, 0.98), 0 8px 24px rgba(2, 4, 10, 0.94), 0 0 32px ${accentShadow}`
                    : "0 2px 6px rgba(2, 4, 10, 0.98), 0 8px 24px rgba(2, 4, 10, 0.94), 0 18px 46px rgba(2, 4, 10, 0.76)",
                opacity: wordOpacity,
                transform: `translate3d(0, ${yPct.toFixed(2)}%, 0) scale(${wordScale.toFixed(4)})`,
                filter: wordBlur > 0.15 ? `blur(${wordBlur.toFixed(2)}px)` : undefined,
              }}
            >
              {word}
            </span>
          </span>
        );
      })}
    </div>
  );
};

/**
 * For /context mode ONLY: expresses the strategic topic or value payoff in bold proportional kinetic headlines.
 * showContextLead defaults to false so zero small eyebrow clutter appears above the kinetic headline.
 */
export const CinematicKineticText: React.FC<{
  beats: KineticBeat[];
  show?: boolean;
  showContextLead?: boolean;
  lightSurface?: boolean;
  scaleFactor?: number;
  fontSans?: string;
  palette?: KineticPalette;
}> = ({
  beats,
  show = true,
  showContextLead = false,
  lightSurface = false,
  scaleFactor = 1,
  fontSans = "Inter, system-ui, sans-serif",
  palette = DEFAULT_KINETIC_PALETTE,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  if (!show) return null;

  const isPortrait = height > width;
  const active = beats.find((b) => frame >= b.startFrame && frame <= b.endFrame);
  if (!active) return null;

  const localFrame = frame - active.startFrame;
  const duration = active.endFrame - active.startFrame;
  const exitStart = Math.max(12, duration - 10);

  const exitProgress = interpolate(localFrame, [exitStart, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EXIT_EASE,
  });

  const enterOpacity = interpolate(localFrame, [0, 7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opacity = enterOpacity * (1 - exitProgress);
  const exitY = -22 * exitProgress;
  const exitBlur = 6 * exitProgress;
  const microPush = interpolate(localFrame, [0, duration], [1.0, 1.024], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const trackingEm = interpolate(localFrame, [0, 14], [0.018, -0.036], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const leadOpacity =
    interpolate(localFrame, [1, 11], [0, 0.94], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    (1 - exitProgress);
  const leadY = interpolate(localFrame, [1, 13], [14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const tone = palette[active.accent];
  const isCentered =
    isPortrait || active.landscapeAlign === "center" || active.landscapeZone === "top-center";
  const justify: "center" | "flex-start" = isCentered ? "center" : "flex-start";
  const resolvedZone: KineticScrimZone = isPortrait
    ? active.portraitZone === "top-hook"
      ? "top-center"
      : "bottom-center"
    : active.landscapeZone ?? "top-left";
  const isTop = resolvedZone === "top-left" || resolvedZone === "top-center";

  const accentSolidMap: Record<KineticAccentTone, string> = lightSurface
    ? {
        primary: "#1d4ed8",
        success: "#047857",
        danger: "#be123c",
        cyan: "#0369a1",
      }
    : {
        primary: "#93c5fd",
        success: "#6ee7b7",
        danger: "#fda4af",
        cyan: "#7dd3fc",
      };
  const baseMetrics = computeProportionalKineticScale(active.line1, active.line2Accent, width, height, {
    align: isCentered ? "center" : "left",
  });
  const clampedScale = Math.max(0.55, Math.min(1.15, scaleFactor));
  const metrics: ProportionalKineticMetrics = {
    ...baseMetrics,
    headlineSize: Math.round(baseMetrics.headlineSize * clampedScale),
    topScrimHeight: Math.round(baseMetrics.topScrimHeight * clampedScale),
    bottomScrimHeight: Math.round(baseMetrics.bottomScrimHeight * clampedScale),
  };

  const leadFontSize = Math.round((isPortrait ? 29 : 22) * clampedScale);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 48 }}>
      <KineticVisibilityScrim
        isPortrait={isPortrait}
        zone={resolvedZone}
        topScrimHeight={metrics.topScrimHeight}
        bottomScrimHeight={metrics.bottomScrimHeight}
        showBottomCaptionScrim={false}
        lightSurface={lightSurface}
        opacity={opacity * 0.98}
        zIndex={1}
      />

      <div
        style={{
          position: "absolute",
          left: isPortrait || isCentered ? metrics.safePaddingX : metrics.safePaddingX,
          right: metrics.safePaddingX,
          ...(isTop
            ? { top: metrics.safeTop + (lightSurface ? (isPortrait ? 30 : 28) : 0) }
            : { bottom: isPortrait ? Math.round(height * 0.105) : metrics.safeBottom + 14 }),
          display: "flex",
          flexDirection: "column",
          alignItems: isCentered ? "center" : "flex-start",
          textAlign: isCentered ? "center" : "left",
          opacity,
          zIndex: 4,
          transform: `translate3d(0, ${exitY.toFixed(2)}px, 0) scale(${microPush.toFixed(4)})`,
          filter: exitBlur > 0.15 ? `blur(${exitBlur.toFixed(2)}px)` : undefined,
        }}
      >
        {showContextLead && active.contextLead ? (
          <div
            style={{
              marginBottom: isPortrait ? 10 : 8,
              opacity: leadOpacity,
              transform: `translateY(${leadY.toFixed(2)}px)`,
              fontFamily: fontSans,
              fontSize: leadFontSize,
              fontWeight: 600,
              letterSpacing: "-0.012em",
              color: lightSurface ? "#475569" : "#cbd5e1",
              textShadow: lightSurface
                ? "0 1px 0 rgba(255, 255, 255, 0.9)"
                : "0 6px 20px rgba(0, 0, 0, 0.92)",
            }}
          >
            {active.contextLead}
          </div>
        ) : null}

        <MaskedCinemaLine
          text={active.line1}
          localFrame={localFrame}
          baseDelay={0}
          fps={fps}
          fontSans={fontSans}
          textColor={lightSurface ? "#0f172a" : "#ffffff"}
          fontSize={metrics.headlineSize}
          letterSpacingEm={trackingEm}
          lightSurface={lightSurface}
          justify={justify}
        />

        <div style={{ marginTop: 4 }}>
          <MaskedCinemaLine
            text={active.line2Accent}
            localFrame={localFrame}
            baseDelay={5}
            fps={fps}
            fontSans={fontSans}
            textColor={accentSolidMap[active.accent]}
            fontSize={metrics.headlineSize}
            letterSpacingEm={trackingEm}
            accentShadow={lightSurface ? undefined : tone.glow}
            lightSurface={lightSurface}
            justify={justify}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
