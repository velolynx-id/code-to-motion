# /// script
# dependencies = ["numpy", "scipy"]
# ///
"""Usage: uv run scripts/check_tts_cache.py .  (run from promo-video) -- lists which cached TTS clips are raw PCM and which still wrap a WAV+C2PA payload, then measures >5 kHz energy at each affected clip tail in public/audio/promo_master.wav."""
import sys, struct, json, wave
from pathlib import Path
import numpy as np
from scipy import signal

root = Path(sys.argv[1])
sb = json.loads((root / "storyboard.json").read_text(encoding="utf-8"))
starts = {s["id"]: s["startSec"] for s in sb["scenes"]}
bad = {}
for p in sorted((root / "audio-cache").glob("*.wav")) + sorted((root / "audition").glob("*.wav")):
    raw = p.read_bytes()[44:]  # payload exactly as returned by the API
    if raw[:4] != b"RIFF":
        print(f"{p.name}: raw PCM ({len(raw)} bytes = {len(raw)/48000:.2f}s)")
        continue
    pos, chunks = 12, []
    while pos + 8 <= len(raw):
        cid, size = raw[pos:pos + 4], struct.unpack("<I", raw[pos + 4:pos + 8])[0]
        chunks.append((cid.decode("latin1"), size))
        pos += 8 + size + (size & 1)
    fmt = next(i for i, c in enumerate(chunks) if c[0] == "fmt ")
    sr = struct.unpack("<I", raw[24:28])[0]
    data = next(s for c, s in chunks if c == "data")
    extra = len(raw) - data
    print(f"{p.name}: WAV container sr={sr} chunks={chunks} | non-audio bytes={extra} = {extra/2/sr*1000:.0f} ms of garbage decoded as PCM")
    if p.parent.name == "audio-cache":
        bad[p.stem.split("_")[1]] = (data / 2 / sr, extra / 2 / sr)

# Locate those garbage bursts inside the final master mix
with wave.open(str(root / "public/audio/promo_master.wav"), "rb") as w:
    sr = w.getframerate()
    x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).reshape(-1, 2).mean(axis=1) / 32768.0
b, a = signal.butter(4, 5000 / (sr / 2), btype="high")
hf = signal.filtfilt(b, a, x)
def hf_db(t0, t1):
    s = hf[int(t0 * sr): int(t1 * sr)]
    return 20 * np.log10(np.sqrt((s ** 2).mean()) + 1e-9)
print("\nHigh-band (>5 kHz) energy in the master mix, speech body vs clip tail:")
for sid, (speech, garbage) in sorted(bad.items()):
    st = starts[sid]
    print(f"  S{sid}: speech {hf_db(st + 0.5, st + speech - 0.3):6.1f} dB | garbage tail {st + speech:5.2f}-{st + speech + garbage:5.2f}s {hf_db(st + speech, st + speech + garbage):6.1f} dB")
for sid in sorted(set(starts) - set(bad)):
    st = starts[sid]
    print(f"  S{sid} (clean): speech {hf_db(st + 0.5, st + 2.0):6.1f} dB")
