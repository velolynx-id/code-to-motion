// Auto-generated 1.000x Beat-Locked Studio Audio Manifest
export const MASTER_FPS = 30;
export const MASTER_TOTAL_FRAMES = 2250;
export const MASTER_TOTAL_SEC = 75.0;

export interface VoiceoverWordTiming {
  word: string;
  startSec: number;
  endSec: number;
}

export interface VoiceoverSceneClip {
  id: string;
  sceneKey: string;
  file: string;
  startSec: number;
  endSec: number;
  durationSec: number;
  startFrame: number;
  endFrame: number;
  durationFrames: number;
  modes: string[];
  stage: string;
  text: string;
  captionText?: string;
  cueFrames: Record<string, number>;
  wordTimings?: VoiceoverWordTiming[];
}

export interface SceneWindowSpec {
  id: string;
  sceneKey: string;
  from: number;
  durationInFrames: number;
  startSec: number;
  endSec: number;
  voStartFrame: number;
  voEndFrame: number;
  modes: string[];
  stage: string;
  captionText?: string;
  cueFrames: Record<string, number>;
}

export const VOICEOVER_CLIPS: VoiceoverSceneClip[] = [
  {
    "id": "01",
    "sceneKey": "S01_HookAndPrivacy",
    "startSec": 0.0,
    "endSec": 5.5,
    "durationSec": 5.5,
    "startFrame": 0,
    "endFrame": 165,
    "durationFrames": 165,
    "modes": [
      "--promo",
      "--promotion",
      "--kinetic_scrim",
      "--data",
      "--mock_data",
      "--privacy_blur",
      "--real_data"
    ],
    "stage": "obsidian",
    "text": "Motion video 1:1 langsung dari source code produkmu.",
    "captionText": "Motion video 1:1 langsung dari source code produkmu.",
    "cueFrames": {
      "word": 14,
      "blur": 56
    },
    "wordTimings": [],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "02",
    "sceneKey": "S02_AntigravityWorkbench",
    "startSec": 5.5,
    "endSec": 11.5,
    "durationSec": 6.0,
    "startFrame": 165,
    "endFrame": 345,
    "durationFrames": 180,
    "modes": [
      "--session_brain",
      "--preflight_ui_audit",
      "--reuse_skills",
      "--reuse_remotion"
    ],
    "stage": "antigravity-graphite",
    "text": "Session Brain merangkum struktur route & mengaudit UI sebelum render.",
    "captionText": "Session Brain merangkum struktur route & mengaudit UI sebelum render.",
    "cueFrames": {
      "brain": 186,
      "skills": 267
    },
    "wordTimings": [],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "03",
    "sceneKey": "S03_ExtremeKineticAndDiff",
    "startSec": 11.5,
    "endSec": 17.0,
    "durationSec": 5.5,
    "startFrame": 345,
    "endFrame": 510,
    "durationFrames": 165,
    "modes": [
      "--extream_mode",
      "--regular_mode",
      "--slow_mode",
      "--kinetic_text_fx",
      "--motion_curve"
    ],
    "stage": "editorial-spotlight",
    "text": "Pilih tempo ad, regular, atau tutorial sesuai ritme produk.",
    "captionText": "Pilih tempo ad, regular, atau tutorial sesuai ritme produk.",
    "cueFrames": {
      "scramble": 365,
      "roll": 399,
      "diff": 441
    },
    "wordTimings": [],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "04",
    "sceneKey": "S04_ExplainNodesAndCharts",
    "startSec": 17.0,
    "endSec": 24.0,
    "durationSec": 7.0,
    "startFrame": 510,
    "endFrame": 720,
    "durationFrames": 210,
    "modes": [
      "--explain",
      "--explainer",
      "--node_animation",
      "--chart_animation",
      "--chart_crosshair",
      "--liquid_card",
      "--number_animation"
    ],
    "stage": "obsidian",
    "text": "Visualisasi arsitektur sistem, grafik interaktif, dan angka real-time.",
    "captionText": "Visualisasi arsitektur sistem, grafik interaktif, dan angka real-time.",
    "cueFrames": {
      "pulse": 534,
      "crosshair": 579,
      "liquid": 636
    },
    "wordTimings": [],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "05",
    "sceneKey": "S05_InventoryMacroToolbarClick",
    "startSec": 24.0,
    "endSec": 31.5,
    "durationSec": 7.5,
    "startFrame": 720,
    "endFrame": 945,
    "durationFrames": 225,
    "modes": [
      "--tutorial",
      "--tilt_shift_macro",
      "--camera_angle",
      "--camera_movement",
      "--camera_zoom",
      "--lens_focus",
      "--smooth_camera",
      "--scroll_pop_up",
      "--cursor_spot",
      "--outline_beam",
      "--touch_mode_effect",
      "--tactile_touch",
      "--highlighted_animated_prismatic_line"
    ],
    "stage": "/inventory",
    "text": "Arahkan fokus langsung ke toolbar katalog dan tombol Tambah Produk asli.",
    "captionText": "Arahkan fokus langsung ke toolbar katalog dan tombol Tambah Produk asli.",
    "cueFrames": {
      "openDrop": 754,
      "lockDrop": 783,
      "click": 836
    },
    "wordTimings": [],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "06",
    "sceneKey": "S06_MacroPopupAndHighlightMatrix",
    "startSec": 31.5,
    "endSec": 38.5,
    "durationSec": 7.0,
    "startFrame": 945,
    "endFrame": 1155,
    "durationFrames": 210,
    "modes": [
      "--highlight-inplace",
      "--highlight-popup",
      "--highlight-annotated",
      "--macro_popup",
      "--pudding_touch",
      "--water_ripple",
      "--back_glow"
    ],
    "stage": "/marketplace/mapping",
    "text": "Zoom sinematik ke kartu detail SKU lengkap dengan efek sentuh fisik.",
    "captionText": "Zoom sinematik ke kartu detail SKU lengkap dengan efek sentuh fisik.",
    "cueFrames": {
      "popup": 1011,
      "tap": 1068,
      "done": 1104
    },
    "wordTimings": [],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "07",
    "sceneKey": "S07_DashboardCinemaAndCuts",
    "startSec": 38.5,
    "endSec": 44.0,
    "durationSec": 5.5,
    "startFrame": 1155,
    "endFrame": 1320,
    "durationFrames": 165,
    "modes": [
      "--cut_scene",
      "--flat_focus",
      "--context",
      "--caption"
    ],
    "stage": "/dashboard",
    "text": "Sinkronkan subtitle otomatis langsung dengan penanda waktu visual.",
    "captionText": "Sinkronkan subtitle otomatis langsung dengan penanda waktu visual.",
    "cueFrames": {
      "tick": 1182,
      "cut": 1239
    },
    "wordTimings": [],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "08",
    "sceneKey": "S08_DaylightNeumorphicNotifications",
    "startSec": 44.0,
    "endSec": 51.0,
    "durationSec": 7.0,
    "startFrame": 1320,
    "endFrame": 1530,
    "durationFrames": 210,
    "modes": [
      "--stacked_notifications",
      "--edge_blur",
      "--bottom_sheet",
      "--morph_button"
    ],
    "stage": "velolynx-light",
    "text": "Render setia mengikuti tema Light Mode dan elevasi asli source code.",
    "captionText": "Render setia mengikuti tema Light Mode dan elevasi asli source code.",
    "cueFrames": {
      "expand": 1348,
      "sheet": 1395,
      "morph": 1440,
      "saved": 1473
    },
    "wordTimings": [],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "09",
    "sceneKey": "S09_NavigationTabsAndDock",
    "startSec": 51.0,
    "endSec": 57.0,
    "durationSec": 6.0,
    "startFrame": 1530,
    "endFrame": 1710,
    "durationFrames": 180,
    "modes": [
      "--glass_tabs",
      "--dock_magnify",
      "--slide_animation",
      "--stacking_content"
    ],
    "stage": "velolynx-light",
    "text": "Tab kaca adaptif, tumpukan produk interaktif, dan dock elastis.",
    "captionText": "Tab kaca adaptif, tumpukan produk interaktif, dan dock elastis.",
    "cueFrames": {
      "tab": 1558,
      "stack": 1599,
      "dock": 1638
    },
    "wordTimings": [],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "10",
    "sceneKey": "S10_CarouselFanAndGlobe",
    "startSec": 57.0,
    "endSec": 63.0,
    "durationSec": 6.0,
    "startFrame": 1710,
    "endFrame": 1890,
    "durationFrames": 180,
    "modes": [
      "--carousel_3d",
      "--arc_fan",
      "--3D_galery_motion",
      "--particle_globe",
      "--border_beam"
    ],
    "stage": "deep-space",
    "text": "Galeri 3D, kipas fitur, dan visualisasi data spasial.",
    "captionText": "Galeri 3D, kipas fitur, dan visualisasi data spasial.",
    "cueFrames": {
      "fan": 1746,
      "orbit": 1797
    },
    "wordTimings": [],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "11",
    "sceneKey": "S11_Mobile3DSwipesAndGpu",
    "startSec": 63.0,
    "endSec": 69.0,
    "durationSec": 6.0,
    "startFrame": 1890,
    "endFrame": 2070,
    "durationFrames": 180,
    "modes": [
      "--portrait",
      "--landscape",
      "--swipe_action",
      "--swipe_use_button",
      "--hardware_gpu",
      "--auto_cleanup",
      "--duration"
    ],
    "stage": "obsidian",
    "text": "Pratinjau mobile WebGL 3D serta render GPU lokal yang efisien.",
    "captionText": "Pratinjau mobile WebGL 3D serta render GPU lokal yang efisien.",
    "cueFrames": {
      "swipe": 1930,
      "tapBtn": 1984
    },
    "wordTimings": [],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "12",
    "sceneKey": "S12_BetaOutroAndCta",
    "startSec": 69.0,
    "endSec": 75.0,
    "durationSec": 6.0,
    "startFrame": 2070,
    "endFrame": 2250,
    "durationFrames": 180,
    "modes": [],
    "stage": "editorial-spotlight",
    "text": "Public Beta v1.0.0-beta terbuka di github.com/velolynx-id/code-to-motion.",
    "captionText": "Public Beta v1.0.0-beta terbuka di github.com/velolynx-id/code-to-motion.",
    "cueFrames": {
      "cards": 2100,
      "press": 2162,
      "confirm": 2193
    },
    "wordTimings": [],
    "file": "audio/director_showcase.wav"
  }
];

