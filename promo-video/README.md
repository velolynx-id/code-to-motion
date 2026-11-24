# code-to-motion promo (landscape, 45 detik, Bahasa Indonesia)

Video promosi skill `code-to-motion`, dibuat dengan skill itu sendiri dari UI Velolynx Mobile ERP (data sintetis, alias "Brand Partner").

Flag yang dipakai: `--promo --context --landscape --duration=45s`, dengan demo semua mode lain di dalam adegan.

| Adegan | Frame | Fitur yang didemokan |
| :--- | :--- | :--- |
| S01 Hook | 170 | `steadicam-float` + `dutch-low`, terminal, `back_glow` |
| S02 Mode Cerita | 218 | `--promo` / `--explainer` / `--tutorial`, `--scroll_pop_up`, rack `f4.0 ke f1.8`, `dolly-push`, prismatic line |
| S03 Sorotan | 218 | `--highlight-inplace`, `--highlight-popup`, `--highlight-annotated` |
| S04 Kamera | 218 | `--camera_angle`, `--camera_movement=frog-to-front`, `--camera_zoom=medium-punch`, `--motion_curve=expo-snap`, `--lens_focus=rack(f1.4->f8)` |
| S05 Format | 218 | `IPhone3DMockup` WebGL, `--landscape` ke `--portrait`, `pudding_touch` + `water_ripple` |
| S06 Audio | 218 | `--caption` (SyncedCaptionOverlay), timeline narasi/musik/SFX dari WAV asli, budget `--duration` |
| S07 Render + CTA | 198 | `render_director.py` GPU lokal vs GitHub Actions, outro |

## Render ulang

```powershell
uv run ..\skills\code-to-motion\scripts\audio_studio.py build --storyboard storyboard.json --output-wav public/audio/promo_master.wav --output-manifest src/audioManifest.ts --cache-dir audio-cache --reuse-cached
uv run scripts/waveforms.py
node scripts/stills.mjs 40,222,462,602,792,1012,1302 0.5
uv run ..\skills\code-to-motion\scripts\render_director.py render --project-dir . --composition CodeToMotionPromoLandscape --output out/code-to-motion-promo-landscape-45s.mp4 --mode auto
```
