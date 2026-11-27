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

/**
 * Exact styling & Neumorphic elevation tokens from Velolynx (src/app/globals.css).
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
} as const;

export const FPS = 30;
export const TOTAL_FRAMES = 4050; // 135.00s

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const rupiah = (n: number) =>
  `Rp ${new Intl.NumberFormat("id-ID").format(Math.round(n))}`;

export const idNumber = (n: number, digits = 0) =>
  new Intl.NumberFormat("id-ID", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(n);

export interface ShotWindow {
  id: string;
  from: number;
  durationInFrames: number;
}

export const ACT1_SHOTS = {
  A1: { id: "A1", from: 0, durationInFrames: 210 },
  A2: { id: "A2", from: 210, durationInFrames: 180 },
  A3: { id: "A3", from: 390, durationInFrames: 210 },
  A4: { id: "A4", from: 600, durationInFrames: 180 },
} as const;

export const ACT3_SHOTS = {
  C1: { id: "C1", from: 3573, durationInFrames: 177 },
  C2: { id: "C2", from: 3750, durationInFrames: 300 },
} as const;

export interface ModeShotSpec {
  index: number;
  flag: string;
  subtitle: string;
  accent: string;
  from: number;
  durationFrames: number; // Strictly <= 60 frames (<= 2.00s per mode!)
}

interface RawModeDef {
  flag: string;
  subtitle: string;
  accent: string;
  durationFrames: number;
}

const RAW_MODE_DEFS: readonly RawModeDef[] = [
  // Part A: Runtime Preflight, Brain & Reuse (01..04)
  { flag: "--preflight_ui_audit", subtitle: "Deteksi UI/UX bug source code saat preflight", accent: T.warning, durationFrames: 51 },
  { flag: "--session_brain", subtitle: "Cache brain.json ringkas irit 99% token", accent: T.success, durationFrames: 51 },
  { flag: "--reuse_skills", subtitle: "Pakai skill lokal tanpa download ulang", accent: T.cyan, durationFrames: 51 },
  { flag: "--reuse_remotion", subtitle: "Pakai workspace Remotion yang sudah ada", accent: T.primarySoft, durationFrames: 51 },
  // Part A: Story, Tempo, Voice & Aspect (05..16)
  { flag: "--promo", subtitle: "Hook tajam -> bukti UI -> CTA konversi", accent: T.danger, durationFrames: 48 },
  { flag: "--explainer", subtitle: "Bedah arsitektur & alur fitur dari kode", accent: T.cyan, durationFrames: 48 },
  { flag: "--tutorial", subtitle: "Panduan langkah nyata dari route aplikasi", accent: T.success, durationFrames: 48 },
  { flag: "--slow_mode", subtitle: "96 BPM · 22f transisi halus untuk belajar", accent: T.cyan, durationFrames: 48 },
  { flag: "--regular_mode", subtitle: "120 BPM · 16f seimbang untuk demo marketing", accent: T.primarySoft, durationFrames: 48 },
  { flag: "--extream_mode", subtitle: "142 BPM · 10f cut cepat berenergi tinggi", accent: T.danger, durationFrames: 48 },
  { flag: "--context", subtitle: "Headline strategis ringkas non-verbatif", accent: T.primary, durationFrames: 48 },
  { flag: "--caption", subtitle: "Subtitle per kata sinkron manifest suara", accent: T.success, durationFrames: 48 },
  { flag: "--kinetic_scrim", subtitle: "3-layer visibility scrim jaga kontras huruf", accent: T.violet, durationFrames: 48 },
  { flag: "--kinetic_text_fx", subtitle: "Scramble, roll 3D, atau strikethrough diff", accent: T.warning, durationFrames: 48 },
  { flag: "--portrait", subtitle: "Framing macro 9:16 untuk Reels & TikTok", accent: T.cyan, durationFrames: 48 },
  { flag: "--landscape", subtitle: "Panggung widescreen 16:9 YouTube & Docs", accent: T.violet, durationFrames: 48 },
  // Part A: Data Privacy & Budget (17..18)
  { flag: "--data", subtitle: "Switch aman: real, mock, censored, mock+censored", accent: T.success, durationFrames: 51 },
  { flag: "--duration", subtitle: "Alokasi frame & WPM presisi 1.000x", accent: T.primarySoft, durationFrames: 51 },
  // Part B: Camera & Optics (19..27)
  { flag: "--tilt_shift_macro", subtitle: "Lensa 50mm edge-to-edge + plane bokeh", accent: T.cyan, durationFrames: 51 },
  { flag: "--macro_popup", subtitle: "Macro dive mulus -> popup 3D terangkat", accent: T.primary, durationFrames: 51 },
  { flag: "--smooth_camera", subtitle: "Spline C1 bebas patahan antar keyframe", accent: T.primarySoft, durationFrames: 51 },
  { flag: "--camera_angle", subtitle: "Sudut 3D isometric, frog-view, dutch-low", accent: T.success, durationFrames: 51 },
  { flag: "--camera_movement", subtitle: "Gerak orbit-arc & macro-oblique-drift", accent: T.violet, durationFrames: 51 },
  { flag: "--camera_zoom", subtitle: "Logarithmic perceptualZoom tetap linear", accent: T.primary, durationFrames: 51 },
  { flag: "--lens_focus", subtitle: "Rack focus f/1.4 ke f/5.6 di atas SKU", accent: T.warning, durationFrames: 51 },
  { flag: "--motion_curve", subtitle: "Kontrol akselerasi smooth-cinematic & expo", accent: T.cyan, durationFrames: 51 },
  { flag: "--cut_scene", subtitle: "Mix 9 transisi: whip, zoom-through, light leak", accent: T.danger, durationFrames: 51 },
  // Part B: Highlights, Interactions & Mobile 3D (28..37)
  { flag: "--highlight-inplace", subtitle: "Sorot KPI langsung di dalam DOM asli", accent: T.primary, durationFrames: 54 },
  { flag: "--highlight-popup", subtitle: "Kartu rincian margin terangkat ke tengah", accent: T.success, durationFrames: 54 },
  { flag: "--highlight-annotated", subtitle: "Callout risiko stok menempel di tepi kartu", accent: T.danger, durationFrames: 54 },
  { flag: "--scroll_pop_up", subtitle: "Buka dropdown channel -> scroll -> lock rack", accent: T.cyan, durationFrames: 54 },
  { flag: "--cursor_spot", subtitle: "Pointer halus + radial spotlight ke tombol", accent: T.primarySoft, durationFrames: 54 },
  { flag: "--touch_mode_effect", subtitle: "Tactile, pudding, ripple, prismatic & glow", accent: T.warning, durationFrames: 54 },
  { flag: "--slide_animation", subtitle: "Perpindahan step scan barang + tilt DOF", accent: T.cyan, durationFrames: 54 },
  { flag: "--stacking_content", subtitle: "Tumpukan SKU Z-depth bergantian ke depan", accent: T.violet, durationFrames: 54 },
  { flag: "--swipe_action", subtitle: "Gestur usap & tombol taktil di HP 3D WMS", accent: T.success, durationFrames: 54 },
  { flag: "--3D_galery_motion", subtitle: "Orbit galeri fitur adaptif mengelilingi produk", accent: T.primarySoft, durationFrames: 54 },
  // Part C: Static Data Synthesis (38..43)
  { flag: "--chart_animation", subtitle: "Hidupkan grafik omzet statis sesuai token", accent: T.primary, durationFrames: 51 },
  { flag: "--number_animation", subtitle: "Hitung mundur-naik nominal Rupiah tabular", accent: T.success, durationFrames: 51 },
  { flag: "--node_animation", subtitle: "Pulsa Bezier hubungkan Gudang, Order & Laba", accent: T.cyan, durationFrames: 51 },
  { flag: "--chart_crosshair", subtitle: "Scrub garis telemetri order dengan crosshair", accent: T.warning, durationFrames: 51 },
  { flag: "--liquid_card", subtitle: "Gelombang SVG dua frekuensi di kartu margin", accent: T.primarySoft, durationFrames: 51 },
  { flag: "--particle_globe", subtitle: "Bola partikel 3D Fibonacci untuk backdrop", accent: T.violet, durationFrames: 51 },
  // Part C: 6-Site Showcases (44..53)
  { flag: "--outline_beam", subtitle: "Beam tepi khusus tombol tanpa tembus teks", accent: T.cyan, durationFrames: 51 },
  { flag: "--morph_button", subtitle: "Idle -> tekan -> spinner -> centang sukses", accent: T.primary, durationFrames: 51 },
  { flag: "--border_beam", subtitle: "Komet cahaya berputar di perimeter kartu", accent: T.primarySoft, durationFrames: 51 },
  { flag: "--carousel_3d", subtitle: "Silinder 3D kartu modul dengan front focus", accent: T.violet, durationFrames: 51 },
  { flag: "--arc_fan", subtitle: "Kipas kartu SKU mengayun melingkar", accent: T.success, durationFrames: 51 },
  { flag: "--stacked_notifications", subtitle: "Alert audit menumpuk lalu mekar elastis", accent: T.warning, durationFrames: 51 },
  { flag: "--bottom_sheet", subtitle: "Sheet filter mobile peek -> half -> full", accent: T.primarySoft, durationFrames: 51 },
  { flag: "--glass_tabs", subtitle: "Kapsul kaca navigasi melar mengikuti gerak", accent: T.cyan, durationFrames: 51 },
  { flag: "--dock_magnify", subtitle: "Ikon dock ERP membesar saat tersapu fokus", accent: T.success, durationFrames: 51 },
  { flag: "--edge_blur", subtitle: "Blur progresif tepi daftar log yang digulir", accent: T.violet, durationFrames: 51 },
  // Part C: GPU & Cleanup (54..55)
  { flag: "--hardware_gpu", subtitle: "Paksa akselerasi GPU lokal: 27,1s vs 205s CPU", accent: T.success, durationFrames: 48 },
  { flag: "--auto_cleanup", subtitle: "Bersihkan temp Chrome & kompres ke JPG", accent: T.cyan, durationFrames: 48 },
];

export const ALL_55_MODE_SHOTS: readonly ModeShotSpec[] = (() => {
  let cursor = 780;
  return RAW_MODE_DEFS.map((def, i) => {
    const spec: ModeShotSpec = {
      index: i + 1,
      flag: def.flag,
      subtitle: def.subtitle,
      accent: def.accent,
      from: cursor,
      durationFrames: def.durationFrames,
    };
    cursor += def.durationFrames;
    return spec;
  });
})();

export function getModeShotByFlag(flag: string): ModeShotSpec {
  const found = ALL_55_MODE_SHOTS.find((m) => m.flag === flag);
  if (!found) {
    throw new Error(`Unknown mode shot flag: ${flag}`);
  }
  return found;
}
