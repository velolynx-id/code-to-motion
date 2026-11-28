import { loadFont as loadSans } from "@remotion/google-fonts/Figtree";
import { loadFont as loadDisplay } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadMono } from "@remotion/google-fonts/IBMPlexMono";

export const { fontFamily: SANS } = loadSans("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const { fontFamily: DISPLAY } = loadDisplay("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});

export const { fontFamily: MONO } = loadMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

export type ShowcaseAspect = "landscape" | "portrait";
export type ShowcaseLang = "id" | "en";

/**
 * Exact `.dark` surface & Neumorphic elevation tokens from Velolynx (`src/app/globals.css`).
 */
export const T = {
  surfaceBase: "#090d16",
  surfaceRaised: "#111622",
  surfaceRaisedHover: "#141a29",
  surfaceInset: "#0c101a",
  muted: "#171d2b",
  accentSurface: "#1c2333",
  border: "rgb(30, 41, 59)",
  borderSoft: "rgba(148, 163, 184, 0.16)",
  text: "#f8fafc",
  textMuted: "#94a3b8",
  textDim: "#64748b",
  primary: "#3b82f6",
  primarySoft: "#60a5fa",
  success: "#10b981",
  warning: "#f59e0b",
  danger: "#f43f5e",
  cyan: "#22d3ee",
  violet: "#a78bfa",
  shopee: "#EE4D2D",
  tiktok: "#25F4EE",
  shadowRaised:
    "0 1px 2px rgba(0, 0, 0, 0.5), 0 4px 16px -2px rgba(0, 0, 0, 0.6), 0 16px 36px -6px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
  shadowInset:
    "inset 0 2px 4px rgba(0, 0, 0, 0.75), 0 1px 0 rgba(255, 255, 255, 0.03)",
  shadowFloating:
    "0 4px 24px -2px rgba(0, 0, 0, 0.7), 0 16px 44px -4px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
  neuBtnBg: "#141926",
  neuBtnBorder: "1px solid rgba(255, 255, 255, 0.06)",
  neuBtnShadow: "0 1px 2px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
} as const;

/**
 * Exact `:root` Light Mode surface & elevation tokens calibrated for crisp H.264 video legibility.
 */
export const VELOLYNX_LIGHT = {
  surfaceBase: "#edf2f8",
  surfaceRaised: "#ffffff",
  surfaceInset: "#e2e8f0",
  border: "#cbd5e1",
  borderStrong: "#94a3b8",
  text: "#0f172a",
  textMuted: "#475569",
  textDim: "#64748b",
  primary: "#2563eb",
  success: "#10b981",
  warning: "#f59e0b",
  danger: "#ef4444",
  cyan: "#0284c7",
  violet: "#6d28d9",
  shadowRaised:
    "0 2px 4px rgba(15, 23, 42, 0.08), 0 10px 24px -4px rgba(30, 41, 59, 0.15), 0 22px 44px -8px rgba(30, 41, 59, 0.10), inset 0 1.5px 0 #ffffff",
  shadowInset:
    "inset 0 2px 5px rgba(15, 23, 42, 0.12), inset 0 -1px 0 #ffffff, 0 1px 0 rgba(255, 255, 255, 0.92)",
  shadowFloating:
    "0 4px 10px rgba(15, 23, 42, 0.09), 0 18px 38px -6px rgba(30, 41, 59, 0.18), 0 32px 60px -12px rgba(30, 41, 59, 0.12), inset 0 1.5px 0 #ffffff",
  neuBtnBorder: "1.5px solid #cbd5e1",
  neuBtnShadow:
    "0 2px 5px rgba(15, 23, 42, 0.08), 0 6px 14px -3px rgba(30, 41, 59, 0.12), inset 0 1.5px 0 #ffffff",
} as const;

/**
 * Exact `.neu-btn-primary` gradient & inset highlight from Velolynx (`src/app/globals.css`).
 */
export const NEU_BTN_PRIMARY = {
  background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
  color: "#ffffff",
  border: "1px solid rgba(255, 255, 255, 0.25)",
  boxShadow:
    "0 1px 2px rgba(0, 0, 0, 0.1), 0 4px 14px -2px rgba(37, 99, 235, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.35)",
  pressedShadow:
    "inset 0 2px 5px rgba(15, 23, 42, 0.48), 0 1px 0 rgba(255, 255, 255, 0.18)",
} as const;

import {
  MASTER_FPS,
  MASTER_TOTAL_FRAMES,
  SCENE_WINDOWS,
  VOICEOVER_CLIPS,
  type SceneWindowSpec,
  type VoiceoverSceneClip,
} from "./voiceoverManifest.generated";
import {
  MASTER_FPS as MASTER_FPS_EN,
  MASTER_TOTAL_FRAMES as MASTER_TOTAL_FRAMES_EN,
  SCENE_WINDOWS as SCENE_WINDOWS_EN,
  VOICEOVER_CLIPS as VOICEOVER_CLIPS_EN,
} from "./voiceoverManifestEn.generated";

export const FPS = MASTER_FPS;
export const TOTAL_FRAMES = MASTER_TOTAL_FRAMES;
export const FPS_EN = MASTER_FPS_EN;
export const TOTAL_FRAMES_EN = MASTER_TOTAL_FRAMES_EN;

export {
  SCENE_WINDOWS,
  SCENE_WINDOWS_EN,
  VOICEOVER_CLIPS,
  VOICEOVER_CLIPS_EN,
  type SceneWindowSpec,
  type VoiceoverSceneClip,
};

export function getSceneWindow(sceneKey: string, lang: ShowcaseLang = "id"): SceneWindowSpec {
  const map = lang === "en" ? SCENE_WINDOWS_EN : SCENE_WINDOWS;
  const win = map[sceneKey];
  if (!win) {
    throw new Error(`Unknown director scene window (${lang}): ${sceneKey}`);
  }
  return win;
}

/** Converts a manifest global cue frame into a clamped local frame inside `<Sequence from={win.from}>`. */
export function localCue(win: SceneWindowSpec, keyword: string, fallbackLocal = 18): number {
  const globalFrame = win.cueFrames[keyword];
  if (typeof globalFrame !== "number") {
    return Math.max(0, Math.min(win.durationInFrames - 8, fallbackLocal));
  }
  return Math.max(0, Math.min(win.durationInFrames - 8, globalFrame - win.from));
}

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const rupiah = (n: number) =>
  `Rp ${new Intl.NumberFormat("id-ID").format(Math.round(n))}`;

export const idNumber = (n: number, digits = 0) =>
  new Intl.NumberFormat("id-ID", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(n);
