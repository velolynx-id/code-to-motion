import React from "react";
import { Composition } from "remotion";
import { SampleScene, TOTAL_SAMPLE_FRAMES } from "./SampleScene";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="CodeToMotionSample"
      component={SampleScene}
      durationInFrames={TOTAL_SAMPLE_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
