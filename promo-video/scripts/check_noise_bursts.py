# /// script
# dependencies = ["numpy", "scipy"]
# ///
"""Usage: uv run scripts/check_noise_bursts.py <mix.wav>  -- >5 kHz energy in the three former burst windows plus the loudest 160 ms high-band window of the whole mix."""
import sys, wave
import numpy as np
from scipy import signal
with wave.open(sys.argv[1]) as w:
    sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), dtype="<i2").reshape(-1, 2).mean(axis=1) / 32768.0
b, a = signal.butter(4, 5000 / (sr / 2), btype="high"); hf = signal.filtfilt(b, a, x)
def d(s): return 20 * np.log10(np.sqrt((s ** 2).mean()) + 1e-9)
print("High band >5 kHz in the old burst windows (was about -19 dB):")
for t0, t1 in [(3.00, 3.16), (9.71, 9.87), (36.33, 36.49)]:
    print(f"  {t0:5.2f}-{t1:5.2f}s: {d(hf[int(t0*sr):int(t1*sr)]):6.1f} dB")
# worst 160 ms high-band window anywhere in the mix
win = int(0.16 * sr); e = np.sqrt(np.convolve(hf ** 2, np.ones(win) / win, mode="valid"))
i = int(e.argmax()); print(f"Loudest 160 ms high-band window in whole mix: {20*np.log10(e[i]):.1f} dB at {i/sr:.2f}s")
print(f"Peak {d(np.array([np.abs(x).max()])):.1f} dBFS, DC {x.mean():+.5f}")
