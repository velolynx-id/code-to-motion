import React from "react";
import { AbsoluteFill, Html5Audio, staticFile, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { cinemaGlide } from "./components/CinemaTransitions";
import { CinematicKineticText, type KineticBeat } from "./components/CinematicKineticText";
import { SyncedCaptionOverlay } from "./components/SyncedCaptionOverlay";
import { VOICEOVER_CLIPS } from "./audioManifest";
import { S1Hook } from "./scenes/S1Hook";
import { S2Purpose } from "./scenes/S2Purpose";
import { S3Highlight } from "./scenes/S3Highlight";
import { S4Camera } from "./scenes/S4Camera";
import { S5Device } from "./scenes/S5Device";
import { S6Audio } from "./scenes/S6Audio";
import { S7Outro } from "./scenes/S7Outro";
import { SANS, SCENE_FRAMES, SCENE_START, TRANSITION } from "./theme";

const SCENES = [S1Hook, S2Purpose, S3Highlight, S4Camera, S5Device, S6Audio, S7Outro];
const DIRECTIONS = ["left", "up", "left", "zoom", "left", "up"] as const;

/** --context lockups: strategic topic per scene, never the spoken words. Scene 6 switches to --caption. */
const BEATS: KineticBeat[] = [
  { id: "s1", startFrame: 56, endFrame: 148, contextLead: "Code-to-Motion", line1: "Berhenti Rekam Layar.", line2Accent: "Mulai dari Kode.", accent: "primary", portraitZone: "bottom-impact" },
  { id: "s2", startFrame: SCENE_START[1] + 20, endFrame: SCENE_START[2] - 6, contextLead: "Mode Cerita", line1: "Satu Basis Kode,", line2Accent: "Tiga Jenis Video", accent: "cyan", portraitZone: "bottom-impact" },
  { id: "s3a", startFrame: SCENE_START[2] + 6, endFrame: SCENE_START[2] + 76, contextLead: "Highlight Inplace", line1: "Sorot Langsung", line2Accent: "di Tempatnya", accent: "primary", portraitZone: "bottom-impact" },
  { id: "s3b", startFrame: SCENE_START[2] + 80, endFrame: SCENE_START[2] + 142, contextLead: "Highlight Popup", line1: "Data Padat", line2Accent: "Diperbesar", accent: "success", portraitZone: "bottom-impact" },
  { id: "s3c", startFrame: SCENE_START[2] + 146, endFrame: SCENE_START[3] - 6, contextLead: "Highlight Annotated", line1: "Penjelasan Menempel", line2Accent: "di Kartunya", accent: "danger", portraitZone: "bottom-impact" },
  { id: "s4", startFrame: SCENE_START[3] + 20, endFrame: SCENE_START[4] - 6, contextLead: "Sinematografi", line1: "Kamera 3D Presisi,", line2Accent: "Cukup Lewat Flag", accent: "primary", portraitZone: "bottom-impact" },
  { id: "s5", startFrame: SCENE_START[4] + 20, endFrame: SCENE_START[5] - 6, contextLead: "Format Layar", line1: "Web dan iPhone 3D,", line2Accent: "16:9 atau 9:16", accent: "cyan", portraitZone: "bottom-impact" },
  { id: "s7", startFrame: SCENE_START[6] + 16, endFrame: SCENE_START[6] + 88, contextLead: "Render Pintar", line1: "GPU Lokal", line2Accent: "atau GitHub Actions", accent: "success", portraitZone: "bottom-impact" },
];

const CAPTION_CLIPS = VOICEOVER_CLIPS.filter((c) => c.id === "06");

const StudioStage: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame * 0.01) * 40;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 70% 60% at ${50 + drift / 40}% 42%, #0f1a33 0%, #070b15 55%, #03050a 100%)`,
      }}
    />
  );
};

export const Promo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#03050a", fontFamily: SANS }}>
      <StudioStage />
      <TransitionSeries>
        {SCENES.map((Scene, i) => (
          <React.Fragment key={i}>
            <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES[i]}>
              <Scene />
            </TransitionSeries.Sequence>
            {i < SCENES.length - 1 ? (
              <TransitionSeries.Transition presentation={cinemaGlide({ direction: DIRECTIONS[i] })} timing={linearTiming({ durationInFrames: TRANSITION })} />
            ) : null}
          </React.Fragment>
        ))}
      </TransitionSeries>
      <CinematicKineticText beats={BEATS} fontSans={SANS} />
      <SyncedCaptionOverlay clips={CAPTION_CLIPS} fontSans={SANS} accentColor="#60a5fa" />
      <Html5Audio src={staticFile("audio/promo_master.wav")} />
    </AbsoluteFill>
  );
};
