import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile } from "remotion";
import {
  S01_HookAndPrivacy,
  S02_AntigravityWorkbench,
  S03_ExtremeKineticAndDiff,
  S04_ExplainNodesAndCharts,
} from "./DirectorScenesAct1";
import {
  S05_InventoryMacroToolbarClick,
  S06_MacroPopupAndHighlightMatrix,
  S07_DashboardCinemaAndCuts,
  S08_DaylightNeumorphicNotifications,
} from "./DirectorScenesAct2";
import {
  S09_NavigationTabsAndDock,
  S10_CarouselFanAndGlobe,
  S11_Mobile3DSwipesAndGpu,
  S12_BetaOutroAndCta,
} from "./DirectorScenesAct3";
import { SANS, SCENE_WINDOWS, type ShowcaseAspect, T } from "./theme";

export const ShowcaseVideo: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  const W01 = SCENE_WINDOWS["S01_HookAndPrivacy"];
  const W02 = SCENE_WINDOWS["S02_AntigravityWorkbench"];
  const W03 = SCENE_WINDOWS["S03_ExtremeKineticAndDiff"];
  const W04 = SCENE_WINDOWS["S04_ExplainNodesAndCharts"];
  const W05 = SCENE_WINDOWS["S05_InventoryMacroToolbarClick"];
  const W06 = SCENE_WINDOWS["S06_MacroPopupAndHighlightMatrix"];
  const W07 = SCENE_WINDOWS["S07_DashboardCinemaAndCuts"];
  const W08 = SCENE_WINDOWS["S08_DaylightNeumorphicNotifications"];
  const W09 = SCENE_WINDOWS["S09_NavigationTabsAndDock"];
  const W10 = SCENE_WINDOWS["S10_CarouselFanAndGlobe"];
  const W11 = SCENE_WINDOWS["S11_Mobile3DSwipesAndGpu"];
  const W12 = SCENE_WINDOWS["S12_BetaOutroAndCta"];

  return (
    <AbsoluteFill style={{ backgroundColor: T.surfaceBase, color: T.text, fontFamily: SANS }}>
      <Sequence from={W01.from} durationInFrames={W01.durationInFrames}>
        <S01_HookAndPrivacy aspect={aspect} />
      </Sequence>
      <Sequence from={W02.from} durationInFrames={W02.durationInFrames}>
        <S02_AntigravityWorkbench aspect={aspect} />
      </Sequence>
      <Sequence from={W03.from} durationInFrames={W03.durationInFrames}>
        <S03_ExtremeKineticAndDiff aspect={aspect} />
      </Sequence>
      <Sequence from={W04.from} durationInFrames={W04.durationInFrames}>
        <S04_ExplainNodesAndCharts aspect={aspect} />
      </Sequence>
      <Sequence from={W05.from} durationInFrames={W05.durationInFrames}>
        <S05_InventoryMacroToolbarClick aspect={aspect} />
      </Sequence>
      <Sequence from={W06.from} durationInFrames={W06.durationInFrames}>
        <S06_MacroPopupAndHighlightMatrix aspect={aspect} />
      </Sequence>
      <Sequence from={W07.from} durationInFrames={W07.durationInFrames}>
        <S07_DashboardCinemaAndCuts aspect={aspect} />
      </Sequence>
      <Sequence from={W08.from} durationInFrames={W08.durationInFrames}>
        <S08_DaylightNeumorphicNotifications aspect={aspect} />
      </Sequence>
      <Sequence from={W09.from} durationInFrames={W09.durationInFrames}>
        <S09_NavigationTabsAndDock aspect={aspect} />
      </Sequence>
      <Sequence from={W10.from} durationInFrames={W10.durationInFrames}>
        <S10_CarouselFanAndGlobe aspect={aspect} />
      </Sequence>
      <Sequence from={W11.from} durationInFrames={W11.durationInFrames}>
        <S11_Mobile3DSwipesAndGpu aspect={aspect} />
      </Sequence>
      <Sequence from={W12.from} durationInFrames={W12.durationInFrames}>
        <S12_BetaOutroAndCta aspect={aspect} />
      </Sequence>

      <Html5Audio src={staticFile("audio/director_showcase.wav")} />
    </AbsoluteFill>
  );
};
