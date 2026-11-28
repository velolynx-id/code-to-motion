import React from "react";
import { Composition } from "remotion";
import { Promo } from "./Promo";
import { FPS, TOTAL_FRAMES } from "./theme";
import { ShowcaseVideo } from "./showcase-v3/ShowcaseVideo";
import {
  FPS as SHOWCASE_FPS,
  FPS_EN as SHOWCASE_FPS_EN,
  TOTAL_FRAMES as SHOWCASE_TOTAL_FRAMES,
  TOTAL_FRAMES_EN as SHOWCASE_TOTAL_FRAMES_EN,
} from "./showcase-v3/theme";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="CodeToMotionPromoLandscape"
      component={Promo}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="CodeToMotionShowcase16x9"
      component={ShowcaseVideo}
      defaultProps={{ aspect: "landscape" as const, lang: "id" as const }}
      durationInFrames={SHOWCASE_TOTAL_FRAMES}
      fps={SHOWCASE_FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="CodeToMotionShowcase9x16"
      component={ShowcaseVideo}
      defaultProps={{ aspect: "portrait" as const, lang: "id" as const }}
      durationInFrames={SHOWCASE_TOTAL_FRAMES}
      fps={SHOWCASE_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="CodeToMotionShowcaseEn16x9"
      component={ShowcaseVideo}
      defaultProps={{ aspect: "landscape" as const, lang: "en" as const }}
      durationInFrames={SHOWCASE_TOTAL_FRAMES_EN}
      fps={SHOWCASE_FPS_EN}
      width={1920}
      height={1080}
    />
    <Composition
      id="CodeToMotionShowcaseEn9x16"
      component={ShowcaseVideo}
      defaultProps={{ aspect: "portrait" as const, lang: "en" as const }}
      durationInFrames={SHOWCASE_TOTAL_FRAMES_EN}
      fps={SHOWCASE_FPS_EN}
      width={1080}
      height={1920}
    />
  </>
);
