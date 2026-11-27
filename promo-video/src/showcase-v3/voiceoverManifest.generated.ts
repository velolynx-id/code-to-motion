// Auto-generated 1.000x Beat-Locked Studio Audio Manifest
export const MASTER_FPS = 30;
export const MASTER_TOTAL_FRAMES = 3720;
export const MASTER_TOTAL_SEC = 124.0;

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
  cueFrames: Record<string, number>;
}

export const VOICEOVER_CLIPS: VoiceoverSceneClip[] = [
  {
    "id": "01",
    "sceneKey": "S01_HookAndPrivacy",
    "startSec": 0.25,
    "endSec": 7.337,
    "durationSec": 7.087,
    "startFrame": 8,
    "endFrame": 220,
    "durationFrames": 212,
    "modes": [
      "--context",
      "--kinetic_scrim",
      "--data"
    ],
    "stage": "obsidian-grid",
    "text": "Video promo sering beda dari aplikasi aslinya. Rekam layar manual bikin data pelanggan ikut bocor.",
    "cueFrames": {
      "promo": 8,
      "manual": 135,
      "data": 159
    },
    "wordTimings": [
      {
        "word": "Video",
        "startSec": 0.25,
        "endSec": 0.587
      },
      {
        "word": "promo",
        "startSec": 0.587,
        "endSec": 0.973
      },
      {
        "word": "sering",
        "startSec": 0.973,
        "endSec": 1.303
      },
      {
        "word": "beda",
        "startSec": 1.303,
        "endSec": 1.666
      },
      {
        "word": "dari",
        "startSec": 1.666,
        "endSec": 1.905
      },
      {
        "word": "aplikasi",
        "startSec": 1.905,
        "endSec": 2.61
      },
      {
        "word": "aslinya",
        "startSec": 2.61,
        "endSec": 3.337
      },
      {
        "word": "Rekam",
        "startSec": 4.094,
        "endSec": 4.514
      },
      {
        "word": "layar",
        "startSec": 4.514,
        "endSec": 4.81
      },
      {
        "word": "manual",
        "startSec": 4.81,
        "endSec": 5.298
      },
      {
        "word": "bikin",
        "startSec": 5.298,
        "endSec": 5.707
      },
      {
        "word": "data",
        "startSec": 5.707,
        "endSec": 5.957
      },
      {
        "word": "pelanggan",
        "startSec": 5.957,
        "endSec": 6.423
      },
      {
        "word": "ikut",
        "startSec": 6.423,
        "endSec": 6.81
      },
      {
        "word": "bocor",
        "startSec": 6.81,
        "endSec": 7.337
      }
    ],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "02",
    "sceneKey": "S02_AntigravityWorkbench",
    "startSec": 7.637,
    "endSec": 16.048,
    "durationSec": 8.411,
    "startFrame": 229,
    "endFrame": 481,
    "durationFrames": 252,
    "modes": [
      "--preflight_ui_audit",
      "--session_brain",
      "--reuse_skills",
      "--reuse_remotion",
      "--duration"
    ],
    "stage": "antigravity-graphite",
    "text": "Langsung di Antigravity: bug antarmuka langsung ketemu, struktur source code disimpan ringan di Session Brain, skill siap pakai ulang.",
    "cueFrames": {
      "Antigravity": 242,
      "bug": 287,
      "Session": 402,
      "ulang": 456
    },
    "wordTimings": [
      {
        "word": "Langsung",
        "startSec": 7.637,
        "endSec": 8.06
      },
      {
        "word": "di",
        "startSec": 8.06,
        "endSec": 8.173
      },
      {
        "word": "Antigravity",
        "startSec": 8.174,
        "endSec": 9.208
      },
      {
        "word": "bug",
        "startSec": 9.56,
        "endSec": 9.787
      },
      {
        "word": "antarmuka",
        "startSec": 9.787,
        "endSec": 10.412
      },
      {
        "word": "langsung",
        "startSec": 10.412,
        "endSec": 10.81
      },
      {
        "word": "ketemu",
        "startSec": 10.81,
        "endSec": 11.367
      },
      {
        "word": "struktur",
        "startSec": 11.708,
        "endSec": 12.174
      },
      {
        "word": "source",
        "startSec": 12.174,
        "endSec": 12.446
      },
      {
        "word": "code",
        "startSec": 12.446,
        "endSec": 12.662
      },
      {
        "word": "disimpan",
        "startSec": 12.662,
        "endSec": 13.083
      },
      {
        "word": "ringan",
        "startSec": 13.083,
        "endSec": 13.401
      },
      {
        "word": "di",
        "startSec": 13.401,
        "endSec": 13.503
      },
      {
        "word": "Session",
        "startSec": 13.503,
        "endSec": 13.878
      },
      {
        "word": "Brain",
        "startSec": 13.878,
        "endSec": 14.253
      },
      {
        "word": "skill",
        "startSec": 14.537,
        "endSec": 14.867
      },
      {
        "word": "siap",
        "startSec": 14.867,
        "endSec": 15.208
      },
      {
        "word": "pakai",
        "startSec": 15.208,
        "endSec": 15.537
      },
      {
        "word": "ulang",
        "startSec": 15.537,
        "endSec": 16.048
      }
    ],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "03",
    "sceneKey": "S03_ModePromotionExtreme",
    "startSec": 16.388,
    "endSec": 25.671,
    "durationSec": 9.282,
    "startFrame": 492,
    "endFrame": 770,
    "durationFrames": 278,
    "modes": [
      "--promo",
      "--promotion",
      "--extream_mode",
      "--kinetic_text_fx",
      "--outline_beam"
    ],
    "stage": "editorial-spotlight",
    "text": "Butuh iklan cepat? Mode promo dan promotion memacu tempo seratus empat puluh dua BPM dengan teks kinetik dan cahaya rapi di tepi tombol.",
    "cueFrames": {
      "promotion": 570,
      "BPM": 651,
      "kinetik": 681,
      "tepi": 739
    },
    "wordTimings": [
      {
        "word": "Butuh",
        "startSec": 16.388,
        "endSec": 16.72
      },
      {
        "word": "iklan",
        "startSec": 16.72,
        "endSec": 17.14
      },
      {
        "word": "cepat",
        "startSec": 17.14,
        "endSec": 17.492
      },
      {
        "word": "Mode",
        "startSec": 18.249,
        "endSec": 18.613
      },
      {
        "word": "promo",
        "startSec": 18.613,
        "endSec": 18.988
      },
      {
        "word": "dan",
        "startSec": 18.988,
        "endSec": 19.158
      },
      {
        "word": "promotion",
        "startSec": 19.158,
        "endSec": 19.624
      },
      {
        "word": "memacu",
        "startSec": 19.624,
        "endSec": 19.988
      },
      {
        "word": "tempo",
        "startSec": 19.988,
        "endSec": 20.42
      },
      {
        "word": "seratus",
        "startSec": 20.42,
        "endSec": 20.863
      },
      {
        "word": "empat",
        "startSec": 20.863,
        "endSec": 21.215
      },
      {
        "word": "puluh",
        "startSec": 21.215,
        "endSec": 21.476
      },
      {
        "word": "dua",
        "startSec": 21.476,
        "endSec": 21.704
      },
      {
        "word": "BPM",
        "startSec": 21.704,
        "endSec": 22.329
      },
      {
        "word": "dengan",
        "startSec": 22.329,
        "endSec": 22.704
      },
      {
        "word": "teks",
        "startSec": 22.704,
        "endSec": 22.976
      },
      {
        "word": "kinetik",
        "startSec": 22.976,
        "endSec": 23.613
      },
      {
        "word": "dan",
        "startSec": 23.613,
        "endSec": 23.795
      },
      {
        "word": "cahaya",
        "startSec": 23.795,
        "endSec": 24.158
      },
      {
        "word": "rapi",
        "startSec": 24.158,
        "endSec": 24.635
      },
      {
        "word": "di",
        "startSec": 24.635,
        "endSec": 24.783
      },
      {
        "word": "tepi",
        "startSec": 24.783,
        "endSec": 25.079
      },
      {
        "word": "tombol",
        "startSec": 25.079,
        "endSec": 25.67
      }
    ],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "04",
    "sceneKey": "S04_ModeExplainArchitecture",
    "startSec": 25.971,
    "endSec": 35.875,
    "durationSec": 9.904,
    "startFrame": 779,
    "endFrame": 1076,
    "durationFrames": 297,
    "modes": [
      "--explainer",
      "--explain",
      "--regular_mode",
      "--node_animation",
      "--chart_crosshair"
    ],
    "stage": "obsidian-grid",
    "text": "Masuk mode explain di seratus dua puluh BPM. Alur arsitektur, relasi modul, dan grafik telemetri dibedah langsung dari source code.",
    "cueFrames": {
      "explain": 790,
      "arsitektur": 899,
      "grafik": 984
    },
    "wordTimings": [
      {
        "word": "Masuk",
        "startSec": 25.971,
        "endSec": 26.323
      },
      {
        "word": "mode",
        "startSec": 26.323,
        "endSec": 26.55
      },
      {
        "word": "explain",
        "startSec": 26.55,
        "endSec": 27.118
      },
      {
        "word": "di",
        "startSec": 27.118,
        "endSec": 27.221
      },
      {
        "word": "seratus",
        "startSec": 27.221,
        "endSec": 27.789
      },
      {
        "word": "dua",
        "startSec": 27.789,
        "endSec": 28.05
      },
      {
        "word": "puluh",
        "startSec": 28.05,
        "endSec": 28.414
      },
      {
        "word": "BPM",
        "startSec": 28.414,
        "endSec": 29.198
      },
      {
        "word": "Alur",
        "startSec": 29.955,
        "endSec": 30.33
      },
      {
        "word": "arsitektur",
        "startSec": 30.33,
        "endSec": 31.193
      },
      {
        "word": "relasi",
        "startSec": 31.478,
        "endSec": 31.943
      },
      {
        "word": "modul",
        "startSec": 31.943,
        "endSec": 32.489
      },
      {
        "word": "dan",
        "startSec": 32.784,
        "endSec": 32.978
      },
      {
        "word": "grafik",
        "startSec": 32.978,
        "endSec": 33.341
      },
      {
        "word": "telemetri",
        "startSec": 33.341,
        "endSec": 33.887
      },
      {
        "word": "dibedah",
        "startSec": 33.887,
        "endSec": 34.307
      },
      {
        "word": "langsung",
        "startSec": 34.307,
        "endSec": 34.864
      },
      {
        "word": "dari",
        "startSec": 34.864,
        "endSec": 35.148
      },
      {
        "word": "source",
        "startSec": 35.148,
        "endSec": 35.5
      },
      {
        "word": "code",
        "startSec": 35.5,
        "endSec": 35.841
      }
    ],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "05",
    "sceneKey": "S05_ModeTutorialGuided",
    "startSec": 36.175,
    "endSec": 46.845,
    "durationSec": 10.671,
    "startFrame": 1085,
    "endFrame": 1405,
    "durationFrames": 320,
    "modes": [
      "--tutorial",
      "--slow_mode",
      "--scroll_pop_up",
      "--cursor_spot",
      "--caption"
    ],
    "stage": "/inventory",
    "text": "Untuk panduan, mode tutorial melambat ke sembilan puluh enam BPM. Pilihan filter bergulir, kursor klik presisi, lengkap dengan subtitle aktif.",
    "cueFrames": {
      "tutorial": 1123,
      "filter": 1243,
      "kursor": 1269,
      "subtitle": 1358
    },
    "wordTimings": [
      {
        "word": "Untuk",
        "startSec": 36.175,
        "endSec": 36.44
      },
      {
        "word": "panduan",
        "startSec": 36.44,
        "endSec": 37.042
      },
      {
        "word": "mode",
        "startSec": 37.417,
        "endSec": 37.713
      },
      {
        "word": "tutorial",
        "startSec": 37.713,
        "endSec": 38.236
      },
      {
        "word": "melambat",
        "startSec": 38.236,
        "endSec": 38.69
      },
      {
        "word": "ke",
        "startSec": 38.69,
        "endSec": 38.804
      },
      {
        "word": "sembilan",
        "startSec": 38.804,
        "endSec": 39.19
      },
      {
        "word": "puluh",
        "startSec": 39.19,
        "endSec": 39.474
      },
      {
        "word": "enam",
        "startSec": 39.474,
        "endSec": 39.849
      },
      {
        "word": "BPM",
        "startSec": 39.849,
        "endSec": 40.667
      },
      {
        "word": "Pilihan",
        "startSec": 41.424,
        "endSec": 41.913
      },
      {
        "word": "filter",
        "startSec": 41.913,
        "endSec": 42.311
      },
      {
        "word": "bergulir",
        "startSec": 42.311,
        "endSec": 42.924
      },
      {
        "word": "kursor",
        "startSec": 43.231,
        "endSec": 43.583
      },
      {
        "word": "klik",
        "startSec": 43.583,
        "endSec": 43.833
      },
      {
        "word": "presisi",
        "startSec": 43.833,
        "endSec": 44.515
      },
      {
        "word": "lengkap",
        "startSec": 44.822,
        "endSec": 45.277
      },
      {
        "word": "dengan",
        "startSec": 45.277,
        "endSec": 45.606
      },
      {
        "word": "subtitle",
        "startSec": 45.606,
        "endSec": 46.186
      },
      {
        "word": "aktif",
        "startSec": 46.186,
        "endSec": 46.845
      }
    ],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "06",
    "sceneKey": "S06_DeepMacroDashboardCinema",
    "startSec": 47.185,
    "endSec": 56.893,
    "durationSec": 9.707,
    "startFrame": 1416,
    "endFrame": 1707,
    "durationFrames": 291,
    "modes": [
      "--tilt_shift_macro",
      "--lens_focus",
      "--camera_zoom",
      "--smooth_camera",
      "--highlight-inplace",
      "--border_beam",
      "--number_animation",
      "--chart_animation"
    ],
    "stage": "/dashboard (deep-macro)",
    "text": "Kamera tilt-zoom menyelam jauh ke dashboard asli. Fokus lensa mengunci kartu omzet, angka Rupiah, sampai grafik penjualan bergerak serentak.",
    "cueFrames": {
      "tilt-zoom": 1416,
      "dashboard": 1464,
      "omzet": 1567,
      "grafik": 1639
    },
    "wordTimings": [
      {
        "word": "Kamera",
        "startSec": 47.185,
        "endSec": 47.486
      },
      {
        "word": "tilt-zoom",
        "startSec": 47.486,
        "endSec": 47.997
      },
      {
        "word": "menyelam",
        "startSec": 47.997,
        "endSec": 48.372
      },
      {
        "word": "jauh",
        "startSec": 48.372,
        "endSec": 48.792
      },
      {
        "word": "ke",
        "startSec": 48.792,
        "endSec": 48.929
      },
      {
        "word": "dashboard",
        "startSec": 48.929,
        "endSec": 49.565
      },
      {
        "word": "asli",
        "startSec": 49.565,
        "endSec": 50.201
      },
      {
        "word": "Fokus",
        "startSec": 50.963,
        "endSec": 51.474
      },
      {
        "word": "lensa",
        "startSec": 51.474,
        "endSec": 51.838
      },
      {
        "word": "mengunci",
        "startSec": 51.838,
        "endSec": 52.236
      },
      {
        "word": "kartu",
        "startSec": 52.236,
        "endSec": 52.622
      },
      {
        "word": "omzet",
        "startSec": 52.622,
        "endSec": 53.099
      },
      {
        "word": "angka",
        "startSec": 53.451,
        "endSec": 53.747
      },
      {
        "word": "Rupiah",
        "startSec": 53.747,
        "endSec": 54.338
      },
      {
        "word": "sampai",
        "startSec": 54.633,
        "endSec": 55.042
      },
      {
        "word": "grafik",
        "startSec": 55.042,
        "endSec": 55.463
      },
      {
        "word": "penjualan",
        "startSec": 55.463,
        "endSec": 55.951
      },
      {
        "word": "bergerak",
        "startSec": 55.951,
        "endSec": 56.361
      },
      {
        "word": "serentak",
        "startSec": 56.361,
        "endSec": 56.861
      }
    ],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "07",
    "sceneKey": "S07_MultiRouteCameraChoreo",
    "startSec": 57.193,
    "endSec": 65.84,
    "durationSec": 8.647,
    "startFrame": 1716,
    "endFrame": 1975,
    "durationFrames": 259,
    "modes": [
      "--cut_scene",
      "--camera_angle",
      "--camera_movement",
      "--motion_curve",
      "--highlight-annotated",
      "--macro_popup",
      "--highlight-popup"
    ],
    "stage": "/inventory + /mapping",
    "text": "Transisi menyapu mulus lintas halaman. Sudut tiga dimensi berputar menyorot stok kritis dan mengangkat kartu laba ke depan lensa.",
    "cueFrames": {
      "lintas": 1745,
      "stok": 1868,
      "laba": 1920
    },
    "wordTimings": [
      {
        "word": "Transisi",
        "startSec": 57.193,
        "endSec": 57.708
      },
      {
        "word": "menyapu",
        "startSec": 57.708,
        "endSec": 58.163
      },
      {
        "word": "mulus",
        "startSec": 58.163,
        "endSec": 58.674
      },
      {
        "word": "lintas",
        "startSec": 58.674,
        "endSec": 59.14
      },
      {
        "word": "halaman",
        "startSec": 59.14,
        "endSec": 59.89
      },
      {
        "word": "Sudut",
        "startSec": 60.647,
        "endSec": 61.045
      },
      {
        "word": "tiga",
        "startSec": 61.045,
        "endSec": 61.329
      },
      {
        "word": "dimensi",
        "startSec": 61.329,
        "endSec": 61.818
      },
      {
        "word": "berputar",
        "startSec": 61.818,
        "endSec": 62.261
      },
      {
        "word": "menyorot",
        "startSec": 62.261,
        "endSec": 62.613
      },
      {
        "word": "stok",
        "startSec": 62.613,
        "endSec": 62.874
      },
      {
        "word": "kritis",
        "startSec": 62.874,
        "endSec": 63.443
      },
      {
        "word": "dan",
        "startSec": 63.443,
        "endSec": 63.613
      },
      {
        "word": "mengangkat",
        "startSec": 63.613,
        "endSec": 63.999
      },
      {
        "word": "kartu",
        "startSec": 63.999,
        "endSec": 64.34
      },
      {
        "word": "laba",
        "startSec": 64.34,
        "endSec": 64.772
      },
      {
        "word": "ke",
        "startSec": 64.772,
        "endSec": 64.92
      },
      {
        "word": "depan",
        "startSec": 64.92,
        "endSec": 65.261
      },
      {
        "word": "lensa",
        "startSec": 65.261,
        "endSec": 65.84
      }
    ],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "08",
    "sceneKey": "S08_DaylightNeumorphicTouch",
    "startSec": 66.16,
    "endSec": 75.932,
    "durationSec": 9.772,
    "startFrame": 1985,
    "endFrame": 2278,
    "durationFrames": 293,
    "modes": [
      "--touch_mode_effect",
      "--morph_button",
      "--liquid_card"
    ],
    "stage": "daylight-neu",
    "text": "Beralih ke tema terang. Setiap tombol terasa taktil, morph button berpindah status tanpa bias cahaya, ditemani kartu liquid yang dinamis.",
    "cueFrames": {
      "terang": 2004,
      "taktil": 2078,
      "morph": 2087,
      "liquid": 2220
    },
    "wordTimings": [
      {
        "word": "Beralih",
        "startSec": 66.16,
        "endSec": 66.668
      },
      {
        "word": "ke",
        "startSec": 66.668,
        "endSec": 66.815
      },
      {
        "word": "tema",
        "startSec": 66.815,
        "endSec": 67.156
      },
      {
        "word": "terang",
        "startSec": 67.156,
        "endSec": 67.679
      },
      {
        "word": "Setiap",
        "startSec": 68.436,
        "endSec": 68.913
      },
      {
        "word": "tombol",
        "startSec": 68.913,
        "endSec": 69.254
      },
      {
        "word": "terasa",
        "startSec": 69.254,
        "endSec": 69.572
      },
      {
        "word": "taktil",
        "startSec": 69.572,
        "endSec": 70.163
      },
      {
        "word": "morph",
        "startSec": 70.504,
        "endSec": 70.788
      },
      {
        "word": "button",
        "startSec": 70.788,
        "endSec": 71.14
      },
      {
        "word": "berpindah",
        "startSec": 71.14,
        "endSec": 71.572
      },
      {
        "word": "status",
        "startSec": 71.572,
        "endSec": 72.038
      },
      {
        "word": "tanpa",
        "startSec": 72.038,
        "endSec": 72.39
      },
      {
        "word": "bias",
        "startSec": 72.39,
        "endSec": 72.652
      },
      {
        "word": "cahaya",
        "startSec": 72.652,
        "endSec": 73.265
      },
      {
        "word": "ditemani",
        "startSec": 73.549,
        "endSec": 73.992
      },
      {
        "word": "kartu",
        "startSec": 73.993,
        "endSec": 74.368
      },
      {
        "word": "liquid",
        "startSec": 74.368,
        "endSec": 74.913
      },
      {
        "word": "yang",
        "startSec": 74.913,
        "endSec": 75.152
      },
      {
        "word": "dinamis",
        "startSec": 75.152,
        "endSec": 75.932
      }
    ],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "09",
    "sceneKey": "S09_LightNotificationsAndScroll",
    "startSec": 76.212,
    "endSec": 84.949,
    "durationSec": 8.737,
    "startFrame": 2286,
    "endFrame": 2548,
    "durationFrames": 262,
    "modes": [
      "--stacked_notifications",
      "--edge_blur",
      "--slide_animation",
      "--stacking_content"
    ],
    "stage": "daylight-neu",
    "text": "Notifikasi audit mekar berurutan, tepi daftar gulir memburam lembut, sementara tumpukan kartu SKU bergantian maju ke depan fokus.",
    "cueFrames": {
      "Notifikasi": 2286,
      "gulir": 2372,
      "SKU": 2468
    },
    "wordTimings": [
      {
        "word": "Notifikasi",
        "startSec": 76.212,
        "endSec": 76.898
      },
      {
        "word": "audit",
        "startSec": 76.898,
        "endSec": 77.375
      },
      {
        "word": "mekar",
        "startSec": 77.375,
        "endSec": 77.659
      },
      {
        "word": "berurutan",
        "startSec": 77.659,
        "endSec": 78.409
      },
      {
        "word": "tepi",
        "startSec": 78.705,
        "endSec": 79.068
      },
      {
        "word": "daftar",
        "startSec": 79.068,
        "endSec": 79.432
      },
      {
        "word": "gulir",
        "startSec": 79.432,
        "endSec": 79.795
      },
      {
        "word": "memburam",
        "startSec": 79.795,
        "endSec": 80.205
      },
      {
        "word": "lembut",
        "startSec": 80.205,
        "endSec": 80.625
      },
      {
        "word": "sementara",
        "startSec": 80.92,
        "endSec": 81.42
      },
      {
        "word": "tumpukan",
        "startSec": 81.42,
        "endSec": 81.92
      },
      {
        "word": "kartu",
        "startSec": 81.92,
        "endSec": 82.261
      },
      {
        "word": "SKU",
        "startSec": 82.261,
        "endSec": 82.739
      },
      {
        "word": "bergantian",
        "startSec": 82.739,
        "endSec": 83.273
      },
      {
        "word": "maju",
        "startSec": 83.273,
        "endSec": 83.773
      },
      {
        "word": "ke",
        "startSec": 83.773,
        "endSec": 83.92
      },
      {
        "word": "depan",
        "startSec": 83.92,
        "endSec": 84.261
      },
      {
        "word": "fokus",
        "startSec": 84.261,
        "endSec": 84.949
      }
    ],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "10",
    "sceneKey": "S10_CarouselFanAndGlobe",
    "startSec": 85.269,
    "endSec": 93.064,
    "durationSec": 7.794,
    "startFrame": 2558,
    "endFrame": 2792,
    "durationFrames": 234,
    "modes": [
      "--carousel_3d",
      "--arc_fan",
      "--3D_galery_motion",
      "--particle_globe"
    ],
    "stage": "deep-space",
    "text": "Di panggung ruang tiga dimensi, carousel, kipas kartu, dan orbit modul berputar mengelilingi globe partikel di ruang gelap.",
    "cueFrames": {
      "carousel": 2589,
      "kipas": 2619,
      "orbit": 2685,
      "globe": 2728
    },
    "wordTimings": [
      {
        "word": "Di",
        "startSec": 85.269,
        "endSec": 85.343
      },
      {
        "word": "panggung",
        "startSec": 85.343,
        "endSec": 85.752
      },
      {
        "word": "ruang",
        "startSec": 85.752,
        "endSec": 86.002
      },
      {
        "word": "tiga",
        "startSec": 86.002,
        "endSec": 86.309
      },
      {
        "word": "dimensi",
        "startSec": 86.309,
        "endSec": 86.991
      },
      {
        "word": "carousel",
        "startSec": 87.298,
        "endSec": 87.98
      },
      {
        "word": "kipas",
        "startSec": 88.264,
        "endSec": 88.582
      },
      {
        "word": "kartu",
        "startSec": 88.582,
        "endSec": 89.15
      },
      {
        "word": "dan",
        "startSec": 89.502,
        "endSec": 89.684
      },
      {
        "word": "orbit",
        "startSec": 89.684,
        "endSec": 90.093
      },
      {
        "word": "modul",
        "startSec": 90.093,
        "endSec": 90.423
      },
      {
        "word": "berputar",
        "startSec": 90.423,
        "endSec": 90.934
      },
      {
        "word": "mengelilingi",
        "startSec": 90.934,
        "endSec": 91.457
      },
      {
        "word": "globe",
        "startSec": 91.457,
        "endSec": 91.73
      },
      {
        "word": "partikel",
        "startSec": 91.73,
        "endSec": 92.309
      },
      {
        "word": "di",
        "startSec": 92.309,
        "endSec": 92.457
      },
      {
        "word": "ruang",
        "startSec": 92.457,
        "endSec": 92.741
      },
      {
        "word": "gelap",
        "startSec": 92.741,
        "endSec": 93.037
      }
    ],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "11",
    "sceneKey": "S11_NavigationAndMobile3D",
    "startSec": 93.364,
    "endSec": 103.679,
    "durationSec": 10.315,
    "startFrame": 2801,
    "endFrame": 3110,
    "durationFrames": 309,
    "modes": [
      "--portrait",
      "--landscape",
      "--swipe_action",
      "--bottom_sheet",
      "--glass_tabs",
      "--dock_magnify"
    ],
    "stage": "editorial-spotlight",
    "text": "Siap untuk format portrait dan landscape. Tampilan ponsel tiga dimensi lengkap dengan usap layar, bottom sheet, tab kaca, hingga dock adaptif.",
    "cueFrames": {
      "portrait": 2819,
      "ponsel": 2898,
      "sheet": 3005,
      "dock": 3064
    },
    "wordTimings": [
      {
        "word": "Siap",
        "startSec": 93.364,
        "endSec": 93.649
      },
      {
        "word": "untuk",
        "startSec": 93.649,
        "endSec": 93.967
      },
      {
        "word": "format",
        "startSec": 93.967,
        "endSec": 94.331
      },
      {
        "word": "portrait",
        "startSec": 94.331,
        "endSec": 94.819
      },
      {
        "word": "dan",
        "startSec": 94.819,
        "endSec": 95.047
      },
      {
        "word": "landscape",
        "startSec": 95.047,
        "endSec": 95.853
      },
      {
        "word": "Tampilan",
        "startSec": 96.61,
        "endSec": 97.144
      },
      {
        "word": "ponsel",
        "startSec": 97.144,
        "endSec": 97.508
      },
      {
        "word": "tiga",
        "startSec": 97.508,
        "endSec": 97.837
      },
      {
        "word": "dimensi",
        "startSec": 97.837,
        "endSec": 98.281
      },
      {
        "word": "lengkap",
        "startSec": 98.281,
        "endSec": 98.735
      },
      {
        "word": "dengan",
        "startSec": 98.735,
        "endSec": 99.008
      },
      {
        "word": "usap",
        "startSec": 99.008,
        "endSec": 99.383
      },
      {
        "word": "layar",
        "startSec": 99.383,
        "endSec": 99.86
      },
      {
        "word": "bottom",
        "startSec": 100.167,
        "endSec": 100.565
      },
      {
        "word": "sheet",
        "startSec": 100.565,
        "endSec": 100.837
      },
      {
        "word": "tab",
        "startSec": 101.11,
        "endSec": 101.36
      },
      {
        "word": "kaca",
        "startSec": 101.36,
        "endSec": 101.951
      },
      {
        "word": "hingga",
        "startSec": 102.133,
        "endSec": 102.553
      },
      {
        "word": "dock",
        "startSec": 102.553,
        "endSec": 102.815
      },
      {
        "word": "adaptif",
        "startSec": 102.815,
        "endSec": 103.679
      }
    ],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "12",
    "sceneKey": "S12_GpuCleanupAndProTip",
    "startSec": 103.999,
    "endSec": 113.235,
    "durationSec": 9.236,
    "startFrame": 3120,
    "endFrame": 3397,
    "durationFrames": 277,
    "modes": [
      "--hardware_gpu",
      "--auto_cleanup"
    ],
    "stage": "antigravity-graphite",
    "text": "Render lokal memakai akselerasi GPU otomatis serta langsung membersihkan cache. Gunakan model rata kanan agar hasilnya paling tajam.",
    "cueFrames": {
      "GPU": 3173,
      "cache": 3235,
      "kanan": 3320
    },
    "wordTimings": [
      {
        "word": "Render",
        "startSec": 103.999,
        "endSec": 104.258
      },
      {
        "word": "lokal",
        "startSec": 104.258,
        "endSec": 104.644
      },
      {
        "word": "memakai",
        "startSec": 104.644,
        "endSec": 105.064
      },
      {
        "word": "akselerasi",
        "startSec": 105.064,
        "endSec": 105.757
      },
      {
        "word": "GPU",
        "startSec": 105.758,
        "endSec": 106.258
      },
      {
        "word": "otomatis",
        "startSec": 106.258,
        "endSec": 107.03
      },
      {
        "word": "serta",
        "startSec": 107.03,
        "endSec": 107.337
      },
      {
        "word": "langsung",
        "startSec": 107.337,
        "endSec": 107.837
      },
      {
        "word": "membersihkan",
        "startSec": 107.837,
        "endSec": 108.473
      },
      {
        "word": "cache",
        "startSec": 108.473,
        "endSec": 109.019
      },
      {
        "word": "Gunakan",
        "startSec": 109.776,
        "endSec": 110.321
      },
      {
        "word": "model",
        "startSec": 110.321,
        "endSec": 110.662
      },
      {
        "word": "rata",
        "startSec": 110.662,
        "endSec": 110.923
      },
      {
        "word": "kanan",
        "startSec": 110.923,
        "endSec": 111.344
      },
      {
        "word": "agar",
        "startSec": 111.344,
        "endSec": 111.696
      },
      {
        "word": "hasilnya",
        "startSec": 111.696,
        "endSec": 112.208
      },
      {
        "word": "paling",
        "startSec": 112.208,
        "endSec": 112.628
      },
      {
        "word": "tajam",
        "startSec": 112.628,
        "endSec": 113.235
      }
    ],
    "file": "audio/director_showcase.wav"
  },
  {
    "id": "13",
    "sceneKey": "S13_BetaOutroAndCta",
    "startSec": 113.535,
    "endSec": 122.368,
    "durationSec": 8.833,
    "startFrame": 3406,
    "endFrame": 3671,
    "durationFrames": 265,
    "modes": [
      "v1.0-beta",
      "github",
      "open-source"
    ],
    "stage": "obsidian-grid",
    "text": "Code to Motion masih versi Beta dan terbuka untuk kontribusi. Jika bermanfaat, beri bintang di GitHub dan traktir segelas cendol.",
    "cueFrames": {
      "Beta": 3436,
      "GitHub": 3606,
      "cendol": 3641
    },
    "wordTimings": [
      {
        "word": "Code",
        "startSec": 113.535,
        "endSec": 113.658
      },
      {
        "word": "to",
        "startSec": 113.658,
        "endSec": 113.828
      },
      {
        "word": "Motion",
        "startSec": 113.828,
        "endSec": 114.237
      },
      {
        "word": "masih",
        "startSec": 114.237,
        "endSec": 114.544
      },
      {
        "word": "versi",
        "startSec": 114.544,
        "endSec": 114.885
      },
      {
        "word": "Beta",
        "startSec": 114.885,
        "endSec": 115.317
      },
      {
        "word": "dan",
        "startSec": 115.317,
        "endSec": 115.51
      },
      {
        "word": "terbuka",
        "startSec": 115.51,
        "endSec": 116.044
      },
      {
        "word": "untuk",
        "startSec": 116.044,
        "endSec": 116.453
      },
      {
        "word": "kontribusi",
        "startSec": 116.453,
        "endSec": 117.317
      },
      {
        "word": "Jika",
        "startSec": 118.074,
        "endSec": 118.471
      },
      {
        "word": "bermanfaat",
        "startSec": 118.471,
        "endSec": 119.233
      },
      {
        "word": "beri",
        "startSec": 119.54,
        "endSec": 119.755
      },
      {
        "word": "bintang",
        "startSec": 119.755,
        "endSec": 120.187
      },
      {
        "word": "di",
        "startSec": 120.187,
        "endSec": 120.267
      },
      {
        "word": "GitHub",
        "startSec": 120.267,
        "endSec": 120.733
      },
      {
        "word": "dan",
        "startSec": 120.733,
        "endSec": 120.926
      },
      {
        "word": "traktir",
        "startSec": 120.926,
        "endSec": 121.369
      },
      {
        "word": "segelas",
        "startSec": 121.369,
        "endSec": 121.801
      },
      {
        "word": "cendol",
        "startSec": 121.801,
        "endSec": 122.368
      }
    ],
    "file": "audio/director_showcase.wav"
  }
];

