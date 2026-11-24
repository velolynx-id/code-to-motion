import { loadFont as loadSans } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

export const { fontFamily: SANS } = loadSans("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export const { fontFamily: MONO } = loadMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

/** Dark-mode tokens extracted from inventory_control_web/src/app/globals.css (.dark). */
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
  shadowInset: "inset 0 2px 4px rgba(0, 0, 0, 0.75), 0 1px 0 rgba(255, 255, 255, 0.03)",
  shadowFloating:
    "0 4px 24px -2px rgba(0, 0, 0, 0.7), 0 16px 44px -4px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
};

export const FPS = 30;
export const TRANSITION = 18;
export const SCENE_FRAMES = [170, 218, 218, 218, 218, 218, 198] as const;
export const SCENE_START = SCENE_FRAMES.reduce<number[]>((acc, len, i) => {
  acc.push(i === 0 ? 0 : acc[i - 1] + SCENE_FRAMES[i - 1] - TRANSITION);
  return acc;
}, []);
export const TOTAL_FRAMES =
  SCENE_FRAMES.reduce((a, b) => a + b, 0) - TRANSITION * (SCENE_FRAMES.length - 1);

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const rupiah = (n: number) =>
  `Rp ${new Intl.NumberFormat("id-ID").format(Math.round(n))}`;

export const idNumber = (n: number, digits = 0) =>
  new Intl.NumberFormat("id-ID", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(n);