export const SCENE_WINDOWS: Record<string, SceneWindowSpec> = {
  "S01_HookAndPrivacy": {
    "id": "01",
    "sceneKey": "S01_HookAndPrivacy",
    "from": 0,
    "durationInFrames": 165,
    "startSec": 0.0,
    "endSec": 5.5,
    "voStartFrame": 0,
    "voEndFrame": 165,
    "modes": [
      "--promo",
      "--promotion",
      "--kinetic_scrim",
      "--data",
      "--mock_data",
      "--privacy_blur",
      "--real_data"
    ],
    "stage": "obsidian",
    "captionText": "Motion video 1:1 langsung dari source code produkmu.",
    "cueFrames": {
      "word": 14,
      "blur": 56
    }
  },
  "S02_AntigravityWorkbench": {
    "id": "02",
    "sceneKey": "S02_AntigravityWorkbench",
    "from": 165,
    "durationInFrames": 180,
    "startSec": 5.5,
    "endSec": 11.5,
    "voStartFrame": 165,
    "voEndFrame": 345,
    "modes": [
      "--session_brain",
      "--preflight_ui_audit",
      "--reuse_skills",
      "--reuse_remotion"
    ],
    "stage": "antigravity-graphite",
    "captionText": "Session Brain merangkum struktur route & mengaudit UI sebelum render.",
    "cueFrames": {
      "brain": 186,
      "skills": 267
    }
  },
  "S03_ExtremeKineticAndDiff": {
    "id": "03",
    "sceneKey": "S03_ExtremeKineticAndDiff",
    "from": 345,
    "durationInFrames": 165,
    "startSec": 11.5,
    "endSec": 17.0,
    "voStartFrame": 345,
    "voEndFrame": 510,
    "modes": [
      "--extream_mode",
      "--regular_mode",
      "--slow_mode",
      "--kinetic_text_fx",
      "--motion_curve"
    ],
    "stage": "editorial-spotlight",
    "captionText": "Pilih tempo ad, regular, atau tutorial sesuai ritme produk.",
    "cueFrames": {
      "scramble": 365,
      "roll": 399,
      "diff": 441
    }
  },
  "S04_ExplainNodesAndCharts": {
    "id": "04",
    "sceneKey": "S04_ExplainNodesAndCharts",
    "from": 510,
    "durationInFrames": 210,
    "startSec": 17.0,
    "endSec": 24.0,
    "voStartFrame": 510,
    "voEndFrame": 720,
    "modes": [
      "--explain",
      "--explainer",
      "--node_animation",
      "--chart_animation",
      "--chart_crosshair",
      "--liquid_card",
      "--number_animation"
    ],
    "stage": "obsidian",
    "captionText": "Visualisasi arsitektur sistem, grafik interaktif, dan angka real-time.",
    "cueFrames": {
      "pulse": 534,
      "crosshair": 579,
      "liquid": 636
    }
  },
  "S05_InventoryMacroToolbarClick": {
    "id": "05",
    "sceneKey": "S05_InventoryMacroToolbarClick",
    "from": 720,
    "durationInFrames": 225,
    "startSec": 24.0,
    "endSec": 31.5,
    "voStartFrame": 720,
    "voEndFrame": 945,
    "modes": [
      "--tutorial",
      "--tilt_shift_macro",
      "--camera_angle",
      "--camera_movement",
      "--camera_zoom",
      "--lens_focus",
      "--smooth_camera",
      "--scroll_pop_up",
      "--cursor_spot",
      "--outline_beam",
      "--touch_mode_effect",
      "--tactile_touch",
      "--highlighted_animated_prismatic_line"
    ],
    "stage": "/inventory",
    "captionText": "Arahkan fokus langsung ke toolbar katalog dan tombol Tambah Produk asli.",
    "cueFrames": {
      "openDrop": 754,
      "lockDrop": 783,
      "click": 836
    }
  },
  "S06_MacroPopupAndHighlightMatrix": {
    "id": "06",
    "sceneKey": "S06_MacroPopupAndHighlightMatrix",
    "from": 945,
    "durationInFrames": 210,
    "startSec": 31.5,
    "endSec": 38.5,
    "voStartFrame": 945,
    "voEndFrame": 1155,
    "modes": [
      "--highlight-inplace",
      "--highlight-popup",
      "--highlight-annotated",
      "--macro_popup",
      "--pudding_touch",
      "--water_ripple",
      "--back_glow"
    ],
    "stage": "/marketplace/mapping",
    "captionText": "Zoom sinematik ke kartu detail SKU lengkap dengan efek sentuh fisik.",
    "cueFrames": {
      "popup": 1011,
      "tap": 1068,
      "done": 1104
    }
  },
  "S07_DashboardCinemaAndCuts": {
    "id": "07",
    "sceneKey": "S07_DashboardCinemaAndCuts",
    "from": 1155,
    "durationInFrames": 165,
    "startSec": 38.5,
    "endSec": 44.0,
    "voStartFrame": 1155,
    "voEndFrame": 1320,
    "modes": [
      "--cut_scene",
      "--flat_focus",
      "--context",
      "--caption"
    ],
    "stage": "/dashboard",
    "captionText": "Sinkronkan subtitle otomatis langsung dengan penanda waktu visual.",
    "cueFrames": {
      "tick": 1182,
      "cut": 1239
    }
  },
  "S08_DaylightNeumorphicNotifications": {
    "id": "08",
    "sceneKey": "S08_DaylightNeumorphicNotifications",
    "from": 1320,
    "durationInFrames": 210,
    "startSec": 44.0,
    "endSec": 51.0,
    "voStartFrame": 1320,
    "voEndFrame": 1530,
    "modes": [
      "--stacked_notifications",
      "--edge_blur",
      "--bottom_sheet",
      "--morph_button"
    ],
    "stage": "velolynx-light",
    "captionText": "Render setia mengikuti tema Light Mode dan elevasi asli source code.",
    "cueFrames": {
      "expand": 1348,
      "sheet": 1395,
      "morph": 1440,
      "saved": 1473
    }
  },
  "S09_NavigationTabsAndDock": {
    "id": "09",
    "sceneKey": "S09_NavigationTabsAndDock",
    "from": 1530,
    "durationInFrames": 180,
    "startSec": 51.0,
    "endSec": 57.0,
    "voStartFrame": 1530,
    "voEndFrame": 1710,
    "modes": [
      "--glass_tabs",
      "--dock_magnify",
      "--slide_animation",
      "--stacking_content"
    ],
    "stage": "velolynx-light",
    "captionText": "Tab kaca adaptif, tumpukan produk interaktif, dan dock elastis.",
    "cueFrames": {
      "tab": 1558,
      "stack": 1599,
      "dock": 1638
    }
  },
  "S10_CarouselFanAndGlobe": {
    "id": "10",
    "sceneKey": "S10_CarouselFanAndGlobe",
    "from": 1710,
    "durationInFrames": 180,
    "startSec": 57.0,
    "endSec": 63.0,
    "voStartFrame": 1710,
    "voEndFrame": 1890,
    "modes": [
      "--carousel_3d",
      "--arc_fan",
      "--3D_galery_motion",
      "--particle_globe",
      "--border_beam"
    ],
    "stage": "deep-space",
    "captionText": "Galeri 3D, kipas fitur, dan visualisasi data spasial.",
    "cueFrames": {
      "fan": 1746,
      "orbit": 1797
    }
  },
  "S11_Mobile3DSwipesAndGpu": {
    "id": "11",
    "sceneKey": "S11_Mobile3DSwipesAndGpu",
    "from": 1890,
    "durationInFrames": 180,
    "startSec": 63.0,
    "endSec": 69.0,
    "voStartFrame": 1890,
    "voEndFrame": 2070,
    "modes": [
      "--portrait",
      "--landscape",
      "--swipe_action",
      "--swipe_use_button",
      "--hardware_gpu",
      "--auto_cleanup",
      "--duration"
    ],
    "stage": "obsidian",
    "captionText": "Pratinjau mobile WebGL 3D serta render GPU lokal yang efisien.",
    "cueFrames": {
      "swipe": 1930,
      "tapBtn": 1984
    }
  },
  "S12_BetaOutroAndCta": {
    "id": "12",
    "sceneKey": "S12_BetaOutroAndCta",
    "from": 2070,
    "durationInFrames": 180,
    "startSec": 69.0,
    "endSec": 75.0,
    "voStartFrame": 2070,
    "voEndFrame": 2250,
    "modes": [],
    "stage": "editorial-spotlight",
    "captionText": "Public Beta v1.0.0-beta terbuka di github.com/velolynx-id/code-to-motion.",
    "cueFrames": {
      "cards": 2100,
      "press": 2162,
      "confirm": 2193
    }
  }
};
