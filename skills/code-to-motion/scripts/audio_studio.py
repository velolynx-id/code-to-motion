# /// script
# requires-python = ">=3.10"
# dependencies = [
#   "numpy>=1.26.0",
#   "scipy>=1.11.0",
#   "requests>=2.31.0",
# ]
# ///
"""
Cinematic Studio Audio, Tempo Budgeter & Media Verification CLI.

Subcommands:
  budget    Compute dynamic per-scene frame budgets, transition overlaps, and WPM
            spoken-word limits for --duration + --tempo (extreme|regular|slow).
  audition  Sample 1.000x voiceover candidates across selectable TTS providers
            (elevenlabs, openai, local, gemini opt-in) with gender & tone control.
  build     Synthesize or import all storyboard beats, strip WAV/C2PA noise chunks,
            level vocal RMS, mix procedural ambient score + sidechain + SFX, and
            write a 44.1 kHz Stereo WAV master + Remotion manifest (.ts or .json).
  probe     Locate ffprobe/ffmpeg (PATH or Remotion compositor), inspect encoded MP4
            streams/durations, and extract decoded proof PNG frames.
"""

from __future__ import annotations

import argparse
import base64
import io
import json
import math
import os
import re
import shlex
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
DEFAULT_GEMINI_MODELS = [
    "gemini-3.1-flash-tts-preview",
    "gemini-3.8-flash-tts",
    "gemini-2.5-flash-preview-tts",
    "gemini-3.8-flash-lite-tts",
]
LOCK_PATH = Path(tempfile.gettempdir()) / "cinematic_motion_gemini_tts.lock"

TEMPO_PRESETS: dict[str, dict[str, Any]] = {
    "extreme": {"name": "extream_mode", "bpm": 142, "wpm": 155.0, "transition_frames": 10},
    "extream": {"name": "extream_mode", "bpm": 142, "wpm": 155.0, "transition_frames": 10},
    "regular": {"name": "regular_mode", "bpm": 120, "wpm": 130.0, "transition_frames": 16},
    "slow": {"name": "slow_mode", "bpm": 96, "wpm": 108.0, "transition_frames": 22},
}

DEFAULT_OPENAI_VOICE_BY_GENDER = {
    "female": "nova",
    "male": "onyx",
    "neutral": "alloy",
}


