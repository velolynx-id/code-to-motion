// Auto-generated 1.000x Beat-Locked Studio Audio Manifest
export const MASTER_FPS = 30;
export const MASTER_TOTAL_FRAMES = 2261;
export const MASTER_TOTAL_SEC = 75.367;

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
    "startSec": 0.28,
    "endSec": 6.46,
    "durationSec": 6.18,
    "startFrame": 8,
    "endFrame": 194,
    "durationFrames": 186,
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
    "text": "Ubah source code produkmu langsung jadi video motion satu banding satu, aman tanpa bocor data.",
    "captionText": "",
    "cueFrames": {
      "source": 18,
      "aman": 150,
      "word": 12,
      "blur": 50
    },
    "wordTimings": [],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "02",
    "sceneKey": "S02_AntigravityWorkbench",
    "startSec": 6.74,
    "endSec": 13.564,
    "durationSec": 6.824,
    "startFrame": 202,
    "endFrame": 407,
    "durationFrames": 205,
    "modes": [
      "--session_brain",
      "--preflight_ui_audit",
      "--reuse_skills",
      "--reuse_remotion"
    ],
    "stage": "antigravity-graphite",
    "text": "Di Antigravity, struktur aplikasi dipetakan otomatis dan celah tampilan dicek sebelum mulai render.",
    "captionText": "",
    "cueFrames": {
      "Antigravity": 208,
      "struktur": 235,
      "celah": 320,
      "brain": 214,
      "skills": 284
    },
    "wordTimings": [],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "03",
    "sceneKey": "S03_ExtremeKineticAndDiff",
    "startSec": 13.864,
    "endSec": 18.945,
    "durationSec": 5.081,
    "startFrame": 416,
    "endFrame": 568,
    "durationFrames": 152,
    "modes": [
      "--extream_mode",
      "--regular_mode",
      "--slow_mode",
      "--kinetic_text_fx",
      "--motion_curve"
    ],
    "stage": "editorial-spotlight",
    "text": "Atur ritme dari pelan sampai cepat dengan animasi angka dan transisi teks yang tajam.",
    "captionText": "",
    "cueFrames": {
      "ritme": 425,
      "animasi": 491,
      "tajam": 557,
      "scramble": 426,
      "roll": 457,
      "diff": 492
    },
    "wordTimings": [],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "04",
    "sceneKey": "S04_ExplainNodesAndCharts",
    "startSec": 19.225,
    "endSec": 24.924,
    "durationSec": 5.699,
    "startFrame": 577,
    "endFrame": 748,
    "durationFrames": 171,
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
    "text": "Jelaskan alur sistem, grafik pergerakan omzet, dan metrik keuangan secara visual.",
    "captionText": "",
    "cueFrames": {
      "alur": 596,
      "grafik": 623,
      "keuangan": 699,
      "pulse": 590,
      "crosshair": 629,
      "liquid": 668
    },
    "wordTimings": [],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "05",
    "sceneKey": "S05_InventoryMacroToolbarClick",
    "startSec": 25.224,
    "endSec": 30.755,
    "durationSec": 5.53,
    "startFrame": 757,
    "endFrame": 923,
    "durationFrames": 166,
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
    "text": "Kamera fokus mendekat ke toolbar asli, memilih gudang lalu menekan tombol tambah produk.",
    "captionText": "",
    "cueFrames": {
      "toolbar": 804,
      "memilih": 831,
      "menekan": 868,
      "openDrop": 778,
      "lockDrop": 802,
      "click": 839
    },
    "wordTimings": [],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "06",
    "sceneKey": "S06_MacroPopupAndHighlightMatrix",
    "startSec": 31.055,
    "endSec": 36.705,
    "durationSec": 5.65,
    "startFrame": 932,
    "endFrame": 1101,
    "durationFrames": 169,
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
    "text": "Sorot detail varian SKU lewat kartu fokus tiga dimensi dengan efek sentuh responsif.",
    "captionText": "",
    "cueFrames": {
      "varian": 958,
      "kartu": 992,
      "sentuh": 1067,
      "popup": 975,
      "tap": 1015,
      "done": 1044
    },
    "wordTimings": [],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "07",
    "sceneKey": "S07_DashboardCinemaAndCuts",
    "startSec": 37.005,
    "endSec": 42.707,
    "durationSec": 5.702,
    "startFrame": 1110,
    "endFrame": 1281,
    "durationFrames": 171,
    "modes": [
      "--cut_scene",
      "--flat_focus",
      "--context",
      "--kinetic_scrim"
    ],
    "stage": "/dashboard",
    "text": "Tampilkan seluruh dashboard secara utuh dengan judul konteks yang tegas tanpa tumpukan subtitle.",
    "captionText": "",
    "cueFrames": {
      "dashboard": 1142,
      "konteks": 1204,
      "tick": 1126,
      "cut": 1171
    },
    "wordTimings": [],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "08",
    "sceneKey": "S08_DaylightNeumorphicNotifications",
    "startSec": 43.007,
    "endSec": 49.888,
    "durationSec": 6.881,
    "startFrame": 1290,
    "endFrame": 1497,
    "durationFrames": 207,
    "modes": [
      "--context",
      "--stacked_notifications",
      "--edge_blur",
      "--bottom_sheet",
      "--morph_button"
    ],
    "stage": "velolynx-light",
    "text": "Mode terang tampil bersih dengan garis tepi tegas, bayangan berlapis, dan panel simpan interaktif.",
    "captionText": "",
    "cueFrames": {
      "terang": 1301,
      "bayangan": 1398,
      "simpan": 1459,
      "expand": 1307,
      "sheet": 1345,
      "morph": 1377,
      "saved": 1403
    },
    "wordTimings": [],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "09",
    "sceneKey": "S09_NavigationTabsAndDock",
    "startSec": 50.188,
    "endSec": 55.353,
    "durationSec": 5.166,
    "startFrame": 1506,
    "endFrame": 1661,
    "durationFrames": 155,
    "modes": [
      "--context",
      "--glass_tabs",
      "--dock_magnify",
      "--slide_animation",
      "--stacking_content"
    ],
    "stage": "velolynx-light",
    "text": "Pindah antar tab gudang, susun kartu stok, dan gerakkan dock bawah dengan mulus.",
    "captionText": "",
    "cueFrames": {
      "tab": 1523,
      "kartu": 1566,
      "dock": 1588,
      "stack": 1557
    },
    "wordTimings": [],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "10",
    "sceneKey": "S10_CarouselFanAndGlobe",
    "startSec": 55.653,
    "endSec": 61.944,
    "durationSec": 6.29,
    "startFrame": 1670,
    "endFrame": 1858,
    "durationFrames": 188,
    "modes": [
      "--carousel_3d",
      "--arc_fan",
      "--3D_galery_motion",
      "--particle_globe",
      "--border_beam"
    ],
    "stage": "deep-space",
    "text": "Hidupkan presentasi fitur lewat karusel ruang tiga dimensi dan sorotan garis tepi presisi.",
    "captionText": "",
    "cueFrames": {
      "karusel": 1737,
      "tiga": 1766,
      "tepi": 1831,
      "fan": 1692,
      "orbit": 1734
    },
    "wordTimings": [],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "11",
    "sceneKey": "S11_Mobile3DSwipesAndGpu",
    "startSec": 62.244,
    "endSec": 68.368,
    "durationSec": 6.124,
    "startFrame": 1867,
    "endFrame": 2051,
    "durationFrames": 184,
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
    "text": "Uji tampilan mobile tiga dimensi di rasio vertikal maupun lanskap lewat akselerasi GPU lokal.",
    "captionText": "",
    "cueFrames": {
      "mobile": 1893,
      "rasio": 1938,
      "lokal": 2039,
      "swipe": 1892,
      "tapBtn": 1937
    },
    "wordTimings": [],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "12",
    "sceneKey": "S12_BetaOutroAndCta",
    "startSec": 68.668,
    "endSec": 73.897,
    "durationSec": 5.229,
    "startFrame": 2060,
    "endFrame": 2217,
    "durationFrames": 157,
    "modes": [],
    "stage": "editorial-spotlight",
    "text": "Coba gratis di GitHub Velolynx, salin promptnya, dan wujudkan video produkmu sekarang.",
    "captionText": "",
    "cueFrames": {
      "GitHub": 2087,
      "salin": 2118,
      "sekarang": 2201,
      "cards": 2079,
      "press": 2129,
      "confirm": 2155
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
    "durationInFrames": 198,
    "startSec": 0.0,
    "endSec": 6.6,
    "voStartFrame": 8,
    "voEndFrame": 194,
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
    "captionText": "",
    "cueFrames": {
      "source": 18,
      "aman": 150,
      "word": 12,
      "blur": 50
    }
  },
  "S02_AntigravityWorkbench": {
    "id": "02",
    "sceneKey": "S02_AntigravityWorkbench",
    "from": 198,
    "durationInFrames": 213,
    "startSec": 6.6,
    "endSec": 13.7,
    "voStartFrame": 202,
    "voEndFrame": 407,
    "modes": [
      "--session_brain",
      "--preflight_ui_audit",
      "--reuse_skills",
      "--reuse_remotion"
    ],
    "stage": "antigravity-graphite",
    "captionText": "",
    "cueFrames": {
      "Antigravity": 208,
      "struktur": 235,
      "celah": 320,
      "brain": 214,
      "skills": 284
    }
  },
  "S03_ExtremeKineticAndDiff": {
    "id": "03",
    "sceneKey": "S03_ExtremeKineticAndDiff",
    "from": 411,
    "durationInFrames": 161,
    "startSec": 13.7,
    "endSec": 19.067,
    "voStartFrame": 416,
    "voEndFrame": 568,
    "modes": [
      "--extream_mode",
      "--regular_mode",
      "--slow_mode",
      "--kinetic_text_fx",
      "--motion_curve"
    ],
    "stage": "editorial-spotlight",
    "captionText": "",
    "cueFrames": {
      "ritme": 425,
      "animasi": 491,
      "tajam": 557,
      "scramble": 426,
      "roll": 457,
      "diff": 492
    }
  },
  "S04_ExplainNodesAndCharts": {
    "id": "04",
    "sceneKey": "S04_ExplainNodesAndCharts",
    "from": 572,
    "durationInFrames": 180,
    "startSec": 19.067,
    "endSec": 25.067,
    "voStartFrame": 577,
    "voEndFrame": 748,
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
    "captionText": "",
    "cueFrames": {
      "alur": 596,
      "grafik": 623,
      "keuangan": 699,
      "pulse": 590,
      "crosshair": 629,
      "liquid": 668
    }
  },
  "S05_InventoryMacroToolbarClick": {
    "id": "05",
    "sceneKey": "S05_InventoryMacroToolbarClick",
    "from": 752,
    "durationInFrames": 175,
    "startSec": 25.067,
    "endSec": 30.9,
    "voStartFrame": 757,
    "voEndFrame": 923,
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
    "captionText": "",
    "cueFrames": {
      "toolbar": 804,
      "memilih": 831,
      "menekan": 868,
      "openDrop": 778,
      "lockDrop": 802,
      "click": 839
    }
  },
  "S06_MacroPopupAndHighlightMatrix": {
    "id": "06",
    "sceneKey": "S06_MacroPopupAndHighlightMatrix",
    "from": 927,
    "durationInFrames": 178,
    "startSec": 30.9,
    "endSec": 36.833,
    "voStartFrame": 932,
    "voEndFrame": 1101,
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
    "captionText": "",
    "cueFrames": {
      "varian": 958,
      "kartu": 992,
      "sentuh": 1067,
      "popup": 975,
      "tap": 1015,
      "done": 1044
    }
  },
  "S07_DashboardCinemaAndCuts": {
    "id": "07",
    "sceneKey": "S07_DashboardCinemaAndCuts",
    "from": 1105,
    "durationInFrames": 180,
    "startSec": 36.833,
    "endSec": 42.833,
    "voStartFrame": 1110,
    "voEndFrame": 1281,
    "modes": [
      "--cut_scene",
      "--flat_focus",
      "--context",
      "--kinetic_scrim"
    ],
    "stage": "/dashboard",
    "captionText": "",
    "cueFrames": {
      "dashboard": 1142,
      "konteks": 1204,
      "tick": 1126,
      "cut": 1171
    }
  },
  "S08_DaylightNeumorphicNotifications": {
    "id": "08",
    "sceneKey": "S08_DaylightNeumorphicNotifications",
    "from": 1285,
    "durationInFrames": 216,
    "startSec": 42.833,
    "endSec": 50.033,
    "voStartFrame": 1290,
    "voEndFrame": 1497,
    "modes": [
      "--context",
      "--stacked_notifications",
      "--edge_blur",
      "--bottom_sheet",
      "--morph_button"
    ],
    "stage": "velolynx-light",
    "captionText": "",
    "cueFrames": {
      "terang": 1301,
      "bayangan": 1398,
      "simpan": 1459,
      "expand": 1307,
      "sheet": 1345,
      "morph": 1377,
      "saved": 1403
    }
  },
  "S09_NavigationTabsAndDock": {
    "id": "09",
    "sceneKey": "S09_NavigationTabsAndDock",
    "from": 1501,
    "durationInFrames": 164,
    "startSec": 50.033,
    "endSec": 55.5,
    "voStartFrame": 1506,
    "voEndFrame": 1661,
    "modes": [
      "--context",
      "--glass_tabs",
      "--dock_magnify",
      "--slide_animation",
      "--stacking_content"
    ],
    "stage": "velolynx-light",
    "captionText": "",
    "cueFrames": {
      "tab": 1523,
      "kartu": 1566,
      "dock": 1588,
      "stack": 1557
    }
  },
  "S10_CarouselFanAndGlobe": {
    "id": "10",
    "sceneKey": "S10_CarouselFanAndGlobe",
    "from": 1665,
    "durationInFrames": 197,
    "startSec": 55.5,
    "endSec": 62.067,
    "voStartFrame": 1670,
    "voEndFrame": 1858,
    "modes": [
      "--carousel_3d",
      "--arc_fan",
      "--3D_galery_motion",
      "--particle_globe",
      "--border_beam"
    ],
    "stage": "deep-space",
    "captionText": "",
    "cueFrames": {
      "karusel": 1737,
      "tiga": 1766,
      "tepi": 1831,
      "fan": 1692,
      "orbit": 1734
    }
  },
  "S11_Mobile3DSwipesAndGpu": {
    "id": "11",
    "sceneKey": "S11_Mobile3DSwipesAndGpu",
    "from": 1862,
    "durationInFrames": 193,
    "startSec": 62.067,
    "endSec": 68.5,
    "voStartFrame": 1867,
    "voEndFrame": 2051,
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
    "captionText": "",
    "cueFrames": {
      "mobile": 1893,
      "rasio": 1938,
      "lokal": 2039,
      "swipe": 1892,
      "tapBtn": 1937
    }
  },
  "S12_BetaOutroAndCta": {
    "id": "12",
    "sceneKey": "S12_BetaOutroAndCta",
    "from": 2055,
    "durationInFrames": 206,
    "startSec": 68.5,
    "endSec": 75.367,
    "voStartFrame": 2060,
    "voEndFrame": 2217,
    "modes": [],
    "stage": "editorial-spotlight",
    "captionText": "",
    "cueFrames": {
      "GitHub": 2087,
      "salin": 2118,
      "sekarang": 2201,
      "cards": 2079,
      "press": 2129,
      "confirm": 2155
    }
  }
};
