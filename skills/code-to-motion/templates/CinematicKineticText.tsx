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
    gradient: "linear-gradient(180deg, #bfdbfe 0%, #60a5fa 48%, #3b82f6 100%)",
    glow: "rgba(59, 130, 246, 0.36)",
  },
  success: {
    gradient: "linear-gradient(180deg, #a7f3d0 0%, #34d399 48%, #10b981 100%)",
    glow: "rgba(16, 185, 129, 0.36)",
  },
  danger: {
    gradient: "linear-gradient(180deg, #fecdd3 0%, #fb7185 48%, #f43f5e 100%)",
    glow: "rgba(244, 63, 94, 0.38)",
  },
  cyan: {
    gradient: "linear-gradient(180deg, #bae6fd 0%, #38bdf8 48%, #0284c7 100%)",
    glow: "rgba(56, 189, 248, 0.36)",
  },
};

const EXIT_EASE = Easing.bezier(0.4, 0, 1, 1);

function computeDisplaySize(
  text: string,
  isPortrait: boolean,
  minSize: number,
  maxSize: number
): number {
  const maxWidthPx = isPortrait ? 940 : 1280;
  const fitSize = Math.floor(maxWidthPx / Math.max(8, text.length * 0.64));
  return Math.max(minSize, Math.min(maxSize, fitSize));
}

const MaskedCinemaLine: React.FC<{
  text: string;
  localFrame: number;
  baseDelay: number;
  fps: number;
  fontSans: string;
  textGradient: string;
  fontSize: number;
  letterSpacingEm: number;
  accentShadow?: string;
  justify: "center" | "flex-start";
}> = ({
  text,
  localFrame,
  baseDelay,
  fps,
  fontSans,
  textGradient,
  fontSize,
  letterSpacingEm,
  accentShadow,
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
        lineHeight: 1.0,
        filter: accentShadow
          ? `drop-shadow(0 10px 30px rgba(0, 0, 0, 0.9)) drop-shadow(0 0 26px ${accentShadow})`
          : "drop-shadow(0 12px 28px rgba(0, 0, 0, 0.92))",
      }}
    >
      {words.map((word, idx) => {
        const sp = spring({
          frame: Math.max(0, localFrame - (baseDelay + idx * 2.5)),
          fps,
          config: { damping: 17, stiffness: 200, mass: 0.74 },
        });
        const yPct = (1 - sp) * 115;
        const wordBlur = Math.max(0, (1 - sp) * 8);
        const wordOpacity = interpolate(sp, [0, 0.35, 1], [0, 0.92, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <span
            key={`${word}-${idx}`}
            style={{
              display: "inline-block",
              overflow: "hidden",
              paddingBottom: 6,
              verticalAlign: "bottom",
            }}
          >
            <span
              style={{
                display: "inline-block",
                fontFamily: fontSans,
                fontSize,
                fontWeight: 900,
                letterSpacing: `${letterSpacingEm.toFixed(4)}em`,
                background: textGradient,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                opacity: wordOpacity,
                transform: `translate3d(0, ${yPct.toFixed(2)}%, 0)`,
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
 * For /context mode ONLY: contextLead, line1, and line2Accent must express
 * the strategic topic, architectural pillar, or value payoff being shown.
 * NEVER transcribe or repeat the spoken voiceover verbatim (use SyncedCaptionOverlay
 * for /caption mode instead).
 */
export const CinematicKineticText: React.FC<{
  beats: KineticBeat[];
  show?: boolean;
  showContextLead?: boolean;
  fontSans?: string;
  palette?: KineticPalette;
}> = ({
  beats,
  show = true,
  showContextLead = true,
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
  const isTopHook = isPortrait && active.portraitZone === "top-hook";
  const isCentered = isPortrait || active.landscapeAlign === "center";
  const justify: "center" | "flex-start" = isCentered ? "center" : "flex-start";

  const mainFontSize = isPortrait
    ? computeDisplaySize(active.line1, true, isTopHook ? 86 : 76, isTopHook ? 102 : 94)
    : computeDisplaySize(active.line1, false, 62, 76);

  const accentFontSize = isPortrait
    ? computeDisplaySize(active.line2Accent, true, isTopHook ? 88 : 78, isTopHook ? 106 : 98)
    : computeDisplaySize(active.line2Accent, false, 66, 82);

  const leadFontSize = isPortrait ? 29 : 22;
  const line1Gradient = "linear-gradient(180deg, #ffffff 24%, #cbd5e1 100%)";

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 48 }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          ...(isTopHook
            ? {
                top: 0,
                height: 620,
                background:
                  "linear-gradient(180deg, rgba(3,5,10,0.94) 0%, rgba(3,5,10,0.62) 60%, rgba(3,5,10,0) 100%)",
              }
            : {
                bottom: 0,
                height: isPortrait ? 700 : 300,
                background:
                  "linear-gradient(0deg, rgba(3,5,10,0.94) 0%, rgba(3,5,10,0.68) 54%, rgba(3,5,10,0) 100%)",
              }),
          opacity: opacity * 0.96,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: isPortrait ? 52 : isCentered ? 140 : 68,
          right: isPortrait ? 52 : isCentered ? 140 : undefined,
          ...(isTopHook ? { top: 176 } : { bottom: isPortrait ? 278 : 48 }),
          display: "flex",
          flexDirection: "column",
          alignItems: isCentered ? "center" : "flex-start",
          textAlign: isCentered ? "center" : "left",
          opacity,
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
              color: "#cbd5e1",
              textShadow: "0 6px 20px rgba(0, 0, 0, 0.92)",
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
          textGradient={line1Gradient}
          fontSize={mainFontSize}
          letterSpacingEm={trackingEm}
          justify={justify}
        />

        <div style={{ marginTop: 4 }}>
          <MaskedCinemaLine
            text={active.line2Accent}
            localFrame={localFrame}
            baseDelay={5}
            fps={fps}
            fontSans={fontSans}
            textGradient={tone.gradient}
            fontSize={accentFontSize}
            letterSpacingEm={trackingEm}
            accentShadow={tone.glow}
            justify={justify}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
