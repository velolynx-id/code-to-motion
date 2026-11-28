// Auto-generated 1.000x Beat-Locked Studio Audio Manifest
export const MASTER_FPS = 30;
export const MASTER_TOTAL_FRAMES = 2352;
export const MASTER_TOTAL_SEC = 78.4;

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
    "endSec": 6.115,
    "durationSec": 5.835,
    "startFrame": 8,
    "endFrame": 183,
    "durationFrames": 175,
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
    "text": "Turn your real product source code directly into one-to-one motion videos, safely with privacy masking.",
    "captionText": "",
    "cueFrames": {
      "source": 47,
      "privacy": 156,
      "word": 12,
      "blur": 50
    },
    "wordTimings": [],
    "file": "audio/director_showcase_en.wav"
  },
  {
    "id": "02",
    "sceneKey": "S02_AntigravityWorkbench",
    "startSec": 6.395,
    "endSec": 12.053,
    "durationSec": 5.658,
    "startFrame": 192,
    "endFrame": 362,
    "durationFrames": 170,
    "modes": [
      "--session_brain",
      "--preflight_ui_audit",
      "--reuse_skills",
      "--reuse_remotion"
    ],
    "stage": "antigravity-graphite",
    "text": "Inside Antigravity, your route structure is cached fast while visual bugs get caught before rendering.",
    "captionText": "",
    "cueFrames": {
      "Antigravity": 204,
      "cached": 265,
      "visual": 295,
      "brain": 203,
      "skills": 273
    },
    "wordTimings": [],
    "file": "audio/director_showcase_en.wav"
  },
  {
    "id": "03",
    "sceneKey": "S03_ExtremeKineticAndDiff",
    "startSec": 12.353,
    "endSec": 18.692,
    "durationSec": 6.34,
    "startFrame": 371,
    "endFrame": 561,
    "durationFrames": 190,
    "modes": [
      "--extream_mode",
      "--regular_mode",
      "--slow_mode",
      "--kinetic_text_fx",
      "--motion_curve"
    ],
    "stage": "editorial-spotlight",
    "text": "Dial your pacing from calm walkthroughs to punchy promos with crisp number and text transitions.",
    "captionText": "",
    "cueFrames": {
      "pacing": 391,
      "number": 506,
      "transitions": 537,
      "scramble": 381,
      "roll": 412,
      "diff": 447
    },
    "wordTimings": [],
    "file": "audio/director_showcase_en.wav"
  },
  {
    "id": "04",
    "sceneKey": "S04_ExplainNodesAndCharts",
    "startSec": 18.972,
    "endSec": 24.81,
    "durationSec": 5.837,
    "startFrame": 569,
    "endFrame": 744,
    "durationFrames": 175,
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
    "text": "Map out system architecture, interactive revenue charts, and live financial metrics with clarity.",
    "captionText": "",
    "cueFrames": {
      "architecture": 596,
      "charts": 657,
      "financial": 688,
      "pulse": 583,
      "crosshair": 622,
      "liquid": 661
    },
    "wordTimings": [],
    "file": "audio/director_showcase_en.wav"
  },
  {
    "id": "05",
    "sceneKey": "S05_InventoryMacroToolbarClick",
    "startSec": 25.11,
    "endSec": 30.757,
    "durationSec": 5.647,
    "startFrame": 753,
    "endFrame": 923,
    "durationFrames": 170,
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
    "text": "Push the macro camera right onto your real toolbar, filtering warehouses and clicking add product.",
    "captionText": "",
    "cueFrames": {
      "toolbar": 828,
      "filtering": 843,
      "clicking": 887,
      "openDrop": 774,
      "lockDrop": 798,
      "click": 835
    },
    "wordTimings": [],
    "file": "audio/director_showcase_en.wav"
  },
  {
    "id": "06",
    "sceneKey": "S06_MacroPopupAndHighlightMatrix",
    "startSec": 31.057,
    "endSec": 38.224,
    "durationSec": 7.167,
    "startFrame": 932,
    "endFrame": 1147,
    "durationFrames": 215,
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
    "text": "Spotlight SKU variant details in an elevated three-dimensional focus card with tactile press physics.",
    "captionText": "",
    "cueFrames": {
      "variant": 962,
      "card": 1079,
      "tactile": 1100,
      "popup": 975,
      "tap": 1015,
      "done": 1044
    },
    "wordTimings": [],
    "file": "audio/director_showcase_en.wav"
  },
  {
    "id": "07",
    "sceneKey": "S07_DashboardCinemaAndCuts",
    "startSec": 38.524,
    "endSec": 44.016,
    "durationSec": 5.492,
    "startFrame": 1156,
    "endFrame": 1320,
    "durationFrames": 164,
    "modes": [
      "--cut_scene",
      "--flat_focus",
      "--context",
      "--kinetic_scrim"
    ],
    "stage": "/dashboard",
    "text": "Frame the full live dashboard with bold context headlines instead of cluttered bottom subtitles.",
    "captionText": "",
    "cueFrames": {
      "dashboard": 1190,
      "context": 1224,
      "tick": 1172,
      "cut": 1217
    },
    "wordTimings": [],
    "file": "audio/director_showcase_en.wav"
  },
  {
    "id": "08",
    "sceneKey": "S08_DaylightNeumorphicNotifications",
    "startSec": 44.316,
    "endSec": 50.92,
    "durationSec": 6.604,
    "startFrame": 1329,
    "endFrame": 1528,
    "durationFrames": 199,
    "modes": [
      "--context",
      "--stacked_notifications",
      "--edge_blur",
      "--bottom_sheet",
      "--morph_button"
    ],
    "stage": "velolynx-light",
    "text": "Light mode stays razor sharp with defined borders, layered elevation shadows, and interactive sheets.",
    "captionText": "",
    "cueFrames": {
      "borders": 1412,
      "shadows": 1465,
      "sheets": 1514,
      "expand": 1347,
      "sheet": 1385,
      "morph": 1417,
      "saved": 1443
    },
    "wordTimings": [],
    "file": "audio/director_showcase_en.wav"
  },
  {
    "id": "09",
    "sceneKey": "S09_NavigationTabsAndDock",
    "startSec": 51.22,
    "endSec": 57.983,
    "durationSec": 6.764,
    "startFrame": 1537,
    "endFrame": 1740,
    "durationFrames": 203,
    "modes": [
      "--context",
      "--glass_tabs",
      "--dock_magnify",
      "--slide_animation",
      "--stacking_content"
    ],
    "stage": "velolynx-light",
    "text": "Glide across glass navigation tabs, fan out product stacks, and magnify the bottom dock smoothly.",
    "captionText": "",
    "cueFrames": {
      "tabs": 1600,
      "stacks": 1646,
      "dock": 1619,
      "tab": 1554,
      "stack": 1588
    },
    "wordTimings": [],
    "file": "audio/director_showcase_en.wav"
  },
  {
    "id": "10",
    "sceneKey": "S10_CarouselFanAndGlobe",
    "startSec": 58.283,
    "endSec": 64.35,
    "durationSec": 6.066,
    "startFrame": 1749,
    "endFrame": 1930,
    "durationFrames": 181,
    "modes": [
      "--carousel_3d",
      "--arc_fan",
      "--3D_galery_motion",
      "--particle_globe",
      "--border_beam"
    ],
    "stage": "deep-space",
    "text": "Bring product ecosystems to life with spatial three-dimensional carousels and clean perimeter beams.",
    "captionText": "",
    "cueFrames": {
      "carousels": 1865,
      "perimeter": 1901,
      "fan": 1771,
      "orbit": 1813
    },
    "wordTimings": [],
    "file": "audio/director_showcase_en.wav"
  },
  {
    "id": "11",
    "sceneKey": "S11_Mobile3DSwipesAndGpu",
    "startSec": 64.65,
    "endSec": 71.203,
    "durationSec": 6.553,
    "startFrame": 1939,
    "endFrame": 2136,
    "durationFrames": 197,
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
    "text": "Preview vertical and widescreen three-dimensional mobile flows powered by fast local GPU acceleration.",
    "captionText": "",
    "cueFrames": {
      "mobile": 2036,
      "widescreen": 1980,
      "local": 2092,
      "swipe": 1965,
      "tapBtn": 2010
    },
    "wordTimings": [],
    "file": "audio/director_showcase_en.wav"
  },
  {
    "id": "12",
    "sceneKey": "S12_BetaOutroAndCta",
    "startSec": 71.503,
    "endSec": 76.933,
    "durationSec": 5.43,
    "startFrame": 2145,
    "endFrame": 2308,
    "durationFrames": 163,
    "modes": [],
    "stage": "editorial-spotlight",
    "text": "Try it free on Velolynx GitHub, copy the prompt, and ship your product video today.",
    "captionText": "",
    "cueFrames": {
      "GitHub": 2192,
      "copy": 2208,
      "today": 2296,
      "cards": 2164,
      "press": 2214,
      "confirm": 2240
    },
    "wordTimings": [],
    "file": "audio/director_showcase_en.wav"
  }
];