def decode_tts_payload(payload: bytes, mime_type: str = "") -> tuple[np.ndarray, int]:
    """Returns mono float PCM and its sample rate from an inline TTS or WAV payload.

    Handles both raw little-endian 16-bit PCM (e.g. "audio/L16;codec=pcm;rate=24000")
    and complete RIFF/WAVE files that carry trailing metadata chunks (such as C2PA
    provenance manifests). Parsing only the WAVE "data" chunk prevents header clicks
    and end-of-sentence noise bursts.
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
    """Raised when an upstream TTS API exhausts rate/quota limits."""


def load_secret(env_names: tuple[str, ...]) -> str:
    for env_name in env_names:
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
            if k in env_names and v:
                return v
    raise RuntimeError(
        f"Missing API credential ({' / '.join(env_names)}) in environment variables or ~/.env"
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


def build_tone_instruction(tone: str, gender: str, custom_prompt: str = "") -> str:
    tone_clean = (tone or "cheerful").strip()
    gender_hint = f" {gender}" if gender and gender != "neutral" else ""
    if custom_prompt.strip():
        return f"[Delivery: {tone_clean},{gender_hint or ' natural'} presenter] {custom_prompt.strip()}"
    return f"Speak in a natural, {tone_clean},{gender_hint} presenter voice at a steady conversational pace:"


def normalize_gemini_director_prompt(
    director_prompt: str,
    model: str,
    gender: str = "neutral",
    tone: str = "cheerful",
) -> str:
    """Prevents lite/preview Gemini TTS models from reading long director instructions aloud."""
    tone_clean = (tone or "cheerful").strip()
    if "lite" in model.lower():
        return ""
    if model.startswith("gemini-2.5"):
        return f"Say in a {tone_clean}, smiling voice:"
    base = (director_prompt or "").strip()
    if not base:
        return build_tone_instruction(tone_clean, gender)
    if tone_clean and tone_clean.lower() not in base.lower():
        return f"{build_tone_instruction(tone_clean, gender)} {base}"
    return base


def require_gemini_tos_consent(accepted: bool) -> None:
    if accepted:
        return
    raise RuntimeError(
        "Gemini TTS blocked: explicit user consent is required (--accept-gemini-tos or storyboard 'acceptGeminiTos': true). "
        "NOTICE: On Google AI Studio unpaid/free tier, inputs may be reviewed by humans and used to train Google models, "
        "and unpaid tier is restricted in the EEA, UK, and Switzerland. For private/commercial work without Cloud Billing, "
        "choose --provider elevenlabs, --provider openai, --provider local, or --provider custom-wav instead."
    )


def synthesize_gemini_clip(
    api_key: str,
    text: str,
    voice: str,
    director_prompt: str,
    out_wav_raw: Path,
    models: list[str] | None = None,
    gender: str = "neutral",
    tone: str = "cheerful",
) -> np.ndarray:
    """Synthesizes a Gemini TTS clip, caches clean native-rate PCM, and returns 44.1 kHz audio (1.000x)."""
    active_models = models or DEFAULT_GEMINI_MODELS
    last_error = ""

    for model in active_models:
        active_prompt = normalize_gemini_director_prompt(director_prompt, model, gender, tone)
        full_prompt = (
            (active_prompt.rstrip() + "\n\n" + text.strip())
            if active_prompt.strip()
            else text.strip()
        )
        payload = {
            "contents": [{"parts": [{"text": full_prompt}]}],
            "generationConfig": {
                "responseModalities": ["AUDIO"],
                "speechConfig": {
                    "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}
                },
            },
        }
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"

        for attempt in range(1, 5):
            acquire_rate_limit_slot()
            try:
                resp = requests.post(url, params={"key": api_key}, json=payload, timeout=90)
            finally:
                release_rate_limit_slot()

            if resp.status_code == 200:
                data = resp.json()
                candidates = data.get("candidates", [])
                if not candidates:
                    raise RuntimeError(f"Empty candidates from {url}: {json.dumps(data)[:400]}")
                parts = candidates[0].get("content", {}).get("parts", [])
                inline = next(
                    (p["inlineData"] for p in parts if "inlineData" in p and p["inlineData"].get("data")),
                    None,
                )
                if not inline:
                    raise RuntimeError(f"No inline audio data from {url}: {json.dumps(data)[:400]}")

                raw_bytes = base64.b64decode(inline["data"])
                mime = str(inline.get("mimeType", ""))
                fmt_tag = "RIFF/WAVE" if raw_bytes[:4] == b"RIFF" else "raw-PCM"
                print(f"  [tts] model={model} format={fmt_tag} mime={mime or 'unspecified'}", file=sys.stderr)

                pcm, src_sr = decode_tts_payload(raw_bytes, mime)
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
                    last_error = f"HTTP 429 from {url}: {body_snippet}"
                    break
                wait = min(20, 4 * attempt)
                print(f"[retry {attempt}/4] {model} HTTP 429, waiting {wait}s...", file=sys.stderr)
                time.sleep(wait)
                last_error = body_snippet
                continue

            if resp.status_code >= 500:
                wait = min(20, 4 * attempt)
                print(f"[retry {attempt}/4] {model} HTTP {resp.status_code}, waiting {wait}s...", file=sys.stderr)
                time.sleep(wait)
                last_error = f"HTTP {resp.status_code}: {body_snippet}"
                continue

            raise RuntimeError(f"Gemini TTS failed ({url}): HTTP {resp.status_code} | {body_snippet}")

    raise RateLimitError(f"All Gemini TTS models exhausted: {last_error}")


def synthesize_elevenlabs_clip(
    api_key: str,
    text: str,
    voice_id: str,
    out_wav_raw: Path,
    model_id: str = "eleven_multilingual_v2",
) -> np.ndarray:
    """Synthesizes speech via ElevenLabs REST API using 24 kHz PCM output."""
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}?output_format=pcm_24000"
    resp = requests.post(
        url,
        headers={
            "xi-api-key": api_key,
            "Content-Type": "application/json",
        },
        json={
            "text": text.strip(),
            "model_id": model_id,
        },
        timeout=90,
    )
    if resp.status_code != 200:
        raise RuntimeError(f"ElevenLabs TTS failed: HTTP {resp.status_code} | {resp.text[:400]}")
    pcm, src_sr = decode_tts_payload(resp.content, "audio/L16;codec=pcm;rate=24000")
    write_mono_wav(out_wav_raw, pcm, src_sr)
    return resample_to_master(pcm, src_sr)


def synthesize_openai_clip(
    api_key: str,
    text: str,
    voice: str,
    gender: str,
    tone: str,
    director_prompt: str,
    out_wav_raw: Path,
    model: str = "gpt-4o-mini-tts",
) -> np.ndarray:
    """Synthesizes speech via OpenAI Audio Speech API (WAV output)."""
    resolved_voice = voice.strip() or DEFAULT_OPENAI_VOICE_BY_GENDER.get(gender, "alloy")
    resp = requests.post(
        "https://api.openai.com/v1/audio/speech",
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
        },
        json={
            "model": model,
            "input": text.strip(),
            "voice": resolved_voice,
            "response_format": "wav",
            "instructions": build_tone_instruction(tone, gender, director_prompt),
        },
        timeout=90,
    )
    if resp.status_code != 200:
        raise RuntimeError(f"OpenAI TTS failed: HTTP {resp.status_code} | {resp.text[:400]}")
    pcm, src_sr = decode_tts_payload(resp.content, "audio/wav")
    write_mono_wav(out_wav_raw, pcm, src_sr)
    return resample_to_master(pcm, src_sr)


def synthesize_local_clip(
    cmd_template: str,
    text: str,
    voice: str,
    gender: str,
    tone: str,
    out_wav_raw: Path,
) -> np.ndarray:
    """Invokes a user-configured local offline TTS binary (e.g. Piper, Kokoro, Coqui)."""
    if not cmd_template.strip():
        raise RuntimeError(
            "Local TTS provider requires --local-tts-cmd (or storyboard 'localTtsCommand'). "
            "Example: --local-tts-cmd \"piper --model en_US-amy-medium.onnx --input_file {text_file} --output_file {output}\""
        )

    out_wav_raw.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile("w", encoding="utf-8", suffix=".txt", delete=False) as tf:
        tf.write(text.strip())
        text_file = Path(tf.name)

    try:
        safe_text = text.strip().replace('"', "'")
        tokens = {
            "text": safe_text,
            "text_file": str(text_file),
            "output": str(out_wav_raw),
            "voice": voice,
            "gender": gender,
            "tone": tone,
        }
        if os.name == "nt":
            rendered_cmd = cmd_template.format(**tokens)
            res = subprocess.run(rendered_cmd, shell=True, capture_output=True, text=True, check=False)
        else:
            quoted = {k: shlex.quote(v) for k, v in tokens.items()}
            rendered_cmd = cmd_template.format(**quoted)
            res = subprocess.run(rendered_cmd, shell=True, capture_output=True, text=True, check=False)

        if res.returncode != 0 or not out_wav_raw.exists():
            raise RuntimeError(
                f"Local TTS command failed (exit {res.returncode}): {res.stderr or res.stdout}"
            )
    finally:
        text_file.unlink(missing_ok=True)

    pcm, src_sr = decode_tts_payload(out_wav_raw.read_bytes(), "audio/wav")
    write_mono_wav(out_wav_raw, pcm, src_sr)
    return resample_to_master(pcm, src_sr)


def load_cached_44k(cache_wav: Path) -> np.ndarray:
    """Loads a cached TTS clip at 44.1 kHz, healing caches that wrap RIFF/WAVE + C2PA metadata."""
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


def _synthesize_bpm_pad(
    seg_sec: float,
    bpm: float,
    chords: list[list[float]],
    arp_notes: list[float],
    global_start_sec: float,
    pluck_stop: float,
) -> tuple[np.ndarray, np.ndarray]:
    seg_samples = max(1, int(round(seg_sec * SR)))
    beat_sec = 60.0 / max(40.0, float(bpm))
    bar_sec = beat_sec * 4.0

    seg_pad_l = np.zeros(seg_samples, dtype=np.float64)
    seg_pad_r = np.zeros(seg_samples, dtype=np.float64)

    n_bars = int(np.ceil(seg_sec / bar_sec))
    for b_idx in range(n_bars):
        s_i = int(b_idx * bar_sec * SR)
        e_i = min(seg_samples, int((b_idx + 1) * bar_sec * SR))
        if s_i >= seg_samples:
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
        # 10 ms attack ramp prevents sub-150 Hz click/thump on each beat reset.
        bass_pulse = 0.55 + 0.45 * np.exp(-beat_phase * 6.0) * np.minimum(beat_phase / 0.010, 1.0)
        bass = 0.20 * np.sin(2 * np.pi * root * lt) * bass_pulse
        seg_pad_l[s_i:e_i] += (seg_l + bass) * env
        seg_pad_r[s_i:e_i] += (seg_r + bass) * env

    eighth = beat_sec / 2.0
    n_steps = int(seg_sec / eighth)
    for k in range(n_steps):
        if global_start_sec + k * eighth > pluck_stop:
            break
        s_i = int(k * eighth * SR)
        e_i = min(seg_samples, s_i + int(0.16 * SR))
        lt = np.arange(e_i - s_i, dtype=np.float64) / SR
        freq = float(arp_notes[k % len(arp_notes)])
        pluck = 0.075 * np.sin(2 * np.pi * freq * lt) * np.exp(-lt * 22.0)
        pan_l = 0.65 if k % 2 == 0 else 0.35
        seg_pad_l[s_i:e_i] += pluck * pan_l
        seg_pad_r[s_i:e_i] += pluck * (1.0 - pan_l)

    return seg_pad_l, seg_pad_r


def generate_music_and_sfx(storyboard: dict[str, Any]) -> tuple[np.ndarray, np.ndarray, np.ndarray, np.ndarray]:
    total_sec = float(storyboard["totalSec"])
    total_samples = int(SR * total_sec)
    bpm = float(storyboard.get("bpm", 120.0))
    chords = storyboard.get(
        "chords",
        [
            [220.0, 277.18, 329.63, 415.30],
            [246.94, 311.13, 369.99, 493.88],
            [164.81, 246.94, 329.63, 415.30],
            [207.65, 246.94, 329.63, 493.88],
        ],
    )
    arp_notes = storyboard.get(
        "arpNotes",
        [554.37, 659.25, 830.61, 659.25, 493.88, 659.25, 739.99, 659.25],
    )
    pluck_stop = max(0.0, total_sec - 2.8)

    bpm_segments = storyboard.get("bpmSegments") or []
    if isinstance(bpm_segments, list) and len(bpm_segments) > 0:
        pad_l = np.zeros(total_samples, dtype=np.float64)
        pad_r = np.zeros(total_samples, dtype=np.float64)
        weight_sum = np.zeros(total_samples, dtype=np.float64)
        fade_sec = 0.16
        for seg in bpm_segments:
            s0 = max(0.0, float(seg.get("startSec", 0.0)))
            e0 = min(total_sec, float(seg.get("endSec", total_sec)))
            if e0 <= s0:
                continue
            seg_bpm = float(seg.get("bpm", bpm))
            pre = fade_sec * 0.5 if s0 > 0.0 else 0.0
            post = fade_sec * 0.5 if e0 < total_sec else 0.0
            gs = max(0.0, s0 - pre)
            ge = min(total_sec, e0 + post)
            sl, sr = _synthesize_bpm_pad(ge - gs, seg_bpm, chords, arp_notes, gs, pluck_stop)
            gi0 = int(round(gs * SR))
            gi1 = min(total_samples, gi0 + sl.size)
            n = gi1 - gi0
            if n <= 0:
                continue
            win = np.ones(n, dtype=np.float64)
            fade_in_n = min(n, int(round(fade_sec * SR))) if gs > 0.0 else 0
            fade_out_n = min(n, int(round(fade_sec * SR))) if ge < total_sec else 0
            if fade_in_n > 1:
                u = np.linspace(0.0, 1.0, fade_in_n)
                win[:fade_in_n] *= 0.5 - 0.5 * np.cos(np.pi * u)
            if fade_out_n > 1:
                u = np.linspace(0.0, 1.0, fade_out_n)
                win[-fade_out_n:] *= 0.5 + 0.5 * np.cos(np.pi * u)
            pad_l[gi0:gi1] += sl[:n] * win
            pad_r[gi0:gi1] += sr[:n] * win
            weight_sum[gi0:gi1] += win
        nz = weight_sum > 1e-6
        pad_l[nz] /= weight_sum[nz]
        pad_r[nz] /= weight_sum[nz]
    else:
        pad_l, pad_r = _synthesize_bpm_pad(total_sec, bpm, chords, arp_notes, 0.0, pluck_stop)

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
    for root in (
        Path.cwd(),
        Path.cwd() / "video-marketing",
        Path.cwd() / "promo-video",
        Path.cwd().parent / "video-marketing",
        Path.cwd().parent / "promo-video",
    ):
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


def resolve_provider_choice(raw: str | None) -> str:
    val = (raw or "").strip().lower()
    if val in ("elevenlabs", "openai", "local", "custom-wav", "gemini"):
        return val
    if not val:
        raise RuntimeError(
            "Voice provider not specified. Choose --provider elevenlabs | openai | local | custom-wav | gemini "
            "(note: gemini requires explicit --accept-gemini-tos)."
        )
    raise RuntimeError(f"Unsupported TTS provider: {val}")


def cmd_audition(args: argparse.Namespace) -> None:
    provider = resolve_provider_choice(args.provider)
    out_dir = Path(args.output_dir).resolve()
    out_dir.mkdir(parents=True, exist_ok=True)
    voices = [v.strip() for v in args.voices.split(",") if v.strip()]
    results = []

    if provider == "gemini":
        require_gemini_tos_consent(args.accept_gemini_tos)
        key = load_secret(("GEMINI_API_KEY", "GOOGLE_API_KEY"))
        for v in voices:
            out_path = out_dir / f"audition_{v}.wav"
            resampled = synthesize_gemini_clip(
                api_key=key,
                text=args.text,
                voice=v,
                director_prompt=args.director_prompt,
                out_wav_raw=out_path,
                gender=args.gender,
                tone=args.tone,
            )
            results.append({"voice": v, "path": str(out_path), "durationSec": round(resampled.size / SR, 3)})
    elif provider == "elevenlabs":
        key = load_secret(("ELEVENLABS_API_KEY",))
        for v in voices:
            out_path = out_dir / f"audition_{v}.wav"
            resampled = synthesize_elevenlabs_clip(key, args.text, v, out_path)
            results.append({"voice": v, "path": str(out_path), "durationSec": round(resampled.size / SR, 3)})
    elif provider == "openai":
        key = load_secret(("OPENAI_API_KEY",))
        for v in voices:
            out_path = out_dir / f"audition_{v}.wav"
            resampled = synthesize_openai_clip(
                key, args.text, v, args.gender, args.tone, args.director_prompt, out_path
            )
            results.append({"voice": v, "path": str(out_path), "durationSec": round(resampled.size / SR, 3)})
    elif provider == "local":
        for v in voices:
            out_path = out_dir / f"audition_{v}.wav"
            resampled = synthesize_local_clip(
                args.local_tts_cmd, args.text, v, args.gender, args.tone, out_path
            )
            results.append({"voice": v, "path": str(out_path), "durationSec": round(resampled.size / SR, 3)})
    else:
        raise RuntimeError("'custom-wav' is for importing pre-recorded audio in 'build', not live audition.")

    print(f"Success! Generated {len(results)} voice auditions ({provider}) in: {out_dir}")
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
    gender = str(args.gender or storyboard.get("voiceGender", "neutral")).lower()
    tone = str(args.tone or storyboard.get("voiceTone", "cheerful"))
    director_prompt = str(storyboard.get("directorPrompt", ""))
    models = storyboard.get("models") or DEFAULT_GEMINI_MODELS
    scenes = storyboard["scenes"]

    cache_dir = Path(args.cache_dir).resolve()
    cache_dir.mkdir(parents=True, exist_ok=True)
    out_wav = Path(args.output_wav).resolve()
    out_wav.parent.mkdir(parents=True, exist_ok=True)
    out_manifest = Path(args.output_manifest).resolve()
    out_manifest.parent.mkdir(parents=True, exist_ok=True)

    raw_provider = args.provider or str(storyboard.get("provider", ""))
    music_l, music_r, sfx_l, sfx_r = generate_music_and_sfx(storyboard)

    vo_track = np.zeros(total_samples, dtype=np.float64)
    vo_activity = np.zeros(total_samples, dtype=np.float64)
    clips_meta: list[dict[str, Any]] = []
    overruns: list[str] = []
    prev_end = 0.0
    api_key: str | None = None

    for sc in scenes:
        sid = str(sc["id"])
        start_s = float(sc["startSec"])
        max_end_s = float(sc["maxEndSec"])
        text = str(sc["text"])
        clip_raw = cache_dir / f"{voice}_{sid}.wav"

        if args.reuse_cached and clip_raw.exists():
            raw_44k = load_cached_44k(clip_raw)
        elif raw_provider == "custom-wav":
            custom_src = sc.get("audioFile")
            src_path = (sb_path.parent / custom_src).resolve() if custom_src else (cache_dir / f"{sid}.wav")
            if not src_path.exists() and clip_raw.exists():
                src_path = clip_raw
            if not src_path.exists():
                raise FileNotFoundError(f"Missing custom WAV for scene {sid}: {src_path}")
            raw_44k = load_cached_44k(src_path)
        else:
            provider = resolve_provider_choice(raw_provider)
            if provider == "gemini":
                require_gemini_tos_consent(args.accept_gemini_tos or bool(storyboard.get("acceptGeminiTos", False)))
                if api_key is None:
                    api_key = load_secret(("GEMINI_API_KEY", "GOOGLE_API_KEY"))
                raw_44k = synthesize_gemini_clip(
                    api_key=api_key,
                    text=text,
                    voice=voice,
                    director_prompt=director_prompt,
                    out_wav_raw=clip_raw,
                    models=models,
                    gender=gender,
                    tone=tone,
                )
            elif provider == "elevenlabs":
                if api_key is None:
                    api_key = load_secret(("ELEVENLABS_API_KEY",))
                raw_44k = synthesize_elevenlabs_clip(
                    api_key=api_key,
                    text=text,
                    voice_id=voice,
                    out_wav_raw=clip_raw,
                    model_id=str(storyboard.get("elevenlabsModel", "eleven_multilingual_v2")),
                )
            elif provider == "openai":
                if api_key is None:
                    api_key = load_secret(("OPENAI_API_KEY",))
                raw_44k = synthesize_openai_clip(
                    api_key=api_key,
                    text=text,
                    voice=voice,
                    gender=gender,
                    tone=tone,
                    director_prompt=director_prompt,
                    out_wav_raw=clip_raw,
                    model=str(storyboard.get("openaiModel", "gpt-4o-mini-tts")),
                )
            elif provider == "local":
                cmd_tpl = str(args.local_tts_cmd or storyboard.get("localTtsCommand", ""))
                raw_44k = synthesize_local_clip(cmd_tpl, text, voice, gender, tone, clip_raw)
            else:
                raise RuntimeError(f"Unsupported TTS provider: {provider}")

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
            "// Auto-generated 1.000x Studio Audio Manifest",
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

    if getattr(args, "cleanup_cache", False) and cache_dir.exists():
        removed_wavs = 0
        for cached_wav in cache_dir.glob("*.wav"):
            cached_wav.unlink(missing_ok=True)
            removed_wavs += 1
        if not any(cache_dir.iterdir()):
            cache_dir.rmdir()
        if removed_wavs > 0:
            print(f"Success! Cleaned up {removed_wavs} raw TTS cache WAVs from: {cache_dir}")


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
        frame_fmt = str(getattr(args, "frame_format", "jpg") or "jpg").lower()
        timestamps = [t.strip() for t in args.extract_frames.split(",") if t.strip()]
        for idx, ts in enumerate(timestamps, start=1):
            out_img = frames_dir / f"proof_{idx:02d}_{ts.replace('.', '_')}s.{frame_fmt}"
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
            ]
            if frame_fmt == "jpg":
                fcmd.extend(["-q:v", "3"])
            fcmd.append(str(out_img))
            fres = subprocess.run(fcmd, capture_output=True, text=True, check=False)
            if fres.returncode != 0 or not out_img.exists():
                raise RuntimeError(f"ffmpeg frame extract failed at {ts}s: {fres.stderr}")
            extracted.append({"timestampSec": ts, "file": str(out_img)})
        probe_data["extractedFrames"] = extracted

    out_json = Path(args.output_json).resolve()
    out_json.parent.mkdir(parents=True, exist_ok=True)
    out_json.write_text(json.dumps(probe_data, indent=2), encoding="utf-8")
    print(f"Success! Video probe written to: {out_json}")
    if extracted:
        print(f"Success! Extracted {len(extracted)} decoded {frame_fmt.upper()} proof frames.")


def cmd_budget(args: argparse.Namespace) -> None:
    dur_str = str(args.duration).strip().lower().rstrip("s")
    total_sec = float(dur_str)
    if total_sec < 5.0:
        raise ValueError("Duration must be at least 5 seconds.")

    tempo_key = str(args.tempo or "regular").strip().lower()
    preset = TEMPO_PRESETS.get(tempo_key, TEMPO_PRESETS["regular"])

    fps = int(args.fps)
    trans_frames = int(args.transition_frames) if args.transition_frames is not None else int(preset["transition_frames"])
    wpm = float(args.wpm) if args.wpm is not None else float(preset["wpm"])
    bpm = int(preset["bpm"])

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
            weights.append(0.72)
        elif i == 0:
            weights.append(0.92)
        else:
            weights.append(1.12)
    w_sum = sum(weights)

    scene_frames: list[int] = []
    allocated = 0
    for i, w in enumerate(weights):
        if i == scene_count - 1:
            f_len = gross_frames - allocated
        else:
            f_len = max(45 if tempo_key.startswith("extr") else 60, int(round((gross_frames * w) / w_sum)))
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
            cut_end_sec - 0.50 if i == scene_count - 1 else cut_end_sec - trans_sec - 0.30
        )
        vo_start = round(scene_start_sec + 0.35, 2)
        vo_max_end = round(max(vo_start + 1.2, usable_end_sec), 2)
        speak_window = max(1.0, vo_max_end - vo_start)
        max_words = max(4, int(speak_window * words_per_sec))
        plan_scenes.append(
            {
                "id": f"{i + 1:02d}",
                "role": "Hook" if i == 0 else ("Outro CTA" if i == scene_count - 1 else f"Step {i}"),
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
        "tempo": preset["name"],
        "recommendedBpm": bpm,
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
        f"Tempo={preset['name']} (BPM={bpm}) | Duration={total_sec:.1f}s ({net_frames}f @ {fps}fps) | "
        f"Scenes={scene_count} | MaxWords={result['totalWordBudget']} (~{int(wpm)} WPM):"
    )
    for sc in plan_scenes:
        print(
            f"  S{sc['id']} [{sc['role']}]: {sc['durationInFrames']}f | VO {sc['voStartSec']:.2f}s -> {sc['voMaxEndSec']:.2f}s | maxWords={sc['maxSpokenWords']}"
        )


def build_parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(
        description="Studio Audio, Tempo Budgeter & Media Probe CLI for Product Motion Videos."
    )
    sub = p.add_subparsers(dest="subcommand", required=True)

    p_bgt = sub.add_parser(
        "budget",
        help="Compute dynamic per-scene frames and spoken word limits from --duration and --tempo.",
    )
    p_bgt.add_argument("--duration", required=True, help="Target video duration (e.g. 30, 45s, 60s).")
    p_bgt.add_argument(
        "--tempo",
        choices=["extreme", "extream", "regular", "slow"],
        default="regular",
        help="Pacing preset: extreme (142 BPM CTA ads), regular (120 BPM marketing), slow (96 BPM tutorials).",
    )
    p_bgt.add_argument("--scenes", type=int, default=0, help="Scene count (0 auto-scales with duration).")
    p_bgt.add_argument("--fps", type=int, default=30, help="Frames per second (default 30).")
    p_bgt.add_argument("--transition-frames", type=int, default=None, help="Override transition overlap frames.")
    p_bgt.add_argument("--wpm", type=float, default=None, help="Override target speaking WPM.")
    p_bgt.add_argument("--output-json", default="", help="Optional path to save computed budget JSON.")

    p_aud = sub.add_parser("audition", help="Audition TTS voices on a sample line across supported providers.")
    p_aud.add_argument(
        "--provider",
        required=True,
        choices=["elevenlabs", "openai", "local", "gemini"],
        help="TTS backend to synthesize sample voices with.",
    )
    p_aud.add_argument("--text", required=True, help="Sample sentence to speak.")
    p_aud.add_argument("--voices", required=True, help="Comma-separated voice names/IDs.")
    p_aud.add_argument("--gender", choices=["female", "male", "neutral"], default="neutral", help="Voice gender.")
    p_aud.add_argument("--tone", default="cheerful", help="Vocal tone (cheerful, energetic, calm, serious, warm).")
    p_aud.add_argument("--director-prompt", default="", help="Optional additional vocal acting direction.")
    p_aud.add_argument("--local-tts-cmd", default="", help="Command template when --provider local.")
    p_aud.add_argument(
        "--accept-gemini-tos",
        action="store_true",
        help="Confirm user acknowledges Gemini API free-tier privacy/training & regional terms.",
    )
    p_aud.add_argument("--output-dir", required=True, help="Directory for audition WAV files.")

    p_bld = sub.add_parser(
        "build",
        help="Build 44.1 kHz Stereo WAV master + Remotion manifest from a storyboard JSON.",
    )
    p_bld.add_argument("--storyboard", required=True, help="Path to storyboard JSON.")
    p_bld.add_argument(
        "--provider",
        choices=["elevenlabs", "openai", "local", "custom-wav", "gemini"],
        default="",
        help="Override TTS backend defined in storyboard.json.",
    )
    p_bld.add_argument("--gender", choices=["female", "male", "neutral"], default="", help="Override voice gender.")
    p_bld.add_argument("--tone", default="", help="Override vocal tone (cheerful, energetic, calm, serious).")
    p_bld.add_argument("--local-tts-cmd", default="", help="Command template for --provider local.")
    p_bld.add_argument(
        "--accept-gemini-tos",
        action="store_true",
        help="Confirm user acknowledges Gemini API ToS when live-synthesizing Gemini clips.",
    )
    p_bld.add_argument("--output-wav", required=True, help="Output path for mixed Stereo WAV.")
    p_bld.add_argument("--output-manifest", required=True, help="Output path for .ts or .json manifest.")
    p_bld.add_argument("--cache-dir", required=True, help="Directory to cache per-scene raw WAVs.")
    p_bld.add_argument(
        "--reuse-cached",
        action="store_true",
        help="Reuse existing cached per-scene WAV files instead of calling upstream APIs.",
    )
    p_bld.add_argument(
        "--cleanup-cache",
        action="store_true",
        help="Remove per-scene raw WAV files from --cache-dir after master WAV and manifest succeed.",
    )

    p_prb = sub.add_parser("probe", help="Inspect final MP4 via ffprobe and extract proof frames.")
    p_prb.add_argument("--input", required=True, help="Path to encoded MP4 file.")
    p_prb.add_argument("--output-json", required=True, help="Path to write ffprobe JSON output.")
    p_prb.add_argument(
        "--extract-frames",
        default="",
        help="Optional comma-separated seconds (e.g. 1.5,5.2,12.0) to decode to images.",
    )
    p_prb.add_argument("--frames-dir", default="", help="Directory for extracted proof frame images.")
    p_prb.add_argument(
        "--frame-format",
        choices=["jpg", "png"],
        default="jpg",
        help="Image format for extracted proof frames (default jpg for compact disk footprint).",
    )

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
