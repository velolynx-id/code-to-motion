import React, { useMemo } from "react";
import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from "@remotion/transitions";
import { AbsoluteFill } from "remotion";

export type CinemaGlideProps = {
  direction?: "left" | "right" | "up" | "zoom";
  distance?: number;
};

/**
 * Silky optical rack-focus whip-glide transition over a persistent dark studio stage.
 * Pulls the exiting scene gently past the lens into soft bokeh while bringing the incoming
 * scene sharply into 1.0x optical lock using a C1 smooth cubic S-curve.
 */
const CinemaGlideComponent: React.FC<
  TransitionPresentationComponentProps<CinemaGlideProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const direction = passedProps.direction ?? "left";
  const dist = passedProps.distance ?? 56;

  const t = Math.max(0, Math.min(1, presentationProgress));
  const ease = t * t * (3 - 2 * t);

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