export const SCENE_WINDOWS: Record<string, SceneWindowSpec> = {
  "S01_HookAndPrivacy": {
    "id": "01",
    "sceneKey": "S01_HookAndPrivacy",
    "from": 0,
    "durationInFrames": 187,
    "startSec": 0.0,
    "endSec": 6.233,
    "voStartFrame": 8,
    "voEndFrame": 183,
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
      "source": 47,
      "privacy": 156,
      "word": 12,
      "blur": 50
    }
  },
  "S02_AntigravityWorkbench": {
    "id": "02",
    "sceneKey": "S02_AntigravityWorkbench",
    "from": 187,
    "durationInFrames": 179,
    "startSec": 6.233,
    "endSec": 12.2,
    "voStartFrame": 192,
    "voEndFrame": 362,
    "modes": [
      "--session_brain",
      "--preflight_ui_audit",
      "--reuse_skills",
      "--reuse_remotion"
    ],
    "stage": "antigravity-graphite",
    "captionText": "",
    "cueFrames": {
      "Antigravity": 204,
      "cached": 265,
      "visual": 295,
      "brain": 203,
      "skills": 273
    }
  },
  "S03_ExtremeKineticAndDiff": {
    "id": "03",
    "sceneKey": "S03_ExtremeKineticAndDiff",
    "from": 366,
    "durationInFrames": 199,
    "startSec": 12.2,
    "endSec": 18.833,
    "voStartFrame": 371,
    "voEndFrame": 561,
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
      "pacing": 391,
      "number": 506,
      "transitions": 537,
      "scramble": 381,
      "roll": 412,
      "diff": 447
    }
  },
  "S04_ExplainNodesAndCharts": {
    "id": "04",
    "sceneKey": "S04_ExplainNodesAndCharts",
    "from": 565,
    "durationInFrames": 183,
    "startSec": 18.833,
    "endSec": 24.933,
    "voStartFrame": 569,
    "voEndFrame": 744,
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
      "architecture": 596,
      "charts": 657,
      "financial": 688,
      "pulse": 583,
      "crosshair": 622,
      "liquid": 661
    }
  },
  "S05_InventoryMacroToolbarClick": {
    "id": "05",
    "sceneKey": "S05_InventoryMacroToolbarClick",
    "from": 748,
    "durationInFrames": 179,
    "startSec": 24.933,
    "endSec": 30.9,
    "voStartFrame": 753,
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
      "toolbar": 828,
      "filtering": 843,
      "clicking": 887,
      "openDrop": 774,
      "lockDrop": 798,
      "click": 835
    }
  },
  "S06_MacroPopupAndHighlightMatrix": {
    "id": "06",
    "sceneKey": "S06_MacroPopupAndHighlightMatrix",
    "from": 927,
    "durationInFrames": 224,
    "startSec": 30.9,
    "endSec": 38.367,
    "voStartFrame": 932,
    "voEndFrame": 1147,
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
      "variant": 962,
      "card": 1079,
      "tactile": 1100,
      "popup": 975,
      "tap": 1015,
      "done": 1044
    }
  },
  "S07_DashboardCinemaAndCuts": {
    "id": "07",
    "sceneKey": "S07_DashboardCinemaAndCuts",
    "from": 1151,
    "durationInFrames": 174,
    "startSec": 38.367,
    "endSec": 44.167,
    "voStartFrame": 1156,
    "voEndFrame": 1320,
    "modes": [
      "--cut_scene",
      "--flat_focus",
      "--context",
      "--kinetic_scrim"
    ],
    "stage": "/dashboard",
    "captionText": "",
    "cueFrames": {
      "dashboard": 1190,
      "context": 1224,
      "tick": 1172,
      "cut": 1217
    }
  },
  "S08_DaylightNeumorphicNotifications": {
    "id": "08",
    "sceneKey": "S08_DaylightNeumorphicNotifications",
    "from": 1325,
    "durationInFrames": 207,
    "startSec": 44.167,
    "endSec": 51.067,
    "voStartFrame": 1329,
    "voEndFrame": 1528,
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
      "borders": 1412,
      "shadows": 1465,
      "sheets": 1514,
      "expand": 1347,
      "sheet": 1385,
      "morph": 1417,
      "saved": 1443
    }
  },
  "S09_NavigationTabsAndDock": {
    "id": "09",
    "sceneKey": "S09_NavigationTabsAndDock",
    "from": 1532,
    "durationInFrames": 212,
    "startSec": 51.067,
    "endSec": 58.133,
    "voStartFrame": 1537,
    "voEndFrame": 1740,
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
      "tabs": 1600,
      "stacks": 1646,
      "dock": 1619,
      "tab": 1554,
      "stack": 1588
    }
  },
  "S10_CarouselFanAndGlobe": {
    "id": "10",
    "sceneKey": "S10_CarouselFanAndGlobe",
    "from": 1744,
    "durationInFrames": 191,
    "startSec": 58.133,
    "endSec": 64.5,
    "voStartFrame": 1749,
    "voEndFrame": 1930,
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
      "carousels": 1865,
      "perimeter": 1901,
      "fan": 1771,
      "orbit": 1813
    }
  },
  "S11_Mobile3DSwipesAndGpu": {
    "id": "11",
    "sceneKey": "S11_Mobile3DSwipesAndGpu",
    "from": 1935,
    "durationInFrames": 205,
    "startSec": 64.5,
    "endSec": 71.333,
    "voStartFrame": 1939,
    "voEndFrame": 2136,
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
      "mobile": 2036,
      "widescreen": 1980,
      "local": 2092,
      "swipe": 1965,
      "tapBtn": 2010
    }
  },
  "S12_BetaOutroAndCta": {
    "id": "12",
    "sceneKey": "S12_BetaOutroAndCta",
    "from": 2140,
    "durationInFrames": 212,
    "startSec": 71.333,
    "endSec": 78.4,
    "voStartFrame": 2145,
    "voEndFrame": 2308,
    "modes": [],
    "stage": "editorial-spotlight",
    "captionText": "",
    "cueFrames": {
      "GitHub": 2192,
      "copy": 2208,
      "today": 2296,
      "cards": 2164,
      "press": 2214,
      "confirm": 2240
    }
  }
};
