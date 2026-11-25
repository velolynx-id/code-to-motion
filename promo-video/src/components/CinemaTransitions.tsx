import React, { useMemo } from "react";
import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from "@remotion/transitions";
import { AbsoluteFill } from "remotion";
import type { TempoMode } from "./UnifiedPageCamera";

export type CinemaGlideProps = {
  direction?: "left" | "right" | "up" | "zoom";
  distance?: number;
};

export type CutSceneMode =
  | "mix"
  | "fade"
  | "ease_in"
  | "ease_out"
  | "stinger"
  | "stringer"
  | "whip_pan"
  | "zoom_through"
  | "iris"
  | "light_leak"
  | "match_cut"
  | "glitch_flash"
  | "glide";

export interface CutSceneOptions {
  direction?: "left" | "right" | "up" | "zoom";
  distance?: number;
  accentColor?: string;
  secondaryColor?: string;
  transitionIndex?: number;
  tempo?: TempoMode;
}

type ResolvedCutProps = {
  variant: Exclude<CutSceneMode, "mix" | "stringer" | "glide">;
  direction: "left" | "right" | "up" | "zoom";
  distance: number;
  accentColor: string;
  secondaryColor: string;
};

function easeSmoothS(t: number): number {
  return t * t * (3 - 2 * t);
}

function easeInCubic(t: number): number {
  return t * t * t;
}

function easeOutExpo(t: number): number {
  return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function easeInOutExpo(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return t < 0.5 ? Math.pow(2, 20 * t - 10) / 2 : (2 - Math.pow(2, -20 * t + 10)) / 2;
}

/**
 * Silky optical rack-focus whip-glide transition over a persistent dark studio stage.
 * Preserved 100% backward-compatible for all existing compositions.
 */
const CinemaGlideComponent: React.FC<
  TransitionPresentationComponentProps<CinemaGlideProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const direction = passedProps.direction ?? "left";
  const dist = passedProps.distance ?? 56;

  const t = Math.max(0, Math.min(1, presentationProgress));
  const ease = easeSmoothS(t);

  const style = useMemo<React.CSSProperties>(() => {
    const isEntering = presentationDirection === "entering";

    if (isEntering) {
      const remain = 1 - ease;
      const scale = 0.935 + 0.065 * ease;
      const tx =
        direction === "left"
          ? remain * dist
          : direction === "right"
          ? -remain * dist
          : 0;
      const ty = direction === "up" ? remain * dist * 0.75 : 0;
      const blur = remain * 9;
      const opacity = Math.min(1, Math.pow(ease, 0.78));

      return {
        transform: `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`,
        filter: blur > 0.12 ? `blur(${blur.toFixed(2)}px)` : "none",
        opacity,
        willChange: "transform, opacity, filter",
      };
    }

    const scale = 1 + 0.07 * ease;
    const tx =
      direction === "left"
        ? -ease * dist
        : direction === "right"
        ? ease * dist
        : 0;
    const ty = direction === "up" ? -ease * dist * 0.75 : 0;
    const blur = ease * 9;
    const opacity = Math.max(0, Math.pow(1 - ease, 1.08));

    return {
      transform: `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`,
      filter: blur > 0.12 ? `blur(${blur.toFixed(2)}px)` : "none",
      opacity,
      willChange: "transform, opacity, filter",
    };
  }, [direction, dist, ease, presentationDirection]);

  return <AbsoluteFill style={style}>{children}</AbsoluteFill>;
};

export const cinemaGlide = (
  props: CinemaGlideProps = {}
): TransitionPresentation<CinemaGlideProps> => {
  return {
    component: CinemaGlideComponent,
    props,
  };
};

/**
 * Unified pro video-editing & motion-graphics transition presentation (--cut_scene).
 */
