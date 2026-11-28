import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import {
  evaluateMotionCurve,
  resolveLensFocus,
  type MotionCurveName,
} from "./UnifiedPageCamera";

function resolveDeckPosition(frame: number, switchFrames: number[], transitionFrames: number, curve: MotionCurveName): number {
  let pos = 0;
  for (let i = 0; i < switchFrames.length; i++) {
    const sf = switchFrames[i];
    if (frame <= sf) break;
    const raw = Math.min(1, (frame - sf) / Math.max(1, transitionFrames));
    pos += evaluateMotionCurve(raw, curve);
  }
  return pos;
}

/**
 * Mode --slide_animation:
 * Directional camera-coupled slide switcher combining optical --lens_focus DOF blur,
 * subtle 3D perspective tilt, and popup scale landing.
 */
export const SlideFocusDeck: React.FC<{
  slides: React.ReactNode[];
  switchFrames: number[];
  direction?: "left" | "right" | "up";
  transitionFrames?: number;
  motionCurve?: MotionCurveName;
  fStop?: number;
  slideDistance?: number;
  tiltDeg?: number;
  width?: number | string;
  height?: number | string;
  borderRadius?: number;
  style?: React.CSSProperties;
}> = ({
  slides,
  switchFrames,
  direction = "left",
  transitionFrames = 20,
  motionCurve = "expo-snap",
  fStop = 2.2,
  slideDistance = 120,
  tiltDeg = 7.5,
  width = "100%",
  height = "100%",
  borderRadius = 22,
  style,
}) => {
  const frame = useCurrentFrame();
  const lens = resolveLensFocus(fStop);
  const pos = resolveDeckPosition(frame, switchFrames, transitionFrames, motionCurve);

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        borderRadius,
        perspective: 1300,
        overflow: "visible",
        ...style,
      }}
    >
      {slides.map((slide, idx) => {
        const delta = idx - pos;
        if (Math.abs(delta) >= 0.995) return null;

        const absD = Math.abs(delta);
        const dirSign = direction === "right" ? -1 : 1;
        const tx = direction === "up" ? 0 : delta * slideDistance * dirSign;
        const ty = direction === "up" ? delta * slideDistance * 0.85 : 0;
        const scale = interpolate(absD, [0, 1], [1.0, 0.90], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const rotY = direction === "up" ? 0 : -delta * tiltDeg * dirSign;
        const rotX = direction === "up" ? delta * tiltDeg * 0.75 : 0;
        const blurPx = Math.pow(absD, 1.1) * lens.maxBlurPx * 0.82;
        const opacity = interpolate(absD, [0, 0.85, 1], [1, 0.35, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              inset: 0,
              opacity,
              transform: `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)}) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg)`,
              filter: blurPx > 0.12 ? `blur(${blurPx.toFixed(2)}px)` : undefined,
              zIndex: absD < 0.5 ? 10 : 5,
            }}
          >
            {slide}
          </div>
        );
      })}
    </div>
  );
};

/**
 * Mode --stacking_content:
 * Multi-product / multi-module 3D Z-depth stack deck where subsequent cards fan behind
 * the hero slot and promote smoothly to front optical sharpness on switchFrames.
 */
export const StackingProductDeck: React.FC<{
  cards: React.ReactNode[];
  switchFrames: number[];
  transitionFrames?: number;
  motionCurve?: MotionCurveName;
  fStop?: number;
  maxVisibleBehind?: number;
  stackOffsetY?: number;
  stackScaleStep?: number;
  preserveBrightness?: boolean;
  width?: number | string;
  height?: number | string;
  style?: React.CSSProperties;
}> = ({
  cards,
  switchFrames,
  transitionFrames = 22,
  motionCurve = "ease-bicubic",
  fStop = 2.8,
  maxVisibleBehind = 3,
  stackOffsetY = 22,
  stackScaleStep = 0.055,
  preserveBrightness = false,
  width = "100%",
  height = 360,
  style,
}) => {
  const frame = useCurrentFrame();
  const lens = resolveLensFocus(fStop);
  const activePos = resolveDeckPosition(frame, switchFrames, transitionFrames, motionCurve);

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        perspective: 1350,
        ...style,
      }}
    >
      {cards.map((card, idx) => {
        const depth = idx - activePos;
        if (depth < -0.99 || depth > maxVisibleBehind + 0.6) return null;

        let tx = 0;
        let ty = 0;
        let scale = 1;
        let rotZ = 0;
        let rotX = 0;
        let blurPx = 0;
        let opacity = 1;
        let brightness = 1;

        if (depth < 0) {
          const out = -depth;
          tx = -out * 110;
          ty = -out * 42;
          scale = 1 + 0.045 * out;
          rotZ = -out * 4.2;
          blurPx = out * lens.maxBlurPx * 0.7;
          opacity = Math.max(0, 1 - Math.pow(out, 0.85));
        } else {
          ty = depth * stackOffsetY;
          scale = Math.max(0.7, 1 - depth * stackScaleStep);
          rotX = depth * 1.6;
          blurPx = depth * lens.maxBlurPx * 0.28;
          brightness = preserveBrightness ? 1 : Math.max(0.45, 1 - depth * 0.16);
          opacity =
            depth > maxVisibleBehind
              ? Math.max(0, 1 - (depth - maxVisibleBehind) / 0.6)
              : preserveBrightness
                ? Math.max(0.75, 1 - depth * 0.08)
                : Math.max(0.28, 1 - depth * 0.18);
        }

        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              inset: 0,
              zIndex: Math.round((cards.length - depth) * 10),
              opacity,
              transform: `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)}) rotateX(${rotX.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`,
              transformOrigin: "center bottom",
              filter: `${blurPx > 0.12 ? `blur(${blurPx.toFixed(2)}px) ` : ""}brightness(${brightness.toFixed(2)})`,
            }}
          >
            {card}
          </div>
        );
      })}
    </div>
  );
};
