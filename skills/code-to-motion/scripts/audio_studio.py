# /// script
# requires-python = ">=3.10"
# dependencies = [
#   "numpy>=1.26.0",
#   "scipy>=1.11.0",
#   "requests>=2.31.0",
# ]
# ///
"""
Cinematic Studio Audio & Media Verification CLI for Product Motion Videos.

Subcommands:
  audition  Sample multiple Gemini Flash TTS voices on one line (1.000x natural speed).
  build     Synthesize all storyboard beats via Gemini TTS, enforce 1.000x headroom,
            level vocal RMS, generate procedural ambient score + sidechain + UI SFX,
            and write a 44.1 kHz Stereo WAV master + Remotion manifest (.ts or .json).
  probe     Locate ffprobe/ffmpeg (PATH or Remotion compositor bundle), verify encoded
            MP4 streams/durations, and extract decoded proof PNG frames.
"""

from __future__ import annotations

import argparse
import base64
import io
import json
import math
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
import wave
from pathlib import Path
from typing import Any

import numpy as np
import requests
from scipy import signal

SR = 44100
GEMINI_SR = 24000
MIN_REQUEST_INTERVAL_SEC = 2.2
DEFAULT_MODELS = [
    "gemini-3.1-flash-tts-preview",
    "gemini-3.8-flash-tts",
    "gemini-2.5-flash-preview-tts",
]
LOCK_PATH = Path(tempfile.gettempdir()) / "cinematic_motion_gemini_tts.lock"


def decode_tts_payload(payload: bytes, mime_type: str = "") -> tuple[np.ndarray, int]:
    """Returns mono float PCM and its sample rate from a Gemini TTS inline audio payload.

    Gemini TTS answers either with raw little-endian 16-bit PCM
    (mimeType "audio/L16;codec=pcm;rate=24000") or, depending on the model that serves
    the request, with a complete RIFF/WAVE file carrying a trailing C2PA provenance chunk.
    Only the WAVE "data" chunk is audio: decoding the whole file as raw PCM turns the
    44-byte header into a click and the ~7.7 KB C2PA manifest into ~160 ms of full-scale
    digital noise at the end of every voiceover line.
    """
    if payload[:4] == b"RIFF" and payload[8:12] == b"WAVE":
        with wave.open(io.BytesIO(payload), "rb") as wf:
            if wf.getsampwidth() != 2:
                raise RuntimeError(f"Unsupported TTS WAV sample width: {wf.getsampwidth() * 8}-bit")
            sr = wf.getframerate()
            channels = wf.getnchannels()
            frames = wf.readframes(wf.getnframes())
        pcm = np.frombuffer(frames, dtype="<i2").astype(np.float64) / 32767.0
        if channels > 1:
            pcm = pcm.reshape(-1, channels).mean(axis=1)
        return pcm, sr

    mime = mime_type.lower()
    if mime and "l16" not in mime and "pcm" not in mime:
        raise RuntimeError(f"Unsupported TTS audio mimeType: {mime_type}")
    rate = re.search(r"rate=(\d+)", mime)
    sr = int(rate.group(1)) if rate else GEMINI_SR
    usable = len(payload) - (len(payload) % 2)
    pcm = np.frombuffer(payload[:usable], dtype="<i2").astype(np.float64) / 32767.0
    return pcm, sr


