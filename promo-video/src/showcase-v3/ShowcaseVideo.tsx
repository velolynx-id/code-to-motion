import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile } from "remotion";
import {
  S01_HookAndPrivacy,
  S02_AntigravityWorkbench,
  S03_ModePromotionExtreme,
  S04_ModeExplainArchitecture,
  S05_ModeTutorialGuided,
} from "./DirectorScenesAct1";
import {
  S06_DeepMacroDashboardCinema,
  S07_MultiRouteCameraChoreo,
  S08_DaylightNeumorphicTouch,
  S09_LightNotificationsAndScroll,
} from "./DirectorScenesAct2";
import {
  S10_CarouselFanAndGlobe,
  S11_NavigationAndMobile3D,
  S12_GpuCleanupAndProTip,
  S13_BetaOutroAndCta,
} from "./DirectorScenesAct3";
import { SANS, SCENE_WINDOWS, type ShowcaseAspect, T } from "./theme";

export const ShowcaseVideo: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  const W01 = SCENE_WINDOWS["S01_HookAndPrivacy"];
  const W02 = SCENE_WINDOWS["S02_AntigravityWorkbench"];
  const W03 = SCENE_WINDOWS["S03_ModePromotionExtreme"];
  const W04 = SCENE_WINDOWS["S04_ModeExplainArchitecture"];
  const W05 = SCENE_WINDOWS["S05_ModeTutorialGuided"];
  const W06 = SCENE_WINDOWS["S06_DeepMacroDashboardCinema"];
  const W07 = SCENE_WINDOWS["S07_MultiRouteCameraChoreo"];
  const W08 = SCENE_WINDOWS["S08_DaylightNeumorphicTouch"];
  const W09 = SCENE_WINDOWS["S09_LightNotificationsAndScroll"];
  const W10 = SCENE_WINDOWS["S10_CarouselFanAndGlobe"];
  const W11 = SCENE_WINDOWS["S11_NavigationAndMobile3D"];
  const W12 = SCENE_WINDOWS["S12_GpuCleanupAndProTip"];
  const W13 = SCENE_WINDOWS["S13_BetaOutroAndCta"];

  return (
    <AbsoluteFill style={{ backgroundColor: T.surfaceBase, color: T.text, fontFamily: SANS }}>
      <Sequence from={W01.from} durationInFrames={W01.durationInFrames}>
        <S01_HookAndPrivacy aspect={aspect} />
      </Sequence>
      <Sequence from={W02.from} durationInFrames={W02.durationInFrames}>
        <S02_AntigravityWorkbench aspect={aspect} />
      </Sequence>
      <Sequence from={W03.from} durationInFrames={W03.durationInFrames}>
        <S03_ModePromotionExtreme aspect={aspect} />
      </Sequence>
      <Sequence from={W04.from} durationInFrames={W04.durationInFrames}>
        <S04_ModeExplainArchitecture aspect={aspect} />
      </Sequence>
      <Sequence from={W05.from} durationInFrames={W05.durationInFrames}>
        <S05_ModeTutorialGuided aspect={aspect} />
      </Sequence>
      <Sequence from={W06.from} durationInFrames={W06.durationInFrames}>
        <S06_DeepMacroDashboardCinema aspect={aspect} />
      </Sequence>
      <Sequence from={W07.from} durationInFrames={W07.durationInFrames}>
        <S07_MultiRouteCameraChoreo aspect={aspect} />
      </Sequence>
      <Sequence from={W08.from} durationInFrames={W08.durationInFrames}>
        <S08_DaylightNeumorphicTouch aspect={aspect} />
      </Sequence>
      <Sequence from={W09.from} durationInFrames={W09.durationInFrames}>
        <S09_LightNotificationsAndScroll aspect={aspect} />
      </Sequence>
      <Sequence from={W10.from} durationInFrames={W10.durationInFrames}>
        <S10_CarouselFanAndGlobe aspect={aspect} />
      </Sequence>
      <Sequence from={W11.from} durationInFrames={W11.durationInFrames}>
        <S11_NavigationAndMobile3D aspect={aspect} />
      </Sequence>
      <Sequence from={W12.from} durationInFrames={W12.durationInFrames}>
        <S12_GpuCleanupAndProTip aspect={aspect} />
      </Sequence>
      <Sequence from={W13.from} durationInFrames={W13.durationInFrames}>
        <S13_BetaOutroAndCta aspect={aspect} />
      </Sequence>

      <Html5Audio src={staticFile("audio/director_showcase.wav")} />
    </AbsoluteFill>
  );
};
