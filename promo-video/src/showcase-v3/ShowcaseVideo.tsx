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
import { SANS, SCENE_WINDOWS, SCENE_WINDOWS_EN, type ShowcaseAspect, type ShowcaseLang, T } from "./theme";

export const ShowcaseVideo: React.FC<{ aspect: ShowcaseAspect; lang?: ShowcaseLang }> = ({
  aspect,
  lang = "id",
}) => {
  const windows = lang === "en" ? SCENE_WINDOWS_EN : SCENE_WINDOWS;
  const W01 = windows["S01_HookAndPrivacy"];
  const W02 = windows["S02_AntigravityWorkbench"];
  const W03 = windows["S03_ExtremeKineticAndDiff"];
  const W04 = windows["S04_ExplainNodesAndCharts"];
  const W05 = windows["S05_InventoryMacroToolbarClick"];
  const W06 = windows["S06_MacroPopupAndHighlightMatrix"];
  const W07 = windows["S07_DashboardCinemaAndCuts"];
  const W08 = windows["S08_DaylightNeumorphicNotifications"];
  const W09 = windows["S09_NavigationTabsAndDock"];
  const W10 = windows["S10_CarouselFanAndGlobe"];
  const W11 = windows["S11_Mobile3DSwipesAndGpu"];
  const W12 = windows["S12_BetaOutroAndCta"];

  return (
    <AbsoluteFill style={{ backgroundColor: T.surfaceBase, color: T.text, fontFamily: SANS }}>
      <Sequence from={W01.from} durationInFrames={W01.durationInFrames}>
        <S01_HookAndPrivacy aspect={aspect} lang={lang} />
      </Sequence>
      <Sequence from={W02.from} durationInFrames={W02.durationInFrames}>
        <S02_AntigravityWorkbench aspect={aspect} lang={lang} />
      </Sequence>
      <Sequence from={W03.from} durationInFrames={W03.durationInFrames}>
        <S03_ExtremeKineticAndDiff aspect={aspect} lang={lang} />
      </Sequence>
      <Sequence from={W04.from} durationInFrames={W04.durationInFrames}>
        <S04_ExplainNodesAndCharts aspect={aspect} lang={lang} />
      </Sequence>
      <Sequence from={W05.from} durationInFrames={W05.durationInFrames}>
        <S05_InventoryMacroToolbarClick aspect={aspect} lang={lang} />
      </Sequence>
      <Sequence from={W06.from} durationInFrames={W06.durationInFrames}>
        <S06_MacroPopupAndHighlightMatrix aspect={aspect} lang={lang} />
      </Sequence>
      <Sequence from={W07.from} durationInFrames={W07.durationInFrames}>
        <S07_DashboardCinemaAndCuts aspect={aspect} lang={lang} />
      </Sequence>
      <Sequence from={W08.from} durationInFrames={W08.durationInFrames}>
        <S08_DaylightNeumorphicNotifications aspect={aspect} lang={lang} />
      </Sequence>
      <Sequence from={W09.from} durationInFrames={W09.durationInFrames}>
        <S09_NavigationTabsAndDock aspect={aspect} lang={lang} />
      </Sequence>
      <Sequence from={W10.from} durationInFrames={W10.durationInFrames}>
        <S10_CarouselFanAndGlobe aspect={aspect} lang={lang} />
      </Sequence>
      <Sequence from={W11.from} durationInFrames={W11.durationInFrames}>
        <S11_Mobile3DSwipesAndGpu aspect={aspect} lang={lang} />
      </Sequence>
      <Sequence from={W12.from} durationInFrames={W12.durationInFrames}>
        <S12_BetaOutroAndCta aspect={aspect} lang={lang} />
      </Sequence>

      <Html5Audio
        src={staticFile(
          lang === "en" ? "audio/director_showcase_en.wav" : "audio/director_showcase.wav",
        )}
      />
    </AbsoluteFill>
  );
};