def resample_to_master(pcm: np.ndarray, sr: int) -> np.ndarray:
    """Polyphase-resamples a clip from its native rate to the 44.1 kHz master (1.000x speed)."""
    if sr == SR:
        return pcm
    g = math.gcd(SR, sr)
    return signal.resample_poly(pcm, SR // g, sr // g)


def write_mono_wav(path: Path, pcm: np.ndarray, sr: int) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes((np.clip(pcm, -1.0, 1.0) * 32767.0).astype("<i2").tobytes())


class RateLimitError(RuntimeError):
    """Raised when Gemini TTS API returns HTTP 429 rate/quota exhaustion."""


def load_api_key() -> str:
    for env_name in ("GEMINI_API_KEY", "GOOGLE_API_KEY"):
        val = os.environ.get(env_name, "").strip()
        if val:
            return val

    search_files = [
        Path.home() / ".env",
        Path.cwd() / ".env",
        Path.cwd() / ".env.local",
        Path.cwd() / "video-marketing" / ".env",
        Path.cwd() / "video-marketing" / ".env.local",
    ]
    for p in search_files:
        if not p.exists():
            continue
        for line in p.read_text(encoding="utf-8", errors="ignore").splitlines():
            s = line.strip()
            if not s or s.startswith("#") or "=" not in s:
                continue
            k, v = s.split("=", 1)
            k = k.strip()
            v = v.strip().strip('"').strip("'")
            if k in ("GEMINI_API_KEY", "GOOGLE_API_KEY") and v:
                return v
    raise RuntimeError(
        "GEMINI_API_KEY / GOOGLE_API_KEY not found in environment variables or ~/.env"
    )


def acquire_rate_limit_slot(min_interval: float = MIN_REQUEST_INTERVAL_SEC) -> None:
    """Cross-process polite file-lock throttler using monotonic elapsed time."""
    LOCK_PATH.parent.mkdir(parents=True, exist_ok=True)
    while True:
        try:
            fd = os.open(str(LOCK_PATH), os.O_CREAT | os.O_EXCL | os.O_WRONLY)
            try:
                now_mono = time.monotonic()
                os.write(fd, f"{now_mono:.6f}".encode("ascii"))
            finally:
                os.close(fd)
            break
        except FileExistsError:
            try:
                age = time.time() - LOCK_PATH.stat().st_mtime
                if age > 30.0:
                    LOCK_PATH.unlink(missing_ok=True)
                    continue
            except OSError:
                pass
            time.sleep(0.15)

    stamp_file = LOCK_PATH.with_suffix(".last")
    if stamp_file.exists():
        try:
            prev_mono = float(stamp_file.read_text(encoding="ascii").strip())
            elapsed = time.monotonic() - prev_mono
            if elapsed < min_interval:
                time.sleep(min_interval - elapsed)
        except (ValueError, OSError):
            pass


def release_rate_limit_slot() -> None:
    stamp_file = LOCK_PATH.with_suffix(".last")
    try:
        stamp_file.write_text(f"{time.monotonic():.6f}", encoding="ascii")
    except OSError:
        pass
    LOCK_PATH.unlink(missing_ok=True)


def synthesize_gemini_clip(
    api_key: str,
    text: str,
    voice: str,
    director_prompt: str,
    out_wav_raw: Path,
    models: list[str] | None = None,
) -> np.ndarray:
    """Synthesizes a Gemini TTS clip, caches its clean native-rate PCM, and returns it at 44.1k (1.000x)."""
    active_models = models or DEFAULT_MODELS
    full_prompt = director_prompt.rstrip() + "\n\n" + text.strip()
    payload = {
        "contents": [{"parts": [{"text": full_prompt}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {
                "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}
            },
        },
    }

    last_error = ""
    for model in active_models:
        url = (
            f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
        )
        for attempt in range(1, 5):
            acquire_rate_limit_slot()
            try:
                resp = requests.post(
                    url,
                    params={"key": api_key},
                    json=payload,
                    timeout=90,
                )
            finally:
                release_rate_limit_slot()

            if resp.status_code == 200:
                data = resp.json()
                candidates = data.get("candidates", [])
                if not candidates:
                    raise RuntimeError(
                        f"Empty candidates from {url}: {json.dumps(data)[:400]}"
                    )
                parts = candidates[0].get("content", {}).get("parts", [])
                inline = next(
                    (
                        p["inlineData"]
                        for p in parts
                        if "inlineData" in p and p["inlineData"].get("data")
                    ),
                    None,
                )
                if not inline:
                    raise RuntimeError(
                        f"No inline audio data from {url}: {json.dumps(data)[:400]}"
                    )
                pcm, src_sr = decode_tts_payload(
                    base64.b64decode(inline["data"]), str(inline.get("mimeType", ""))
                )
                write_mono_wav(out_wav_raw, pcm, src_sr)
                return resample_to_master(pcm, src_sr)

            body_snippet = resp.text[:400]
            if resp.status_code == 429:
                lower = body_snippet.lower()
                if "perday" in lower or "per day" in lower or "limit: 0" in lower:
                    print(
                        f"[rate-limit] {model} daily quota reached, switching fallback model...",
                        file=sys.stderr,
                    )
                    last_error = f"HTTP 429 from {url} (limit={MIN_REQUEST_INTERVAL_SEC}s): {body_snippet}"
                    break
                wait = min(20, 4 * attempt)
                print(
                    f"[retry {attempt}/4] {model} HTTP 429, waiting {wait}s...",
                    file=sys.stderr,
                )
                time.sleep(wait)
                last_error = body_snippet
                continue

            if resp.status_code >= 500:
                wait = min(20, 4 * attempt)
                print(
                    f"[retry {attempt}/4] {model} HTTP {resp.status_code}, waiting {wait}s...",
                    file=sys.stderr,
                )
                time.sleep(wait)
                last_error = f"HTTP {resp.status_code}: {body_snippet}"
                continue

            raise RuntimeError(
                f"Gemini TTS failed ({url}, interval={MIN_REQUEST_INTERVAL_SEC}s): "
                f"HTTP {resp.status_code} | {body_snippet}"
            )

    raise RateLimitError(
        f"All Gemini TTS models exhausted (interval={MIN_REQUEST_INTERVAL_SEC}s): {last_error}"
    )


def load_cached_44k(cache_wav: Path) -> np.ndarray:
    """Loads a cached TTS clip at 44.1k, healing caches that still wrap a whole WAV+C2PA payload."""
    with wave.open(str(cache_wav), "rb") as wf:
        sr = wf.getframerate()
        raw = wf.readframes(wf.getnframes())
    if raw[:4] == b"RIFF":
        pcm, sr = decode_tts_payload(raw)
        write_mono_wav(cache_wav, pcm, sr)
        print(f"  healed cache {cache_wav.name}: stripped WAV header + C2PA chunk", file=sys.stderr)
    else:
        pcm = np.frombuffer(raw, dtype="<i2").astype(np.float64) / 32767.0
    return resample_to_master(pcm, sr)


def trim_and_polish_vocal(sig: np.ndarray, thresh: float = 0.010) -> np.ndarray:
    """Applies clean 85 Hz HPF, silence trim, 15 ms edge fades, and uniform RMS leveling."""
    b, a = signal.butter(2, 85.0 / (SR / 2.0), btype="high")
    sig = signal.lfilter(b, a, sig)

    idx = np.where(np.abs(sig) > thresh)[0]
    if idx.size == 0:
        return sig
    s = max(0, int(idx[0]) - int(0.025 * SR))
    e = min(sig.size, int(idx[-1]) + int(0.065 * SR))
    clip = sig[s:e].copy()

    fade_n = min(int(0.015 * SR), clip.size // 4)
    if fade_n > 0:
        clip[:fade_n] *= np.linspace(0.0, 1.0, fade_n)
        clip[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)

    rms = float(np.sqrt(np.mean(clip**2)) + 1e-9)
    target_rms = 0.175
    clip = clip * (target_rms / rms)
    pk = float(np.max(np.abs(clip)))
    if pk > 0.89:
        clip = clip * (0.89 / pk)
    return clip


def generate_music_and_sfx(storyboard: dict[str, Any]) -> tuple[np.ndarray, np.ndarray, np.ndarray, np.ndarray]:
    total_sec = float(storyboard["totalSec"])
    total_samples = int(SR * total_sec)
    bpm = float(storyboard.get("bpm", 118.0))
    chords = storyboard.get(
        "chords",
        [
            [220.0, 277.18, 329.63, 415.30],
            [246.94, 311.13, 369.99, 493.88],
            [164.81, 246.94, 329.63, 415.30],
            [207.65, 246.94, 329.63, 493.88],
        ],
    )
    beat_sec = 60.0 / bpm
    bar_sec = beat_sec * 4.0

    pad_l = np.zeros(total_samples, dtype=np.float64)
    pad_r = np.zeros(total_samples, dtype=np.float64)

    n_bars = int(np.ceil(total_sec / bar_sec))
    for b_idx in range(n_bars):
        s_i = int(b_idx * bar_sec * SR)
        e_i = min(total_samples, int((b_idx + 1) * bar_sec * SR))
        if s_i >= total_samples:
            break
        lt = np.arange(e_i - s_i, dtype=np.float64) / SR
        env = np.minimum(lt / 0.16, 1.0) * np.minimum(((e_i - s_i) / SR - lt) / 0.22, 1.0)
        chord = chords[b_idx % len(chords)]
        seg_l = np.zeros_like(lt)
        seg_r = np.zeros_like(lt)
        for ci, f in enumerate(chord):
            det = 1.0022 if ci % 2 == 0 else 0.9978
            seg_l += 0.14 * np.sin(2 * np.pi * f * lt) + 0.04 * np.sin(2 * np.pi * f * 2 * lt)
            seg_r += 0.14 * np.sin(2 * np.pi * f * det * lt) + 0.04 * np.sin(2 * np.pi * f * 2 * det * lt)
        root = float(chord[0]) / 2.0
        beat_phase = lt % beat_sec
        # 10 ms attack ramp: an instant jump on a sub-150 Hz sine thumps audibly on every beat.
        bass_pulse = 0.55 + 0.45 * np.exp(-beat_phase * 6.0) * np.minimum(beat_phase / 0.010, 1.0)
        bass = 0.20 * np.sin(2 * np.pi * root * lt) * bass_pulse
        pad_l[s_i:e_i] += (seg_l + bass) * env
        pad_r[s_i:e_i] += (seg_r + bass) * env

    eighth = beat_sec / 2.0
    arp_notes = storyboard.get(
        "arpNotes",
        [554.37, 659.25, 830.61, 659.25, 493.88, 659.25, 739.99, 659.25],
    )
    pluck_stop = max(0.0, total_sec - 2.8)
    n_steps = int(total_sec / eighth)
    for k in range(n_steps):
        if k * eighth > pluck_stop:
            break
        s_i = int(k * eighth * SR)
        e_i = min(total_samples, s_i + int(0.16 * SR))
        lt = np.arange(e_i - s_i, dtype=np.float64) / SR
        freq = float(arp_notes[k % len(arp_notes)])
        pluck = 0.075 * np.sin(2 * np.pi * freq * lt) * np.exp(-lt * 22.0)
        pan_l = 0.65 if k % 2 == 0 else 0.35
        pad_l[s_i:e_i] += pluck * pan_l
        pad_r[s_i:e_i] += pluck * (1.0 - pan_l)

    b_lp, a_lp = signal.butter(2, 3200.0 / (SR / 2.0), btype="low")
    pad_l = signal.lfilter(b_lp, a_lp, pad_l)
    pad_r = signal.lfilter(b_lp, a_lp, pad_r)

    sfx_l = np.zeros(total_samples, dtype=np.float64)
    sfx_r = np.zeros(total_samples, dtype=np.float64)

    def add_whoosh(sec: float, dur: float = 0.42, gain: float = 0.26) -> None:
        s_i = max(0, int((sec - dur * 0.5) * SR))
        e_i = min(total_samples, s_i + int(dur * SR))
        if e_i <= s_i:
            return
        lt = np.arange(e_i - s_i, dtype=np.float64) / SR
        rng = np.random.default_rng(int(sec * 1000))
        noise = rng.standard_normal(e_i - s_i)
        b_bp, a_bp = signal.butter(2, [220.0 / (SR / 2.0), 1900.0 / (SR / 2.0)], btype="band")
        filt = signal.lfilter(b_bp, a_bp, noise)
        env = np.sin(np.pi * lt / dur) ** 1.6
        sfx_l[s_i:e_i] += filt * env * gain
        sfx_r[s_i:e_i] += filt * env * gain

    def add_chime(sec: float, freqs: list[float], gain: float = 0.22) -> None:
        s_i = int(sec * SR)
        e_i = min(total_samples, s_i + int(0.36 * SR))
        if e_i <= s_i:
            return
        lt = np.arange(e_i - s_i, dtype=np.float64) / SR
        sig = np.zeros_like(lt)
        for fi, f in enumerate(freqs):
            delay = fi * 0.055
            mask = lt >= delay
            dlt = np.maximum(0.0, lt - delay)
            sig += mask * np.sin(2 * np.pi * float(f) * dlt) * np.exp(-dlt * 13.0)
        sfx_l[s_i:e_i] += sig * gain
        sfx_r[s_i:e_i] += sig * gain

    def add_click(sec: float, gain: float = 0.22) -> None:
        s_i = int(sec * SR)
        e_i = min(total_samples, s_i + int(0.045 * SR))
        if e_i <= s_i:
            return
        lt = np.arange(e_i - s_i, dtype=np.float64) / SR
        sig = np.sin(2 * np.pi * 1650.0 * lt) * np.exp(-lt * 120.0)
        sfx_l[s_i:e_i] += sig * gain
        sfx_r[s_i:e_i] += sig * gain

    for ts in storyboard.get("transitions", []):
        add_whoosh(float(ts))

    for cue in storyboard.get("sfxCues", []):
        ctype = cue.get("type", "click")
        sec = float(cue["sec"])
        gain = float(cue.get("gain", 0.22))
        if ctype == "chime":
            freqs = cue.get("freqs", [880.0, 1318.5])
            add_chime(sec, freqs, gain)
        elif ctype == "whoosh":
            add_whoosh(sec, float(cue.get("dur", 0.38)), gain)
        else:
            add_click(sec, gain)

    return pad_l, pad_r, sfx_l, sfx_r


def find_ffmpeg_tools() -> tuple[str, str]:
    ffprobe_path = shutil.which("ffprobe")
    ffmpeg_path = shutil.which("ffmpeg")
    if ffprobe_path and ffmpeg_path:
        return ffprobe_path, ffmpeg_path

    candidates: list[Path] = []
    for root in (Path.cwd(), Path.cwd() / "video-marketing"):
        nm = root / "node_modules" / "@remotion"
        if nm.exists():
            for sub in nm.iterdir():
                if sub.is_dir() and sub.name.startswith("compositor-"):
                    candidates.append(sub)

    for folder in candidates:
        fp = folder / ("ffprobe.exe" if os.name == "nt" else "ffprobe")
        fm = folder / ("ffmpeg.exe" if os.name == "nt" else "ffmpeg")
        if fp.exists() and fm.exists():
            return str(fp), str(fm)

    raise RuntimeError(
        "Could not locate ffprobe/ffmpeg on PATH or inside node_modules/@remotion/compositor-*"
    )


def cmd_audition(args: argparse.Namespace) -> None:
    api_key = load_api_key()
    out_dir = Path(args.output_dir).resolve()
    out_dir.mkdir(parents=True, exist_ok=True)
    voices = [v.strip() for v in args.voices.split(",") if v.strip()]
    results = []
    for v in voices:
        out_path = out_dir / f"audition_{v}.wav"
        resampled = synthesize_gemini_clip(
            api_key=api_key,
            text=args.text,
            voice=v,
            director_prompt=args.director_prompt,
            out_wav_raw=out_path,
        )
        dur = resampled.size / SR
        results.append({"voice": v, "path": str(out_path), "durationSec": round(dur, 3)})
    print(f"Success! Generated {len(results)} voice auditions in: {out_dir}")
    for item in results:
        print(f"  - {item['voice']}: {item['durationSec']:.2f}s -> {item['path']}")


def cmd_build(args: argparse.Namespace) -> None:
    sb_path = Path(args.storyboard).resolve()
    if not sb_path.exists():
        raise FileNotFoundError(f"Storyboard not found: {sb_path}")
    storyboard = json.loads(sb_path.read_text(encoding="utf-8"))

    total_sec = float(storyboard["totalSec"])
    total_samples = int(SR * total_sec)
    voice = str(storyboard.get("voice", "Zephyr"))
    director_prompt = str(storyboard["directorPrompt"])
    models = storyboard.get("models") or DEFAULT_MODELS
    scenes = storyboard["scenes"]

    cache_dir = Path(args.cache_dir).resolve()
    cache_dir.mkdir(parents=True, exist_ok=True)
    out_wav = Path(args.output_wav).resolve()
    out_wav.parent.mkdir(parents=True, exist_ok=True)
    out_manifest = Path(args.output_manifest).resolve()
    out_manifest.parent.mkdir(parents=True, exist_ok=True)

    api_key = None if args.reuse_cached else load_api_key()
    music_l, music_r, sfx_l, sfx_r = generate_music_and_sfx(storyboard)

    vo_track = np.zeros(total_samples, dtype=np.float64)
    vo_activity = np.zeros(total_samples, dtype=np.float64)
    clips_meta: list[dict[str, Any]] = []
    overruns: list[str] = []
    prev_end = 0.0

    for sc in scenes:
        sid = str(sc["id"])
        start_s = float(sc["startSec"])
        max_end_s = float(sc["maxEndSec"])
        text = str(sc["text"])
        clip_raw = cache_dir / f"{voice}_{sid}.wav"

        if args.reuse_cached and clip_raw.exists():
            raw_44k = load_cached_44k(clip_raw)
        else:
            if api_key is None:
                api_key = load_api_key()
            raw_44k = synthesize_gemini_clip(
                api_key=api_key,
                text=text,
                voice=voice,
                director_prompt=director_prompt,
                out_wav_raw=clip_raw,
                models=models,
            )

        clip = trim_and_polish_vocal(raw_44k)
        dur = clip.size / SR
        end_s = start_s + dur
        breath = start_s - prev_end if prev_end > 0 else start_s

        if end_s > max_end_s:
            overruns.append(f"Scene {sid}: {end_s:.2f}s > {max_end_s:.2f}s (dur={dur:.2f}s)")

        s_idx = int(start_s * SR)
        e_idx = min(total_samples, s_idx + clip.size)
        if e_idx > s_idx:
            vo_track[s_idx:e_idx] += clip[: e_idx - s_idx]
            d_s = max(0, s_idx - int(0.15 * SR))
            d_e = min(total_samples, e_idx + int(0.22 * SR))
            vo_activity[d_s:d_e] = 1.0

        print(
            f"  S{sid}: {start_s:5.2f}s -> {end_s:5.2f}s | dur={dur:4.2f}s | "
            f"breath={breath:4.2f}s | headroom={max_end_s - end_s:+.2f}s | 1.000x"
        )
        prev_end = end_s
        clips_meta.append(
            {
                "id": sid,
                "startSec": round(start_s, 3),
                "durationSec": round(dur, 3),
                "text": text,
            }
        )

    if overruns:
        raise RuntimeError(
            "Overruns detected (shorten script copy, never apply atempo): " + "; ".join(overruns)
        )

    win = int(0.14 * SR)
    smooth_act = np.convolve(vo_activity, np.ones(win) / win, mode="same")
    base_bed = float(storyboard.get("musicGain", 0.30))
    duck_amt = float(storyboard.get("duckGain", 0.16))
    music_gain = base_bed - duck_amt * np.clip(smooth_act, 0.0, 1.0)

    mix_l = vo_track * 0.96 + music_l * music_gain + sfx_l * 0.38
    mix_r = vo_track * 0.96 + music_r * music_gain + sfx_r * 0.38

    mix_l = np.tanh(mix_l * 1.03) * 0.95
    mix_r = np.tanh(mix_r * 1.03) * 0.95
    tail = int(0.55 * SR)
    fade = np.linspace(1.0, 0.0, tail) ** 1.6
    mix_l[-tail:] *= fade
    mix_r[-tail:] *= fade

    interleaved = np.empty((total_samples * 2,), dtype=np.int16)
    interleaved[0::2] = (np.clip(mix_l, -0.99, 0.99) * 32767.0).astype(np.int16)
    interleaved[1::2] = (np.clip(mix_r, -0.99, 0.99) * 32767.0).astype(np.int16)
    with wave.open(str(out_wav), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(interleaved.tobytes())

    if out_manifest.suffix.lower() == ".json":
        out_manifest.write_text(json.dumps(clips_meta, indent=2), encoding="utf-8")
    else:
        rel_audio = storyboard.get("audioPublicPath", f"audio/{out_wav.name}")
        ts_lines = [
            "// Auto-generated 1.000x Gemini Flash TTS Studio Audio Manifest",
            "export interface VoiceoverSceneClip {",
            "  id: string;",
            "  file: string;",
            "  startSec: number;",
            "  durationSec: number;",
            "  text: string;",
            "}",
            "",
        ]
        enr = [{**c, "file": rel_audio} for c in clips_meta]
        ts_lines.append(
            f"export const VOICEOVER_CLIPS: VoiceoverSceneClip[] = {json.dumps(enr, indent=2)};"
        )
        out_manifest.write_text("\n".join(ts_lines) + "\n", encoding="utf-8")

    print(f"Success! Wrote studio master WAV ({total_sec:.2f}s) to: {out_wav}")
    print(f"Success! Wrote timing manifest to: {out_manifest}")


def cmd_probe(args: argparse.Namespace) -> None:
    ffprobe_bin, ffmpeg_bin = find_ffmpeg_tools()
    inp = Path(args.input).resolve()
    if not inp.exists():
        raise FileNotFoundError(f"Input video not found: {inp}")

    cmd = [
        ffprobe_bin,
        "-v",
        "error",
        "-show_entries",
        "stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels:format=duration,bit_rate,size",
        "-of",
        "json",
        str(inp),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if res.returncode != 0:
        raise RuntimeError(f"ffprobe failed (exit {res.returncode}): {res.stderr}")

    probe_data = json.loads(res.stdout)
    probe_data["inputFile"] = str(inp)

    extracted: list[dict[str, str]] = []
    if args.extract_frames:
        frames_dir = Path(args.frames_dir or (inp.parent / "proof_frames")).resolve()
        frames_dir.mkdir(parents=True, exist_ok=True)
        timestamps = [t.strip() for t in args.extract_frames.split(",") if t.strip()]
        for idx, ts in enumerate(timestamps, start=1):
            out_png = frames_dir / f"proof_{idx:02d}_{ts.replace('.', '_')}s.png"
            fcmd = [
                ffmpeg_bin,
                "-y",
                "-v",
                "error",
                "-ss",
                ts,
                "-i",
                str(inp),
                "-frames:v",
                "1",
                str(out_png),
            ]
            fres = subprocess.run(fcmd, capture_output=True, text=True, check=False)
            if fres.returncode != 0 or not out_png.exists():
                raise RuntimeError(
                    f"ffmpeg frame extract failed at {ts}s: {fres.stderr}"
                )
            extracted.append({"timestampSec": ts, "file": str(out_png)})
        probe_data["extractedFrames"] = extracted

    out_json = Path(args.output_json).resolve()
    out_json.parent.mkdir(parents=True, exist_ok=True)
    out_json.write_text(json.dumps(probe_data, indent=2), encoding="utf-8")
    print(f"Success! Video probe written to: {out_json}")
    if extracted:
        print(f"Success! Extracted {len(extracted)} decoded PNG proof frames.")


def cmd_budget(args: argparse.Namespace) -> None:
    dur_str = str(args.duration).strip().lower().rstrip("s")
    total_sec = float(dur_str)
    if total_sec < 5.0:
        raise ValueError("Duration must be at least 5 seconds.")

    fps = int(args.fps)
    trans_frames = int(args.transition_frames)
    wpm = float(args.wpm)
    scene_count = int(args.scenes)
    if scene_count <= 0:
        if total_sec <= 18:
            scene_count = 3
        elif total_sec <= 30:
            scene_count = 4
        elif total_sec <= 44:
            scene_count = 5
        elif total_sec <= 62:
            scene_count = 6
        elif total_sec <= 80:
            scene_count = 7
        else:
            scene_count = 8

    net_frames = int(round(total_sec * fps))
    gross_frames = net_frames + (scene_count - 1) * trans_frames

    weights = []
    for i in range(scene_count):
        if i == scene_count - 1:
            weights.append(0.72)  # concise outro CTA
        elif i == 0:
            weights.append(0.92)  # crisp hook
        else:
            weights.append(1.12)  # richer UI / walkthrough middle scenes
    w_sum = sum(weights)

    scene_frames: list[int] = []
    allocated = 0
    for i, w in enumerate(weights):
        if i == scene_count - 1:
            f_len = gross_frames - allocated
        else:
            f_len = max(60, int(round((gross_frames * w) / w_sum)))
            allocated += f_len
        scene_frames.append(f_len)

    trans_sec = trans_frames / fps
    words_per_sec = wpm / 60.0
    plan_scenes: list[dict[str, Any]] = []
    cursor_frame = 0
    for i, f_len in enumerate(scene_frames):
        scene_start_sec = cursor_frame / fps
        cut_end_sec = (cursor_frame + f_len) / fps
        usable_end_sec = (
            cut_end_sec - 0.55 if i == scene_count - 1 else cut_end_sec - trans_sec - 0.35
        )
        vo_start = round(scene_start_sec + 0.40, 2)
        vo_max_end = round(max(vo_start + 1.5, usable_end_sec), 2)
        speak_window = max(1.2, vo_max_end - vo_start)
        max_words = max(4, int(speak_window * words_per_sec))
        plan_scenes.append(
            {
                "id": f"{i + 1:02d}",
                "role": "Hook" if i == 0 else ("Outro" if i == scene_count - 1 else f"Step {i}"),
                "sceneStartFrame": cursor_frame,
                "durationInFrames": f_len,
                "sceneStartSec": round(scene_start_sec, 2),
                "sceneCutOutSec": round(cut_end_sec - (0 if i == scene_count - 1 else trans_sec), 2),
                "voStartSec": vo_start,
                "voMaxEndSec": vo_max_end,
                "maxSpokenWords": max_words,
            }
        )
        cursor_frame += f_len - trans_frames

    result = {
        "totalSec": total_sec,
        "fps": fps,
        "netFrames": net_frames,
        "transitionFrames": trans_frames,
        "sceneCount": scene_count,
        "targetWpm": wpm,
        "totalWordBudget": sum(s["maxSpokenWords"] for s in plan_scenes),
        "scenes": plan_scenes,
    }
    if args.output_json:
        out_p = Path(args.output_json).resolve()
        out_p.parent.mkdir(parents=True, exist_ok=True)
        out_p.write_text(json.dumps(result, indent=2), encoding="utf-8")
        print(f"Success! Duration budget written to: {out_p}")
    print(
        f"Duration={total_sec:.1f}s ({net_frames}f @ {fps}fps) | Scenes={scene_count} | MaxWords={result['totalWordBudget']} (~{int(wpm)} WPM):"
    )
    for sc in plan_scenes:
        print(
            f"  S{sc['id']} [{sc['role']}]: {sc['durationInFrames']}f | VO {sc['voStartSec']:.2f}s -> {sc['voMaxEndSec']:.2f}s | maxWords={sc['maxSpokenWords']}"
        )


def build_parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(
        description="Studio Audio & Media Probe CLI for Cinematic Product Motion Videos."
    )
    sub = p.add_subparsers(dest="subcommand", required=True)

    p_bgt = sub.add_parser(
        "budget",
        help="Compute dynamic per-scene frames and spoken word limits from --duration.",
    )
    p_bgt.add_argument("--duration", required=True, help="Target video duration (e.g. 30, 45s, 60s).")
    p_bgt.add_argument("--scenes", type=int, default=0, help="Scene count (0 auto-scales with duration).")
    p_bgt.add_argument("--fps", type=int, default=30, help="Frames per second (default 30).")
    p_bgt.add_argument("--transition-frames", type=int, default=18, help="Transition overlap frames (default 18).")
    p_bgt.add_argument("--wpm", type=float, default=130.0, help="Target natural speaking WPM (default 130).")
    p_bgt.add_argument("--output-json", default="", help="Optional path to save computed budget JSON.")

    p_aud = sub.add_parser("audition", help="Audition Gemini TTS voices on a sample line.")
    p_aud.add_argument("--text", required=True, help="Sample sentence to speak.")
    p_aud.add_argument(
        "--voices", required=True, help="Comma-separated Gemini voice names (e.g. Zephyr,Leda)."
    )
    p_aud.add_argument("--director-prompt", required=True, help="Voice acting direction prompt.")
    p_aud.add_argument("--output-dir", required=True, help="Directory for audition WAV files.")

    p_bld = sub.add_parser(
        "build",
        help="Build 44.1 kHz Stereo WAV master + Remotion manifest from a storyboard JSON.",
    )
    p_bld.add_argument("--storyboard", required=True, help="Path to storyboard JSON.")
    p_bld.add_argument("--output-wav", required=True, help="Output path for mixed Stereo WAV.")
    p_bld.add_argument("--output-manifest", required=True, help="Output path for .ts or .json manifest.")
    p_bld.add_argument("--cache-dir", required=True, help="Directory to cache per-scene 24 kHz WAVs.")
    p_bld.add_argument(
        "--reuse-cached",
        action="store_true",
        help="Reuse existing cached per-scene WAV files instead of re-calling API.",
    )

    p_prb = sub.add_parser("probe", help="Inspect final MP4 via ffprobe and extract proof frames.")
    p_prb.add_argument("--input", required=True, help="Path to encoded MP4 file.")
    p_prb.add_argument("--output-json", required=True, help="Path to write ffprobe JSON output.")
    p_prb.add_argument(
        "--extract-frames",
        default="",
        help="Optional comma-separated seconds (e.g. 1.5,5.2,12.0) to decode to PNG.",
    )
    p_prb.add_argument("--frames-dir", default="", help="Directory for extracted PNG frames.")

    return p


def main() -> None:
    args = build_parser().parse_args()
    try:
        if args.subcommand == "audition":
            cmd_audition(args)
        elif args.subcommand == "build":
            cmd_build(args)
        elif args.subcommand == "budget":
            cmd_budget(args)
        elif args.subcommand == "probe":
            cmd_probe(args)
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
