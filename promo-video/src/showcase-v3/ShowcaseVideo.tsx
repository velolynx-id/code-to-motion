import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { CinematicKineticText, type KineticBeat } from "../components/CinematicKineticText";
import { SceneA1PainMismatchAndPrivacy, SceneA2FlowTempoAndStaticUi, SceneA3AntigravityWorkspacePrompt, SceneA4PreflightUiUxAudit } from "./Act1StoryAndAntigravity";
import { Act2PartA_Shot } from "./Act2PartA_RuntimeAndTempo";
import { Act2PartB_Shot } from "./Act2PartB_CameraAndInteractions";
import { Act2PartC_Shot } from "./Act2PartC_DataAndShowcases";
import { SceneC1ModelRataKananTip, SceneC2LogoAndCtaOutro } from "./Act3ModelTipAndOutro";
import { ACT1_SHOTS, ACT3_SHOTS, ALL_55_MODE_SHOTS, DISPLAY, SANS, type ShowcaseAspect, T } from "./theme";

const ACT1_BEATS: KineticBeat[] = [
  {
    id: "a1-hook",
    startFrame: 6,
    endFrame: 202,
    line1: "Promo Sering Beda?",
    line2Accent: "Data Sensitif Rawan Bocor.",
    accent: "danger",
    portraitZone: "top-hook",
    landscapeZone: "top-left",
  },
];

const VelolynxStageBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const shift = Math.sin(frame * 0.008) * 18;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 74% 64% at ${(50 + shift * 0.2).toFixed(2)}% 36%, #111c36 0%, ${T.surfaceBase} 58%, #04070e 100%)`,
      }}
    />
  );
};

export const ShowcaseVideo: React.FC<{ aspect: ShowcaseAspect }> = ({ aspect }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: T.surfaceBase, color: T.text, fontFamily: SANS }}>
      <VelolynxStageBackdrop />

      {/* ACT 1: Pain Hooks + Antigravity 2.0 Interaction + 2-Layer Preflight Audit */}
      <Sequence from={ACT1_SHOTS.A1.from} durationInFrames={ACT1_SHOTS.A1.durationInFrames}>
        <SceneA1PainMismatchAndPrivacy aspect={aspect} />
      </Sequence>
      <Sequence from={ACT1_SHOTS.A2.from} durationInFrames={ACT1_SHOTS.A2.durationInFrames}>
        <SceneA2FlowTempoAndStaticUi aspect={aspect} />
      </Sequence>
      <Sequence from={ACT1_SHOTS.A3.from} durationInFrames={ACT1_SHOTS.A3.durationInFrames}>
        <SceneA3AntigravityWorkspacePrompt aspect={aspect} />
      </Sequence>
      <Sequence from={ACT1_SHOTS.A4.from} durationInFrames={ACT1_SHOTS.A4.durationInFrames}>
        <SceneA4PreflightUiUxAudit aspect={aspect} />
      </Sequence>

      {/* ACT 2: ALL 55 --mode_name Shots - Strictly 1 Mode = 1 Dedicated Real-Case Scene (<= 2.00s each) */}
      {ALL_55_MODE_SHOTS.map((spec) => (
        <Sequence key={spec.flag} from={spec.from} durationInFrames={spec.durationFrames}>
          {spec.index <= 18 ? (
            <Act2PartA_Shot spec={spec} aspect={aspect} />
          ) : spec.index <= 37 ? (
            <Act2PartB_Shot spec={spec} aspect={aspect} />
          ) : (
            <Act2PartC_Shot spec={spec} aspect={aspect} />
          )}
        </Sequence>
      ))}

      {/* ACT 3: Tips Model Rata Kanan + Beta Open-Source GitHub Star & Cendol Outro */}
      <Sequence from={ACT3_SHOTS.C1.from} durationInFrames={ACT3_SHOTS.C1.durationInFrames}>
        <SceneC1ModelRataKananTip aspect={aspect} />
      </Sequence>
      <Sequence from={ACT3_SHOTS.C2.from} durationInFrames={ACT3_SHOTS.C2.durationInFrames}>
        <SceneC2LogoAndCtaOutro aspect={aspect} />
      </Sequence>

      {/* Brief Chapter Openers only in Act 1 (zero collision with Antigravity header or mode HUD) */}
      <CinematicKineticText
        beats={ACT1_BEATS}
        showContextLead={false}
        fontSans={DISPLAY}
      />

      <Html5Audio src={staticFile("audio/showcase_135s.wav")} />
    </AbsoluteFill>
  );
};