const CutSceneComponent: React.FC<
  TransitionPresentationComponentProps<ResolvedCutProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const { variant, direction, distance, accentColor, secondaryColor } = passedProps;
  const t = Math.max(0, Math.min(1, presentationProgress));
  const isEntering = presentationDirection === "entering";

  const contentStyle = useMemo<React.CSSProperties>(() => {
    switch (variant) {
      case "fade": {
        const s = easeSmoothS(t);
        return { opacity: isEntering ? s : 1 - s };
      }
      case "ease_in": {
        const p = easeInCubic(t);
        if (isEntering) {
          return {
            opacity: Math.min(1, p * 1.15),
            transform: `scale(${(0.95 + 0.05 * p).toFixed(4)})`,
          };
        }
        return {
          opacity: 1 - p,
          transform: `scale(${(1 + 0.06 * p).toFixed(4)})`,
          filter: p > 0.05 ? `blur(${(p * 6).toFixed(2)}px)` : undefined,
        };
      }
      case "ease_out": {
        const p = easeOutExpo(t);
        if (isEntering) {
          return {
            opacity: p,
            transform: `translate3d(0, ${((1 - p) * 28).toFixed(2)}px, 0) scale(${(0.96 + 0.04 * p).toFixed(4)})`,
            filter: 1 - p > 0.03 ? `blur(${((1 - p) * 5).toFixed(2)}px)` : undefined,
          };
        }
        return {
          opacity: Math.max(0, 1 - easeSmoothS(t)),
          transform: `scale(${(1 - 0.03 * p).toFixed(4)})`,
        };
      }
      case "whip_pan": {
        const p = easeInOutExpo(t);
        const shift = direction === "right" ? -380 : direction === "up" ? 0 : 380;
        const shiftY = direction === "up" ? 280 : 0;
        const blur = Math.sin(t * Math.PI) * 14;
        if (isEntering) {
          return {
            opacity: t < 0.35 ? 0 : Math.min(1, (t - 0.35) / 0.25),
            transform: `translate3d(${((1 - p) * shift).toFixed(1)}px, ${((1 - p) * shiftY).toFixed(1)}px, 0)`,
            filter: blur > 0.2 ? `blur(${blur.toFixed(2)}px)` : undefined,
          };
        }
        return {
          opacity: t > 0.62 ? 0 : 1,
          transform: `translate3d(${(-p * shift).toFixed(1)}px, ${(-p * shiftY).toFixed(1)}px, 0)`,
          filter: blur > 0.2 ? `blur(${blur.toFixed(2)}px)` : undefined,
        };
      }
      case "zoom_through": {
        const p = easeInOutExpo(t);
        if (isEntering) {
          const s = 0.72 + 0.28 * easeOutExpo(Math.max(0, (t - 0.15) / 0.85));
          const blur = (1 - Math.min(1, t * 1.15)) * 10;
          return {
            opacity: Math.min(1, Math.max(0, (t - 0.18) * 2.2)),
            transform: `scale(${s.toFixed(4)})`,
            filter: blur > 0.15 ? `blur(${blur.toFixed(2)}px)` : undefined,
          };
        }
        const sOut = 1 + 0.65 * p;
        const blurOut = p * 12;
        return {
          opacity: Math.max(0, 1 - p * 1.35),
          transform: `scale(${sOut.toFixed(4)})`,
          filter: blurOut > 0.15 ? `blur(${blurOut.toFixed(2)}px)` : undefined,
        };
      }
      case "iris": {
        const p = easeInOutExpo(t);
        if (isEntering) {
          return {
            clipPath: `circle(${(p * 88).toFixed(2)}% at 50% 50%)`,
          };
        }
        return {
          filter: p > 0.1 ? `brightness(${(1 - p * 0.4).toFixed(2)})` : undefined,
        };
      }
      case "stinger": {
        return {
          opacity: isEntering ? (t >= 0.48 ? 1 : 0) : t < 0.52 ? 1 : 0,
        };
      }
      case "light_leak": {
        const s = easeSmoothS(t);
        const flare = Math.sin(t * Math.PI);
        return {
          opacity: isEntering ? s : 1 - s,
          filter: `brightness(${(1 + flare * 0.45).toFixed(2)}) saturate(${(1 + flare * 0.35).toFixed(2)})`,
        };
      }
      case "match_cut": {
        const p = easeOutExpo(t);
        const axisSign = direction === "right" ? -1 : 1;
        if (isEntering) {
          return {
            opacity: Math.min(1, p * 1.4),
            transform: `scale(${(0.92 + 0.08 * p).toFixed(4)}) translate3d(${((1 - p) * distance * 0.45 * axisSign).toFixed(2)}px, 0, 0)`,
          };
        }
        return {
          opacity: Math.max(0, 1 - p * 1.2),
          transform: `scale(${(1 + 0.08 * p).toFixed(4)}) translate3d(${(-p * distance * 0.45 * axisSign).toFixed(2)}px, 0, 0)`,
        };
      }
      case "glitch_flash": {
        const cutPoint = 0.48;
        const flash = Math.exp(-Math.pow((t - cutPoint) / 0.16, 2));
        const jitterX = flash > 0.3 ? Math.sin(t * 95) * 14 * flash : 0;
        if (isEntering) {
          return {
            opacity: t >= cutPoint ? 1 : 0,
            transform: `translate3d(${jitterX.toFixed(1)}px, 0, 0) scale(${(1.06 - 0.06 * easeOutExpo(t)).toFixed(4)})`,
            filter: flash > 0.2 ? `brightness(${(1 + flash * 0.85).toFixed(2)}) contrast(${(1 + flash * 0.25).toFixed(2)})` : undefined,
          };
        }
        return {
          opacity: t < cutPoint ? 1 : 0,
          transform: `translate3d(${(-jitterX).toFixed(1)}px, 0, 0)`,
          filter: flash > 0.2 ? `brightness(${(1 + flash * 0.95).toFixed(2)})` : undefined,
        };
      }
      default:
        return {};
    }
  }, [direction, distance, isEntering, t, variant]);

  const showStingerOverlay = variant === "stinger" && isEntering;
  const showLightLeakOverlay = variant === "light_leak" && isEntering;

  const stingerX = interpolateSweep(t, -125, 125);
  const flareAlpha = Math.sin(t * Math.PI) * 0.72;

  return (
    <AbsoluteFill>
      <AbsoluteFill style={contentStyle}>{children}</AbsoluteFill>

      {showStingerOverlay ? (
        <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
          <div
            style={{
              position: "absolute",
              top: "-15%",
              bottom: "-15%",
              width: "130%",
              left: `${stingerX.toFixed(2)}%`,
              transform: "skewX(-14deg)",
              background: `linear-gradient(90deg, ${secondaryColor} 0%, ${accentColor} 52%, #090d16 100%)`,
              boxShadow: `0 0 80px ${accentColor}`,
            }}
          />
        </AbsoluteFill>
      ) : null}

      {showLightLeakOverlay ? (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            opacity: flareAlpha,
            mixBlendMode: "screen",
            background: `radial-gradient(ellipse at ${(20 + t * 65).toFixed(1)}% 38%, rgba(251, 191, 36, 0.75) 0%, ${accentColor}55 34%, transparent 72%)`,
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

function interpolateSweep(t: number, start: number, end: number): number {
  const eased = easeInOutExpo(t);
  return start + (end - start) * eased;
}

const MIX_PALETTES: Record<string, Array<Exclude<CutSceneMode, "mix" | "stringer" | "glide">>> = {
  extream_mode: ["whip_pan", "zoom_through", "stinger", "glitch_flash"],
  extreme_mode: ["whip_pan", "zoom_through", "stinger", "glitch_flash"],
  slow_mode: ["fade", "ease_out", "light_leak", "ease_in"],
  regular_mode: ["match_cut", "stinger", "whip_pan", "zoom_through", "light_leak", "fade"],
};

/**
 * Resolves a `--cut_scene` mode into a concrete Remotion `TransitionPresentation`.
 * When `mode === "mix"`, cycles cleanly across tempo-matched pro cuts by `transitionIndex`.
 */
export function resolveCutScene(
  mode: CutSceneMode = "mix",
  options: CutSceneOptions = {}
): TransitionPresentation<Record<string, unknown>> {
  const {
    direction = "left",
    distance = 64,
    accentColor = "#3b82f6",
    secondaryColor = "#10b981",
    transitionIndex = 0,
    tempo = "regular_mode",
  } = options;

  if (mode === "glide") {
    return cinemaGlide({ direction, distance }) as unknown as TransitionPresentation<Record<string, unknown>>;
  }

  let resolved: Exclude<CutSceneMode, "mix" | "stringer" | "glide">;
  if (mode === "mix") {
    const seq = MIX_PALETTES[tempo] ?? MIX_PALETTES.regular_mode;
    resolved = seq[Math.abs(transitionIndex) % seq.length];
  } else if (mode === "stringer") {
    resolved = "stinger";
  } else {
    resolved = mode;
  }

  return {
    component: CutSceneComponent,
    props: {
      variant: resolved,
      direction,
      distance,
      accentColor,
      secondaryColor,
    },
  } as unknown as TransitionPresentation<Record<string, unknown>>;
}