export const SCENE_WINDOWS: Record<string, SceneWindowSpec> = {
  "S01_HookAndPrivacy": {
    "id": "01",
    "sceneKey": "S01_HookAndPrivacy",
    "from": 0,
    "durationInFrames": 224,
    "startSec": 0.0,
    "endSec": 7.467,
    "voStartFrame": 8,
    "voEndFrame": 220,
    "modes": [
      "--context",
      "--kinetic_scrim",
      "--data"
    ],
    "stage": "obsidian-grid",
    "cueFrames": {
      "promo": 8,
      "manual": 135,
      "data": 159
    }
  },
  "S02_AntigravityWorkbench": {
    "id": "02",
    "sceneKey": "S02_AntigravityWorkbench",
    "from": 224,
    "durationInFrames": 262,
    "startSec": 7.467,
    "endSec": 16.2,
    "voStartFrame": 229,
    "voEndFrame": 481,
    "modes": [
      "--preflight_ui_audit",
      "--session_brain",
      "--reuse_skills",
      "--reuse_remotion",
      "--duration"
    ],
    "stage": "antigravity-graphite",
    "cueFrames": {
      "Antigravity": 242,
      "bug": 287,
      "Session": 402,
      "ulang": 456
    }
  },
  "S03_ModePromotionExtreme": {
    "id": "03",
    "sceneKey": "S03_ModePromotionExtreme",
    "from": 486,
    "durationInFrames": 288,
    "startSec": 16.2,
    "endSec": 25.8,
    "voStartFrame": 492,
    "voEndFrame": 770,
    "modes": [
      "--promo",
      "--promotion",
      "--extream_mode",
      "--kinetic_text_fx",
      "--outline_beam"
    ],
    "stage": "editorial-spotlight",
    "cueFrames": {
      "promotion": 570,
      "BPM": 651,
      "kinetik": 681,
      "tepi": 739
    }
  },
  "S04_ModeExplainArchitecture": {
    "id": "04",
    "sceneKey": "S04_ModeExplainArchitecture",
    "from": 774,
    "durationInFrames": 306,
    "startSec": 25.8,
    "endSec": 36.0,
    "voStartFrame": 779,
    "voEndFrame": 1076,
    "modes": [
      "--explainer",
      "--explain",
      "--regular_mode",
      "--node_animation",
      "--chart_crosshair"
    ],
    "stage": "obsidian-grid",
    "cueFrames": {
      "explain": 790,
      "arsitektur": 899,
      "grafik": 984
    }
  },
  "S05_ModeTutorialGuided": {
    "id": "05",
    "sceneKey": "S05_ModeTutorialGuided",
    "from": 1080,
    "durationInFrames": 330,
    "startSec": 36.0,
    "endSec": 47.0,
    "voStartFrame": 1085,
    "voEndFrame": 1405,
    "modes": [
      "--tutorial",
      "--slow_mode",
      "--scroll_pop_up",
      "--cursor_spot",
      "--caption"
    ],
    "stage": "/inventory",
    "cueFrames": {
      "tutorial": 1123,
      "filter": 1243,
      "kursor": 1269,
      "subtitle": 1358
    }
  },
  "S06_DeepMacroDashboardCinema": {
    "id": "06",
    "sceneKey": "S06_DeepMacroDashboardCinema",
    "from": 1410,
    "durationInFrames": 301,
    "startSec": 47.0,
    "endSec": 57.033,
    "voStartFrame": 1416,
    "voEndFrame": 1707,
    "modes": [
      "--tilt_shift_macro",
      "--lens_focus",
      "--camera_zoom",
      "--smooth_camera",
      "--highlight-inplace",
      "--border_beam",
      "--number_animation",
      "--chart_animation"
    ],
    "stage": "/dashboard (deep-macro)",
    "cueFrames": {
      "tilt-zoom": 1416,
      "dashboard": 1464,
      "omzet": 1567,
      "grafik": 1639
    }
  },
  "S07_MultiRouteCameraChoreo": {
    "id": "07",
    "sceneKey": "S07_MultiRouteCameraChoreo",
    "from": 1711,
    "durationInFrames": 269,
    "startSec": 57.033,
    "endSec": 66.0,
    "voStartFrame": 1716,
    "voEndFrame": 1975,
    "modes": [
      "--cut_scene",
      "--camera_angle",
      "--camera_movement",
      "--motion_curve",
      "--highlight-annotated",
      "--macro_popup",
      "--highlight-popup"
    ],
    "stage": "/inventory + /mapping",
    "cueFrames": {
      "lintas": 1745,
      "stok": 1868,
      "laba": 1920
    }
  },
  "S08_DaylightNeumorphicTouch": {
    "id": "08",
    "sceneKey": "S08_DaylightNeumorphicTouch",
    "from": 1980,
    "durationInFrames": 302,
    "startSec": 66.0,
    "endSec": 76.067,
    "voStartFrame": 1985,
    "voEndFrame": 2278,
    "modes": [
      "--touch_mode_effect",
      "--morph_button",
      "--liquid_card"
    ],
    "stage": "daylight-neu",
    "cueFrames": {
      "terang": 2004,
      "taktil": 2078,
      "morph": 2087,
      "liquid": 2220
    }
  },
  "S09_LightNotificationsAndScroll": {
    "id": "09",
    "sceneKey": "S09_LightNotificationsAndScroll",
    "from": 2282,
    "durationInFrames": 271,
    "startSec": 76.067,
    "endSec": 85.1,
    "voStartFrame": 2286,
    "voEndFrame": 2548,
    "modes": [
      "--stacked_notifications",
      "--edge_blur",
      "--slide_animation",
      "--stacking_content"
    ],
    "stage": "daylight-neu",
    "cueFrames": {
      "Notifikasi": 2286,
      "gulir": 2372,
      "SKU": 2468
    }
  },
  "S10_CarouselFanAndGlobe": {
    "id": "10",
    "sceneKey": "S10_CarouselFanAndGlobe",
    "from": 2553,
    "durationInFrames": 243,
    "startSec": 85.1,
    "endSec": 93.2,
    "voStartFrame": 2558,
    "voEndFrame": 2792,
    "modes": [
      "--carousel_3d",
      "--arc_fan",
      "--3D_galery_motion",
      "--particle_globe"
    ],
    "stage": "deep-space",
    "cueFrames": {
      "carousel": 2589,
      "kipas": 2619,
      "orbit": 2685,
      "globe": 2728
    }
  },
  "S11_NavigationAndMobile3D": {
    "id": "11",
    "sceneKey": "S11_NavigationAndMobile3D",
    "from": 2796,
    "durationInFrames": 319,
    "startSec": 93.2,
    "endSec": 103.833,
    "voStartFrame": 2801,
    "voEndFrame": 3110,
    "modes": [
      "--portrait",
      "--landscape",
      "--swipe_action",
      "--bottom_sheet",
      "--glass_tabs",
      "--dock_magnify"
    ],
    "stage": "editorial-spotlight",
    "cueFrames": {
      "portrait": 2819,
      "ponsel": 2898,
      "sheet": 3005,
      "dock": 3064
    }
  },
  "S12_GpuCleanupAndProTip": {
    "id": "12",
    "sceneKey": "S12_GpuCleanupAndProTip",
    "from": 3115,
    "durationInFrames": 286,
    "startSec": 103.833,
    "endSec": 113.367,
    "voStartFrame": 3120,
    "voEndFrame": 3397,
    "modes": [
      "--hardware_gpu",
      "--auto_cleanup"
    ],
    "stage": "antigravity-graphite",
    "cueFrames": {
      "GPU": 3173,
      "cache": 3235,
      "kanan": 3320
    }
  },
  "S13_BetaOutroAndCta": {
    "id": "13",
    "sceneKey": "S13_BetaOutroAndCta",
    "from": 3401,
    "durationInFrames": 319,
    "startSec": 113.367,
    "endSec": 124.0,
    "voStartFrame": 3406,
    "voEndFrame": 3671,
    "modes": [
      "v1.0-beta",
      "github",
      "open-source"
    ],
    "stage": "obsidian-grid",
    "cueFrames": {
      "Beta": 3436,
      "GitHub": 3606,
      "cendol": 3641
    }
  }
};
