import React, { useMemo } from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export interface VoiceoverWordTiming {
  word: string;
  startSec: number;
  endSec: number;
}

export interface VoiceoverSceneClip {
  id: string;
  file?: string;
  startSec: number;
  durationSec: number;
  text: string;
  wordTimings?: VoiceoverWordTiming[];
}

interface WordSpan {
  word: string;
  startFrame: number;
  endFrame: number;
}

interface PhraseChunk {
  words: WordSpan[];
  startFrame: number;
  endFrame: number;
}

function buildPhraseChunks(clips: VoiceoverSceneClip[], fps: number): PhraseChunk[] {
  const chunks: PhraseChunk[] = [];

  for (const clip of clips) {
    const exactWords = (clip.wordTimings || []).filter((w) => w.word && w.word.trim().length > 0);
    let spans: WordSpan[] = [];

    if (exactWords.length > 0) {
      spans = exactWords.map((w) => {
        const startFrame = w.startSec * fps;
        const endFrame = Math.max(startFrame + 2, w.endSec * fps);
        return { word: w.word.trim(), startFrame, endFrame };
      });
    } else {
      const rawWords = clip.text.trim().split(/\s+/).filter(Boolean);
      if (rawWords.length === 0) continue;

      const totalWeight = rawWords.reduce((acc, w) => acc + Math.max(2, w.length), 0);
      const clipStartFrame = clip.startSec * fps;
      const clipFrames = Math.max(8, clip.durationSec * fps);

      let cursor = clipStartFrame;
      for (let i = 0; i < rawWords.length; i++) {
        const w = rawWords[i];
        const weight = Math.max(2, w.length);
        const dur = (weight / totalWeight) * clipFrames;
        const startFrame = cursor;
        const endFrame = i === rawWords.length - 1 ? clipStartFrame + clipFrames : cursor + dur;
        spans.push({ word: w, startFrame, endFrame });
        cursor = endFrame;
      }
    }

    if (spans.length === 0) continue;

    // Group into natural 3-to-5 word readable phrase chunks
    const chunkSize = spans.length <= 5 ? spans.length : 4;
    for (let i = 0; i < spans.length; i += chunkSize) {
      const group = spans.slice(i, i + chunkSize);
      // Avoid 1-word orphan at end of clip
      if (group.length === 1 && chunks.length > 0 && i > 0) {
        const prev = chunks[chunks.length - 1];
        prev.words.push(group[0]);
        prev.endFrame = group[0].endFrame;
        continue;
      }
      chunks.push({
        words: group,
        startFrame: group[0].startFrame,
        endFrame: group[group.length - 1].endFrame,
      });
    }
  }

  return chunks;
}

/**
 * For /caption mode: Renders clean spoken-word synchronized captions directly from
 * audioManifest VOICEOVER_CLIPS (using exact WordBoundary timestamps when available)
 * without boxy rectangle cards or UI HUD overlap.
 */
export const SyncedCaptionOverlay: React.FC<{
  clips: VoiceoverSceneClip[];
  show?: boolean;
  fontSans?: string;
  accentColor?: string;
  bottomOffset?: number;
}> = ({
  clips,
  show = true,
  fontSans = "Inter, system-ui, sans-serif",
  accentColor = "#60a5fa",
  bottomOffset,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const chunks = useMemo(() => buildPhraseChunks(clips, fps), [clips, fps]);
  if (!show) return null;

  const isPortrait = height > width;
  const activeChunk = chunks.find(
    (c) => frame >= c.startFrame - 2 && frame <= c.endFrame + 4
  );
  if (!activeChunk) return null;

  const enterOpacity = interpolate(frame, [activeChunk.startFrame - 2, activeChunk.startFrame + 4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitOpacity = interpolate(frame, [activeChunk.endFrame, activeChunk.endFrame + 4], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = enterOpacity * exitOpacity;

  const fontSize = isPortrait ? 46 : 36;
  const resolvedBottom = bottomOffset ?? (isPortrait ? 284 : 52);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 49 }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: Math.max(isPortrait ? 540 : 220, resolvedBottom + 170),
          background:
            "linear-gradient(0deg, rgba(3,5,10,0.88) 0%, rgba(3,5,10,0.52) 56%, rgba(3,5,10,0) 100%)",
          opacity: opacity * 0.94,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: isPortrait ? 64 : 160,
          right: isPortrait ? 64 : 160,
          bottom: resolvedBottom,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: `8px ${Math.round(fontSize * 0.28)}px`,
          opacity,
        }}
      >
        {activeChunk.words.map((w, idx) => {
          const isCurrent = frame >= w.startFrame && frame <= w.endFrame;
          const isSpoken = frame > w.endFrame;
          const popSpring = isCurrent
            ? spring({
                frame: Math.max(0, frame - w.startFrame),
                fps,
                config: { damping: 16, stiffness: 260, mass: 0.55 },
              })
            : 0;
          const scale = isCurrent ? 1 + 0.05 * popSpring : 1;

          return (
            <span
              key={`${w.word}-${idx}`}
              style={{
                display: "inline-block",
                fontFamily: fontSans,
                fontSize,
                fontWeight: 800,
                letterSpacing: "-0.02em",
                lineHeight: 1.24,
                color: isCurrent ? accentColor : isSpoken ? "#f8fafc" : "#94a3b8",
                textShadow: isCurrent
                  ? `0 8px 24px rgba(0, 0, 0, 0.92), 0 0 22px ${accentColor}55`
                  : "0 6px 20px rgba(0, 0, 0, 0.92)",
                transform: `scale(${scale.toFixed(4)})`,
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
