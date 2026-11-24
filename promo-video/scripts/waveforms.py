# /// script
# requires-python = ">=3.10"
# dependencies = ["numpy", "scipy"]
# ///
"""Extract real per-clip VO waveform peaks + the sidechain music gain curve for the Audio Studio scene."""
import json, wave
from pathlib import Path
import numpy as np
from scipy import signal

root = Path(__file__).resolve().parent.parent
sb = json.loads((root / "storyboard.json").read_text(encoding="utf-8"))
voice = sb["voice"]
SR = 44100
clips = []
activity = np.zeros(int(sb["totalSec"] * 100))  # 10 ms resolution
for sc in sb["scenes"]:
    with wave.open(str(root / "audio-cache" / f"{voice}_{sc['id']}.wav"), "rb") as w:
        x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64) / 32767.0
    x = signal.resample_poly(x, 147, 80)
    idx = np.where(np.abs(x) > 0.010)[0]
    x = x[max(0, idx[0] - int(0.025 * SR)): idx[-1] + int(0.065 * SR)]
    n = 56
    seg = np.array_split(np.abs(x), n)
    peaks = np.array([s.max() if s.size else 0 for s in seg])
    peaks = (peaks / max(1e-6, peaks.max())).round(3).tolist()
    dur = x.size / SR
    clips.append({"id": sc["id"], "startSec": sc["startSec"], "durationSec": round(dur, 3), "peaks": peaks})
    a = int(max(0, sc["startSec"] - 0.15) * 100); b = int((sc["startSec"] + dur + 0.22) * 100)
    activity[a:b] = 1.0
win = 14
smooth = np.convolve(activity, np.ones(win) / win, mode="same")
gain = (sb.get("musicGain", 0.3) - sb.get("duckGain", 0.16) * np.clip(smooth, 0, 1))
music = gain[::25].round(3).tolist()  # 250 ms steps
out = {"totalSec": sb["totalSec"], "clips": clips, "musicGain": music, "musicStepSec": 0.25,
       "sfx": [{"type": c.get("type", "click"), "sec": c["sec"]} for c in sb.get("sfxCues", [])] + [{"type": "whoosh", "sec": t} for t in sb.get("transitions", [])]}
(root / "src" / "data" / "waveforms.json").write_text(json.dumps(out), encoding="utf-8")
print("clips", [(c["id"], c["durationSec"]) for c in clips])
