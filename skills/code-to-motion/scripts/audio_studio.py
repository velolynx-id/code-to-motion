# /// script
# requires-python = ">=3.10"
# dependencies = [
#   "numpy>=1.26.0",
#   "scipy>=1.11.0",
#   "requests>=2.31.0",
#   "edge-tts>=7.0.0",
# ]
# ///
"""
Cinematic Studio Audio, Tempo Budgeter & Media Verification CLI.

Subcommands:
  budget    Compute dynamic per-scene frame budgets, transition overlaps, and WPM
            spoken-word limits for --duration + --tempo (extreme|regular|slow).
  audition  Sample 1.000x voiceover candidates across selectable TTS providers
            (edge, elevenlabs, openai, local, gemini opt-in) with gender & tone control.
  build     Synthesize or import all storyboard beats, strip WAV/C2PA noise chunks,
            level vocal RMS, mix procedural ambient score + sidechain + SFX, and
            write a 44.1 kHz Stereo WAV master + Remotion manifest (.ts or .json).
  probe     Locate ffprobe/ffmpeg (PATH or Remotion compositor), inspect encoded MP4
            streams/durations, and extract decoded proof PNG frames.
"""

from __future__ import annotations

import argparse
import asyncio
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
MIN_REQUEST_INTERVAL_SEC = 6.2
DEFAULT_GEMINI_MODELS = [
    "gemini-3.1-flash-tts-preview",
    "gemini-2.5-flash-preview-tts",
    "gemini-3.8-flash-tts",
    "gemini-2.5-pro-preview-tts",
]
LOCK_PATH = Path(tempfile.gettempdir()) / "cinematic_motion_gemini_tts.lock"
_EXHAUSTED_GEMINI_MODELS: set[str] = set()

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

DEFAULT_EDGE_VOICE_BY_GENDER = {
    "female": "id-ID-GadisNeural",
    "male": "id-ID-ArdiNeural",
    "neutral": "id-ID-GadisNeural",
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
    """Preserves full language/accent direction on pro/flash Gemini TTS without prompt leak."""
    tone_clean = (tone or "cheerful").strip()
    if "lite" in model.lower():
        return ""
    base = (director_prompt or "").strip()
    if not base:
        clean_dir = build_tone_instruction(tone_clean, gender).rstrip(":").strip()
    elif tone_clean and tone_clean.lower() not in base.lower():
        clean_dir = f"{build_tone_instruction(tone_clean, gender)} {base}"
    else:
        clean_dir = base
    return (
        f"Director note (do not read aloud): {clean_dir}\n"
        "Read ONLY the transcript below naturally:"
    )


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
    """Synthesizes a Gemini TTS clip, checks for prompt-leak duration anomalies, and returns 44.1 kHz audio (1.000x)."""
    active_models = [m for m in (models or DEFAULT_GEMINI_MODELS) if m not in _EXHAUSTED_GEMINI_MODELS]
    if not active_models:
        active_models = list(models or DEFAULT_GEMINI_MODELS)
    last_error = ""
    words = max(1, len(text.split()))
    max_reasonable_sec = max(4.5, words * 0.72 + 2.0)

    for m_idx, model in enumerate(active_models):
        active_prompt = normalize_gemini_director_prompt(director_prompt, model, gender, tone)
        minimal_prompt_override = False
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"

        for attempt in range(1, 5):
            if minimal_prompt_override:
                full_prompt = f"Read ONLY this line naturally in Indonesian:\n\n{text.strip()}"
            elif active_prompt.strip():
                full_prompt = active_prompt.rstrip() + "\n\n" + text.strip()
            else:
                full_prompt = text.strip()
            payload = {
                "contents": [{"parts": [{"text": full_prompt}]}],
                "generationConfig": {
                    "responseModalities": ["AUDIO"],
                    "speechConfig": {
                        "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}
                    },
                },
            }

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
                nz = np.where(np.abs(pcm) > 0.012)[0]
                active_dur = ((nz[-1] - nz[0]) / src_sr) if nz.size > 0 else (pcm.size / src_sr)
                if active_dur > max_reasonable_sec:
                    if not minimal_prompt_override:
                        print(
                            f"  [warn] Gemini prompt-leak check triggered on {model} ({active_dur:.2f}s > {max_reasonable_sec:.2f}s for {words} words); retrying minimal instruction...",
                            file=sys.stderr,
                        )
                        minimal_prompt_override = True
                        last_error = f"Duration anomaly {active_dur:.2f}s on {model}"
                        continue
                    if m_idx < len(active_models) - 1:
                        print(
                            f"  [warn] Repeated duration anomaly ({active_dur:.2f}s) on {model}; trying fallback model...",
                            file=sys.stderr,
                        )
                        last_error = f"Duration anomaly {active_dur:.2f}s on {model}"
                        break
                    print(
                        f"  [warn] Last fallback model {model} returned {active_dur:.2f}s for {words} words; keeping best clip.",
                        file=sys.stderr,
                    )

                write_mono_wav(out_wav_raw, pcm, src_sr)
                return resample_to_master(pcm, src_sr)

            body_snippet = resp.text[:400]
            if resp.status_code == 429:
                lower = body_snippet.lower()
                if "perday" in lower or "per day" in lower or "limit: 0" in lower:
                    print(
                        f"[rate-limit] {model} daily quota reached, caching exhaustion & switching fallback model...",
                        file=sys.stderr,
                    )
                    _EXHAUSTED_GEMINI_MODELS.add(model)
                    last_error = f"HTTP 429 from {url}: {body_snippet}"
                    break
                wait = min(35, 10 * attempt)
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


def synthesize_edge_clip(
    text: str,
    voice: str,
    out_wav_raw: Path,
    rate: str = "+10%",
    pitch: str = "+1Hz",
    gender: str = "neutral",
) -> tuple[np.ndarray, list[dict[str, Any]]]:
    """Synthesizes neural speech via Microsoft Edge TTS with exact WordBoundary telemetry."""
    import edge_tts

    chosen_voice = voice.strip() if ("Neural" in voice or "-" in voice) else DEFAULT_EDGE_VOICE_BY_GENDER.get(gender, "id-ID-GadisNeural")
    words_cache = out_wav_raw.with_suffix(".words.json")
    out_wav_raw.parent.mkdir(parents=True, exist_ok=True)
    tmp_mp3 = out_wav_raw.with_suffix(".tmp.mp3")

    async def _run() -> tuple[bytes, list[dict[str, Any]]]:
        communicate = edge_tts.Communicate(
            text,
            chosen_voice,
            rate=rate,
            pitch=pitch,
            boundary="WordBoundary",
        )
        audio_chunks: list[bytes] = []
        boundaries: list[dict[str, Any]] = []
        async for chunk in communicate.stream():
            ctype = chunk.get("type")
            if ctype == "audio":
                data = chunk.get("data")
                if data:
                    audio_chunks.append(data)
            elif ctype == "WordBoundary":
                offset_s = float(chunk.get("offset", 0)) / 10_000_000.0
                dur_s = float(chunk.get("duration", 0)) / 10_000_000.0
                boundaries.append(
                    {
                        "word": str(chunk.get("text", "")).strip(),
                        "startSec": round(offset_s, 4),
                        "endSec": round(offset_s + dur_s, 4),
                    }
                )
        return b"".join(audio_chunks), boundaries

    try:
        mp3_bytes, word_timings = asyncio.run(_run())
        if not mp3_bytes:
            raise RuntimeError(f"Edge TTS returned empty audio stream for voice {chosen_voice}")
        tmp_mp3.write_bytes(mp3_bytes)
        _, ffmpeg_bin = find_ffmpeg_tools()
        res = subprocess.run(
            [
                ffmpeg_bin,
                "-y",
                "-v",
                "error",
                "-i",
                str(tmp_mp3),
                "-ar",
                str(SR),
                "-ac",
                "1",
                "-c:a",
                "pcm_s16le",
                str(out_wav_raw),
            ],
            capture_output=True,
            text=True,
        )
        if res.returncode != 0 or not out_wav_raw.exists():
            raise RuntimeError(f"ffmpeg MP3->WAV decode failed ({res.returncode}): {res.stderr}")
        words_cache.write_text(json.dumps(word_timings, indent=2), encoding="utf-8")
    finally:
        tmp_mp3.unlink(missing_ok=True)

    pcm, src_sr = decode_tts_payload(out_wav_raw.read_bytes(), "audio/wav")
    write_mono_wav(out_wav_raw, pcm, src_sr)
    return resample_to_master(pcm, src_sr), word_timings


def load_cached_word_timings(cache_wav: Path) -> list[dict[str, Any]]:
    words_cache = cache_wav.with_suffix(".words.json")
    if words_cache.exists():
        try:
            data = json.loads(words_cache.read_text(encoding="utf-8"))
            if isinstance(data, list):
                return data
        except Exception:
            return []
    return []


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


def _peaking_eq_sos(center_hz: float, gain_db: float, q: float, fs: float = SR) -> np.ndarray:
    """Computes a stable biquad peaking EQ filter in second-order section format."""
    if abs(gain_db) < 1e-3:
        return np.array([[1.0, 0.0, 0.0, 1.0, 0.0, 0.0]], dtype=np.float64)
    a_lin = 10.0 ** (gain_db / 40.0)
    w0 = 2.0 * math.pi * center_hz / fs
    alpha = math.sin(w0) / (2.0 * max(0.1, q))
    cos_w0 = math.cos(w0)
    b0 = 1.0 + alpha * a_lin
    b1 = -2.0 * cos_w0
    b2 = 1.0 - alpha * a_lin
    a0 = 1.0 + alpha / a_lin
    a1 = -2.0 * cos_w0
    a2 = 1.0 - alpha / a_lin
    return np.array([[b0 / a0, b1 / a0, b2 / a0, 1.0, a1 / a0, a2 / a0]], dtype=np.float64)


def trim_and_polish_vocal_with_offset(sig: np.ndarray, thresh: float = 0.012) -> tuple[np.ndarray, float]:
    """Broadcast vocal mastering chain returning (mastered_pcm, leading_trim_seconds)."""
    b_hp, a_hp = signal.butter(2, 80.0 / (SR / 2.0), btype="high")
    sig = signal.lfilter(b_hp, a_hp, sig)

    sig = signal.sosfilt(_peaking_eq_sos(260.0, -1.5, 1.1, SR), sig)
    sig = signal.sosfilt(_peaking_eq_sos(3000.0, 0.8, 1.0, SR), sig)

    b_lp, a_lp = signal.butter(2, 13500.0 / (SR / 2.0), btype="low")
    sig = signal.lfilter(b_lp, a_lp, sig)

    # Smooth RMS envelope soft-knee compressor (15 ms attack window, 120 ms release, 2.6:1 above 0.16)
    win = max(16, int(0.015 * SR))
    rms_sq = np.convolve(sig**2, np.ones(win, dtype=np.float64) / win, mode="same")
    env = np.sqrt(np.maximum(rms_sq, 1e-12))
    rel_coeff = math.exp(-1.0 / (0.120 * SR))
    env_smooth = signal.lfilter([1.0 - rel_coeff], [1.0, -rel_coeff], env)
    comp_thr = 0.16
    ratio = 2.6
    over = env_smooth > comp_thr
    gain_env = np.ones_like(env_smooth)
    gain_env[over] = (comp_thr + (env_smooth[over] - comp_thr) / ratio) / np.maximum(env_smooth[over], 1e-9)
    sig = sig * gain_env

    idx = np.where(np.abs(sig) > thresh)[0]
    if idx.size == 0:
        return sig, 0.0
    s = max(0, int(idx[0]) - int(0.020 * SR))
    e = min(sig.size, int(idx[-1]) + int(0.050 * SR))
    clip = sig[s:e].copy()
    lead_trim_s = s / SR

    fade_in_n = min(int(0.012 * SR), clip.size // 4)
    fade_out_n = min(int(0.018 * SR), clip.size // 4)
    if fade_in_n > 1:
        u = np.linspace(0.0, 1.0, fade_in_n)
        clip[:fade_in_n] *= 0.5 - 0.5 * np.cos(np.pi * u)
    if fade_out_n > 1:
        u = np.linspace(0.0, 1.0, fade_out_n)
        clip[-fade_out_n:] *= 0.5 + 0.5 * np.cos(np.pi * u)

    rms = float(np.sqrt(np.mean(clip**2)) + 1e-9)
    target_rms = 0.195
    clip = clip * (target_rms / rms)
    pk = float(np.max(np.abs(clip)))
    if pk > 0.90:
        clip = clip * (0.90 / pk)
    return clip, lead_trim_s


def trim_and_polish_vocal(sig: np.ndarray, thresh: float = 0.012) -> np.ndarray:
    """Broadcast vocal mastering chain: 80 Hz HPF, de-box +3 kHz presence EQ, soft-knee compressor, tight trim, RMS leveling."""
    clip, _ = trim_and_polish_vocal_with_offset(sig, thresh=thresh)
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
        dur_bar = max(0.05, (e_i - s_i) / SR)
        env = np.minimum(lt / 0.24, 1.0) * np.minimum((dur_bar - lt) / 0.30, 1.0)
        chord = chords[b_idx % len(chords)]
        seg_l = np.zeros_like(lt)
        seg_r = np.zeros_like(lt)
        for ci, f in enumerate(chord):
            det = 1.0018 if ci % 2 == 0 else 0.9982
            seg_l += 0.13 * np.sin(2 * np.pi * f * lt) + 0.035 * np.sin(2 * np.pi * f * 2 * lt) + 0.012 * np.sin(2 * np.pi * f * 3 * lt)
            seg_r += 0.13 * np.sin(2 * np.pi * f * det * lt) + 0.035 * np.sin(2 * np.pi * f * 2 * det * lt) + 0.012 * np.sin(2 * np.pi * f * 3 * det * lt)
        root = float(chord[0]) / 2.0
        beat_phase = lt % beat_sec
        # Soft warm quarter-note sub pulse with 20 ms ramp so chords breathe smoothly under voiceover.
        bass_pulse = 0.62 + 0.38 * np.exp(-beat_phase * 4.5) * np.minimum(beat_phase / 0.020, 1.0)
        bass = 0.14 * np.sin(2 * np.pi * root * lt) * bass_pulse
        seg_pad_l[s_i:e_i] += (seg_l + bass) * env
        seg_pad_r[s_i:e_i] += (seg_r + bass) * env

    # Gentle warm Rhodes shimmer accents + subtle micro-shaker instead of piercing sine beeps
    eighth = beat_sec / 2.0
    n_steps = int(seg_sec / eighth)
    shaker_rng = np.random.default_rng(1337)
    b_shk, a_shk = signal.butter(2, [4200.0 / (SR / 2.0), 7800.0 / (SR / 2.0)], btype="band")
    for k in range(n_steps):
        if global_start_sec + k * eighth > pluck_stop:
            break
        s_i = int(k * eighth * SR)
        e_i = min(seg_samples, s_i + int(0.22 * SR))
        if e_i <= s_i:
            continue
        lt = np.arange(e_i - s_i, dtype=np.float64) / SR
        freq = float(arp_notes[k % len(arp_notes)]) * 0.5
        warm_bell = (
            0.032 * np.sin(2 * np.pi * freq * lt) + 0.008 * np.sin(2 * np.pi * freq * 2.0 * lt)
        ) * np.minimum(lt / 0.014, 1.0) * np.exp(-lt * 11.0)
        pan_l = 0.62 if k % 2 == 0 else 0.38
        seg_pad_l[s_i:e_i] += warm_bell * pan_l
        seg_pad_r[s_i:e_i] += warm_bell * (1.0 - pan_l)
        if k % 2 == 1:
            n_shk = e_i - s_i
            shk = signal.lfilter(b_shk, a_shk, shaker_rng.standard_normal(n_shk)) * 0.018 * np.exp(-lt * 65.0)
            seg_pad_l[s_i:e_i] += shk * 0.55
            seg_pad_r[s_i:e_i] += shk * 0.45

    return seg_pad_l, seg_pad_r


def generate_music_and_sfx(storyboard: dict[str, Any]) -> tuple[np.ndarray, np.ndarray, np.ndarray, np.ndarray]:
    total_sec = float(storyboard["totalSec"])
    total_samples = int(round(total_sec * SR))
    raw_prov = str(storyboard.get("provider", "")).strip().lower()
    enable_music = bool(storyboard.get("enableMusic", raw_prov != "foley"))
    enable_whoosh = bool(storyboard.get("enableTransitionWhoosh", enable_music))

    if enable_music:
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

        b_lp, a_lp = signal.butter(2, 2100.0 / (SR / 2.0), btype="low")
        pad_l = signal.lfilter(b_lp, a_lp, pad_l)
        pad_r = signal.lfilter(b_lp, a_lp, pad_r)
    else:
        pad_l = np.zeros(total_samples, dtype=np.float64)
        pad_r = np.zeros(total_samples, dtype=np.float64)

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

    b_foley_lp, a_foley_lp = signal.butter(2, 3400.0 / (SR / 2.0), btype="low")
    b_chime_lp, a_chime_lp = signal.butter(2, 2400.0 / (SR / 2.0), btype="low")

    def _mix_pan(s_i: int, e_i: int, sig: np.ndarray, gain: float, pan: float = 0.0) -> None:
        p_c = max(-0.85, min(0.85, float(pan)))
        gl = gain * math.sqrt(0.5 * (1.0 - p_c)) * 1.414
        gr = gain * math.sqrt(0.5 * (1.0 + p_c)) * 1.414
        sfx_l[s_i:e_i] += sig * gl
        sfx_r[s_i:e_i] += sig * gr

    def add_chime(sec: float, freqs: list[float], gain: float = 0.24, pan: float = 0.0) -> None:
        s_i = int(round(sec * SR))
        e_i = min(total_samples, s_i + int(0.42 * SR))
        if s_i < 0 or e_i <= s_i:
            return
        lt = np.arange(e_i - s_i, dtype=np.float64) / SR
        sig = np.zeros_like(lt)
        for fi, f in enumerate(freqs):
            delay = fi * 0.068
            mask = lt >= delay
            dlt = np.maximum(0.0, lt - delay)
            atk = np.minimum(dlt / 0.008, 1.0)
            note = 0.82 * np.sin(2 * np.pi * float(f) * dlt) + 0.16 * np.sin(2 * np.pi * float(f) * 2.0 * dlt)
            sig += mask * note * atk * np.exp(-dlt * 10.5)
        sig = signal.lfilter(b_chime_lp, a_chime_lp, sig)
        _mix_pan(s_i, e_i, sig, gain, pan)

    def add_tactile_click(sec: float, gain: float = 0.28, pan: float = 0.0) -> None:
        s_i = int(round(sec * SR))
        e_i = min(total_samples, s_i + int(0.036 * SR))
        if s_i < 0 or e_i <= s_i:
            return
        lt = np.arange(e_i - s_i, dtype=np.float64) / SR
        f_thud = 150.0 + 220.0 * np.exp(-lt * 190.0)
        phi = 2.0 * math.pi * np.cumsum(f_thud) / SR
        body = 0.72 * np.sin(phi) * np.exp(-lt * 165.0)
        tap = 0.28 * np.sin(2.0 * math.pi * 1320.0 * lt) * np.exp(-lt * 290.0)
        atk = np.minimum(lt / 0.0014, 1.0)
        sig = signal.lfilter(b_foley_lp, a_foley_lp, (body + tap) * atk)
        _mix_pan(s_i, e_i, sig, gain, pan)

    def add_soft_pop(sec: float, gain: float = 0.26, pan: float = 0.0) -> None:
        s_i = int(round(sec * SR))
        e_i = min(total_samples, s_i + int(0.055 * SR))
        if s_i < 0 or e_i <= s_i:
            return
        lt = np.arange(e_i - s_i, dtype=np.float64) / SR
        f_pop = 270.0 + 270.0 * (1.0 - np.exp(-lt * 95.0))
        phi = 2.0 * math.pi * np.cumsum(f_pop) / SR
        atk = np.minimum(lt / 0.004, 1.0)
        sig = np.sin(phi) * atk * np.exp(-lt * 68.0)
        sig = signal.lfilter(b_chime_lp, a_chime_lp, sig)
        _mix_pan(s_i, e_i, sig, gain, pan)

    def add_glass_tick(sec: float, gain: float = 0.22, pan: float = 0.0) -> None:
        s_i = int(round(sec * SR))
        e_i = min(total_samples, s_i + int(0.024 * SR))
        if s_i < 0 or e_i <= s_i:
            return
        lt = np.arange(e_i - s_i, dtype=np.float64) / SR
        atk = np.minimum(lt / 0.0012, 1.0)
        sig = (0.72 * np.sin(2.0 * math.pi * 1120.0 * lt) + 0.24 * np.sin(2.0 * math.pi * 1980.0 * lt)) * atk * np.exp(-lt * 240.0)
        sig = signal.lfilter(b_foley_lp, a_foley_lp, sig)
        _mix_pan(s_i, e_i, sig, gain, pan)

    if enable_whoosh:
        for ts in storyboard.get("transitions", []):
            add_whoosh(float(ts))

    for cue in storyboard.get("sfxCues", []):
        ctype = str(cue.get("type", "tactile_click"))
        sec = float(cue["sec"])
        gain = float(cue.get("gain", 0.26))
        pan = float(cue.get("pan", 0.0))
        if ctype in ("chime", "confirm_chime"):
            freqs = cue.get("freqs", [523.25, 783.99])
            add_chime(sec, freqs, gain, pan)
        elif ctype == "whoosh":
            if enable_whoosh or bool(cue.get("force", False)):
                add_whoosh(sec, float(cue.get("dur", 0.36)), gain)
        elif ctype == "soft_pop":
            add_soft_pop(sec, gain, pan)
        elif ctype == "glass_tick":
            add_glass_tick(sec, gain, pan)
        else:
            add_tactile_click(sec, gain, pan)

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
    if val in ("foley", "edge", "elevenlabs", "openai", "local", "custom-wav", "gemini"):
        return val
    if not val:
        raise RuntimeError(
            "Voice provider not specified. Choose --provider foley | edge | elevenlabs | openai | local | custom-wav | gemini "
            "(note: gemini requires explicit --accept-gemini-tos)."
        )
    raise RuntimeError(f"Unsupported TTS provider: {val}")


def cmd_audition(args: argparse.Namespace) -> None:
    provider = resolve_provider_choice(args.provider)
    out_dir = Path(args.output_dir).resolve()
    out_dir.mkdir(parents=True, exist_ok=True)
    voices = [v.strip() for v in args.voices.split(",") if v.strip()]
    results = []

    if provider == "edge":
        rate = getattr(args, "edge_rate", "+0%") or "+0%"
        pitch = getattr(args, "edge_pitch", "+1Hz") or "+1Hz"
        for v in voices:
            out_path = out_dir / f"audition_{v}.wav"
            resampled, _ = synthesize_edge_clip(
                text=args.text,
                voice=v,
                out_wav_raw=out_path,
                rate=rate,
                pitch=pitch,
                gender=args.gender,
            )
            results.append({"voice": v, "path": str(out_path), "durationSec": round(resampled.size / SR, 3)})
    elif provider == "gemini":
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


def _norm_tok(token: str) -> str:
    return re.sub(r"[^a-z0-9]", "", token.lower())


def _compute_cue_frames(
    text: str,
    cue_words: list[str] | None,
    vo_start_frame: int,
    vo_end_frame: int,
    word_timings: list[dict[str, Any]] | None = None,
    fps: int = 30,
) -> dict[str, int]:
    """Maps cue keywords to exact WordBoundary frame timestamps when available, else proportional text frames."""
    out: dict[str, int] = {}
    if not cue_words:
        return out
    lower_text = text.lower()
    span = max(1, vo_end_frame - vo_start_frame)
    t_len = max(1, len(text))
    wt_norm = [_norm_tok(str(w.get("word", ""))) for w in (word_timings or [])]

    for kw in cue_words:
        kw_s = str(kw).strip()
        if not kw_s:
            continue
        matched_f: int | None = None
        if word_timings:
            kw_toks = [_norm_tok(t) for t in kw_s.split() if _norm_tok(t)]
            if kw_toks:
                kw_joined = "".join(kw_toks)
                n_k = len(kw_toks)
                # 1) Exact contiguous multi-word or hyphen-joined phrase match
                for i in range(len(wt_norm)):
                    window_slice = wt_norm[i : min(len(wt_norm), i + n_k + 1)]
                    if wt_norm[i : i + n_k] == kw_toks or (len(kw_joined) >= 4 and kw_joined in "".join(window_slice)):
                        matched_f = int(round(float(word_timings[i]["startSec"]) * fps))
                        break
                # 2) Fallback to primary token match inside word boundaries
                if matched_f is None:
                    first_tok = kw_toks[0]
                    for i, wn in enumerate(wt_norm):
                        if wn == first_tok or (len(first_tok) >= 4 and first_tok in wn):
                            matched_f = int(round(float(word_timings[i]["startSec"]) * fps))
                            break
        if matched_f is not None:
            out[kw_s] = max(vo_start_frame, min(max(vo_start_frame, vo_end_frame - 1), matched_f))
        else:
            pos = lower_text.find(kw_s.lower())
            frac = 0.0 if pos < 0 else min(0.95, max(0.0, pos / t_len))
            out[kw_s] = int(round(vo_start_frame + frac * span))
    return out


def cmd_build(args: argparse.Namespace) -> None:
    sb_path = Path(args.storyboard).resolve()
    if not sb_path.exists():
        raise FileNotFoundError(f"Storyboard not found: {sb_path}")
    storyboard = json.loads(sb_path.read_text(encoding="utf-8"))

    fps = int(storyboard.get("fps", 30))
    tight_pack = bool(getattr(args, "tight_pack", False) or storyboard.get("tightPack", False))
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
    resolved_provider = None if raw_provider == "custom-wav" else resolve_provider_choice(raw_provider)
    if args.provider:
        storyboard["provider"] = resolved_provider or raw_provider
    edge_rate = str(getattr(args, "edge_rate", "") or storyboard.get("edgeRate", "+0%"))
    edge_pitch = str(getattr(args, "edge_pitch", "") or storyboard.get("edgePitch", "+1Hz"))
    api_key: str | None = None
    synthesized: list[dict[str, Any]] = []

    # Pass 1: Load or synthesize every scene clip at native 1.000x speed and polish vocals (or bypass TTS in foley mode).
    for sc in scenes:
        sid = str(sc["id"])
        text = str(sc.get("text", "") or sc.get("captionText", ""))
        if resolved_provider == "foley":
            dur = float(sc.get("durationSec") or 0.0)
            if dur <= 0.0:
                dur = max(2.0, float(sc.get("maxEndSec", 5.0)) - float(sc.get("startSec", 0.0)))
            synthesized.append(
                {
                    "sc": sc,
                    "clip": np.zeros(0, dtype=np.float64),
                    "dur": dur,
                    "raw_words": [],
                    "lead_trim_s": 0.0,
                    "is_foley": True,
                }
            )
            continue

        clip_raw = cache_dir / f"{voice}_{sid}.wav"
        raw_words: list[dict[str, Any]] = []

        if args.reuse_cached and clip_raw.exists():
            raw_44k = load_cached_44k(clip_raw)
            raw_words = load_cached_word_timings(clip_raw)
        elif raw_provider == "custom-wav":
            custom_src = sc.get("audioFile")
            src_path = (sb_path.parent / custom_src).resolve() if custom_src else (cache_dir / f"{sid}.wav")
            if not src_path.exists() and clip_raw.exists():
                src_path = clip_raw
            if not src_path.exists():
                raise FileNotFoundError(f"Missing custom WAV for scene {sid}: {src_path}")
            raw_44k = load_cached_44k(src_path)
            raw_words = load_cached_word_timings(src_path)
        else:
            provider = resolved_provider
            if provider == "edge":
                raw_44k, raw_words = synthesize_edge_clip(
                    text=text,
                    voice=voice,
                    out_wav_raw=clip_raw,
                    rate=str(sc.get("edgeRate") or edge_rate),
                    pitch=str(sc.get("edgePitch") or edge_pitch),
                    gender=gender,
                )
            elif provider == "gemini":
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

        clip, lead_trim_s = trim_and_polish_vocal_with_offset(raw_44k)
        synthesized.append(
            {
                "sc": sc,
                "clip": clip,
                "dur": clip.size / SR,
                "raw_words": raw_words,
                "lead_trim_s": lead_trim_s,
                "is_foley": False,
            }
        )

    # Pass 2: Audio-First Tight Packing (deterministic integer-frame scene windows + zero dead air).
    placements: list[dict[str, Any]] = []
    auto_cut_secs: list[float] = []
    scene_bounds_sec: dict[str, tuple[float, float]] = {}

    if tight_pack:
        lead_in_s = float(storyboard.get("leadInSec", 0.25))
        default_breath = float(storyboard.get("defaultBreathSec", 0.30))
        outro_tail_s = float(storyboard.get("outroTailSec", 1.50))
        cursor_s = lead_in_s
        prev_cut_f = 0

        for i, item in enumerate(synthesized):
            sc = item["sc"]
            dur = float(item["dur"])
            sid = str(sc["id"])
            scene_key = str(sc.get("sceneKey") or f"S{sid}")
            is_last = i == len(synthesized) - 1

            if item.get("is_foley"):
                dur_f = max(24, int(round(dur * fps)))
                scene_start_f = prev_cut_f
                scene_end_f = scene_start_f + dur_f
                vo_start_s = scene_start_f / fps
                vo_end_s = scene_end_f / fps
                max_end_s = vo_end_s
                prev_cut_f = scene_end_f
                if is_last:
                    total_frames = scene_end_f
                    total_sec = total_frames / fps
                else:
                    auto_cut_secs.append(round(scene_end_f / fps, 3))
            else:
                vo_start_s = cursor_s
                vo_end_s = vo_start_s + dur
                scene_start_f = prev_cut_f

                if is_last:
                    total_frames = int(math.ceil((vo_end_s + outro_tail_s) * fps))
                    total_sec = total_frames / fps
                    scene_end_f = total_frames
                    max_end_s = total_sec
                else:
                    breath_after = float(sc.get("breathAfterSec", default_breath))
                    if breath_after > 0.80 and not sc.get("allowLongPause", False):
                        raise RuntimeError(
                            f"Dead-air gap too wide after scene {sid} ({breath_after:.2f}s > 0.80s); reduce breathAfterSec or set allowLongPause=true."
                        )
                    pre_cut_s = min(0.16, max(0.06, breath_after * 0.45))
                    cut_f = max(prev_cut_f + 24, int(math.ceil(vo_end_s * fps)), int(round((vo_end_s + pre_cut_s) * fps)))
                    scene_end_f = cut_f
                    max_end_s = cut_f / fps
                    next_vo_start = max(vo_end_s + breath_after, (cut_f + 4) / fps)
                    if next_vo_start - vo_end_s > 0.80 and not sc.get("allowLongPause", False):
                        next_vo_start = min(vo_end_s + 0.72, next_vo_start)
                    cursor_s = next_vo_start
                    prev_cut_f = cut_f
                    auto_cut_secs.append(round(cut_f / fps, 3))

            s_win_start = scene_start_f / fps
            s_win_end = scene_end_f / fps
            scene_bounds_sec[sid] = (s_win_start, s_win_end)
            scene_bounds_sec[scene_key] = (s_win_start, s_win_end)
            placements.append(
                {
                    **item,
                    "start_s": vo_start_s,
                    "end_s": vo_end_s,
                    "max_end_s": max_end_s,
                    "scene_start_f": scene_start_f,
                    "scene_dur_f": scene_end_f - scene_start_f,
                    "scene_end_f": scene_end_f,
                    "scene_key": scene_key,
                }
            )

        storyboard["totalSec"] = total_sec
        if storyboard.get("autoTransitionSfx", False) and auto_cut_secs:
            existing_ts = [float(t) for t in storyboard.get("transitions", [])]
            for ct in auto_cut_secs:
                if not any(abs(ct - et) < 0.30 for et in existing_ts):
                    existing_ts.append(ct)
            storyboard["transitions"] = sorted(existing_ts)

        raw_bpm_segs = storyboard.get("bpmSegments") or []
        resolved_bpm_segs = []
        for seg in raw_bpm_segs:
            seg_copy = dict(seg)
            if "startScene" in seg_copy and str(seg_copy["startScene"]) in scene_bounds_sec:
                seg_copy["startSec"] = scene_bounds_sec[str(seg_copy["startScene"])][0]
            if "endScene" in seg_copy and str(seg_copy["endScene"]) in scene_bounds_sec:
                seg_copy["endSec"] = scene_bounds_sec[str(seg_copy["endScene"])][1]
            resolved_bpm_segs.append(seg_copy)
        if resolved_bpm_segs:
            storyboard["bpmSegments"] = resolved_bpm_segs
    else:
        total_sec = float(storyboard["totalSec"])
        total_frames = int(round(total_sec * fps))
        for item in synthesized:
            sc = item["sc"]
            dur = float(item["dur"])
            sid = str(sc["id"])
            scene_key = str(sc.get("sceneKey") or f"S{sid}")
            start_s = float(sc["startSec"])
            max_end_s = float(sc["maxEndSec"])
            s_f = int(round(start_s * fps))
            e_f = int(round(max_end_s * fps))
            placements.append(
                {
                    **item,
                    "start_s": start_s,
                    "end_s": start_s + dur,
                    "max_end_s": max_end_s,
                    "scene_start_f": s_f,
                    "scene_dur_f": max(1, e_f - s_f),
                    "scene_end_f": e_f,
                    "scene_key": scene_key,
                }
            )

    resolved_sfx = []
    for cue in storyboard.get("sfxCues", []):
        c_copy = dict(cue)
        sc_ref = c_copy.get("scene")
        if sc_ref and str(sc_ref) in scene_bounds_sec:
            c_copy["sec"] = round(scene_bounds_sec[str(sc_ref)][0] + float(c_copy.get("offsetSec", 0.0)), 4)
        resolved_sfx.append(c_copy)
    if resolved_sfx:
        storyboard["sfxCues"] = resolved_sfx

    total_samples = int(round(total_sec * SR))
    music_l, music_r, sfx_l, sfx_r = generate_music_and_sfx(storyboard)

    vo_track = np.zeros(total_samples, dtype=np.float64)
    vo_activity = np.zeros(total_samples, dtype=np.float64)
    clips_meta: list[dict[str, Any]] = []
    scene_windows: dict[str, dict[str, Any]] = {}
    overruns: list[str] = []
    prev_end = 0.0

    for pl in placements:
        sc = pl["sc"]
        clip = pl["clip"]
        dur = float(pl["dur"])
        sid = str(sc["id"])
        scene_key = str(pl["scene_key"])
        text = str(sc.get("text", "") or sc.get("captionText", ""))
        caption_text = str(sc.get("captionText", "") or "")
        start_s = float(pl["start_s"])
        end_s = float(pl["end_s"])
        max_end_s = float(pl["max_end_s"])
        breath = 0.0 if pl.get("is_foley") else (start_s - prev_end if prev_end > 0 else start_s)

        if not pl.get("is_foley") and end_s > max_end_s + 1e-4:
            overruns.append(f"Scene {sid} ({scene_key}): {end_s:.2f}s > {max_end_s:.2f}s (dur={dur:.2f}s)")

        s_idx = int(round(start_s * SR))
        e_idx = min(total_samples, s_idx + clip.size)
        if e_idx > s_idx:
            vo_track[s_idx:e_idx] += clip[: e_idx - s_idx]
            d_s = max(0, s_idx - int(0.14 * SR))
            d_e = min(total_samples, e_idx + int(0.18 * SR))
            vo_activity[d_s:d_e] = 1.0

        vo_start_f = int(round(start_s * fps))
        vo_end_f = int(round(end_s * fps))
        lead_trim_s = float(pl.get("lead_trim_s", 0.0))
        shifted_words: list[dict[str, Any]] = []
        for wt in (pl.get("raw_words") or []):
            w_text = str(wt.get("word", "")).strip()
            if not w_text:
                continue
            w_s = max(start_s, min(end_s, start_s + float(wt.get("startSec", 0.0)) - lead_trim_s))
            w_e = max(w_s + 0.04, min(end_s, start_s + float(wt.get("endSec", 0.0)) - lead_trim_s))
            shifted_words.append(
                {
                    "word": w_text,
                    "startSec": round(w_s, 3),
                    "endSec": round(w_e, 3),
                }
            )
        modes = [str(m) for m in (sc.get("modes") or [])]
        stage = str(sc.get("stage") or "")
        cue_frames = _compute_cue_frames(
            text,
            sc.get("cueWords"),
            vo_start_f,
            vo_end_f,
            word_timings=shifted_words or None,
            fps=fps,
        )
        for ck, off_sec in (sc.get("cueSec") or {}).items():
            cue_frames[str(ck)] = int(pl["scene_start_f"]) + int(round(float(off_sec) * fps))

        if pl.get("is_foley"):
            print(
                f"  S{sid} [{scene_key}]: win={pl['scene_start_f']}..{pl['scene_end_f']}f ({pl['scene_dur_f']}f) | "
                f"foley {start_s:5.2f}s -> {end_s:5.2f}s | dur={dur:4.2f}s"
            )
        else:
            print(
                f"  S{sid} [{scene_key}]: win={pl['scene_start_f']}..{pl['scene_end_f']}f ({pl['scene_dur_f']}f) | "
                f"VO {start_s:5.2f}s -> {end_s:5.2f}s | dur={dur:4.2f}s | "
                f"breath={breath:4.2f}s | headroom={max_end_s - end_s:+.2f}s | words={len(shifted_words)} | 1.000x"
            )
        prev_end = end_s
        clips_meta.append(
            {
                "id": sid,
                "sceneKey": scene_key,
                "startSec": round(start_s, 3),
                "endSec": round(end_s, 3),
                "durationSec": round(dur, 3),
                "startFrame": vo_start_f,
                "endFrame": vo_end_f,
                "durationFrames": max(1, vo_end_f - vo_start_f),
                "modes": modes,
                "stage": stage,
                "text": text,
                "captionText": caption_text,
                "cueFrames": cue_frames,
                "wordTimings": shifted_words,
            }
        )
        scene_windows[scene_key] = {
            "id": sid,
            "sceneKey": scene_key,
            "from": int(pl["scene_start_f"]),
            "durationInFrames": int(pl["scene_dur_f"]),
            "startSec": round(pl["scene_start_f"] / fps, 3),
            "endSec": round(pl["scene_end_f"] / fps, 3),
            "voStartFrame": vo_start_f,
            "voEndFrame": vo_end_f,
            "modes": modes,
            "stage": stage,
            "captionText": caption_text,
            "cueFrames": cue_frames,
        }

    if overruns:
        raise RuntimeError(
            "Overruns detected (shorten script copy, never apply atempo): " + "; ".join(overruns)
        )

    win = int(0.14 * SR)
    smooth_act = np.convolve(vo_activity, np.ones(win) / win, mode="same")
    base_bed = float(storyboard.get("musicGain", 0.15))
    duck_amt = float(storyboard.get("duckGain", 0.09))
    music_gain = base_bed - duck_amt * np.clip(smooth_act, 0.0, 1.0)

    has_music = bool(storyboard.get("enableMusic", resolved_provider != "foley"))
    sfx_mix = 0.62 if (resolved_provider == "foley" and not has_music) else 0.34
    n_mix = min(total_samples, vo_track.size, music_l.size, sfx_l.size)
    mix_l = vo_track[:n_mix] * 0.98 + music_l[:n_mix] * music_gain[:n_mix] + sfx_l[:n_mix] * sfx_mix
    mix_r = vo_track[:n_mix] * 0.98 + music_r[:n_mix] * music_gain[:n_mix] + sfx_r[:n_mix] * sfx_mix

    mix_l = np.tanh(mix_l * 1.02) * 0.96
    mix_r = np.tanh(mix_r * 1.02) * 0.96
    tail = int(0.22 * SR) if resolved_provider == "foley" else int(0.55 * SR)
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
        out_manifest.write_text(
            json.dumps(
                {
                    "fps": fps,
                    "totalFrames": total_frames,
                    "totalSec": round(total_sec, 3),
                    "clips": clips_meta,
                    "sceneWindows": scene_windows,
                },
                indent=2,
            ),
            encoding="utf-8",
        )
    else:
        rel_audio = storyboard.get("audioPublicPath", f"audio/{out_wav.name}")
        ts_lines = [
            "// Auto-generated 1.000x Beat-Locked Studio Audio Manifest",
            f"export const MASTER_FPS = {fps};",
            f"export const MASTER_TOTAL_FRAMES = {total_frames};",
            f"export const MASTER_TOTAL_SEC = {round(total_sec, 3)};",
            "",
            "export interface VoiceoverWordTiming {",
            "  word: string;",
            "  startSec: number;",
            "  endSec: number;",
            "}",
            "",
            "export interface VoiceoverSceneClip {",
            "  id: string;",
            "  sceneKey: string;",
            "  file: string;",
            "  startSec: number;",
            "  endSec: number;",
            "  durationSec: number;",
            "  startFrame: number;",
            "  endFrame: number;",
            "  durationFrames: number;",
            "  modes: string[];",
            "  stage: string;",
            "  text: string;",
            "  captionText?: string;",
            "  cueFrames: Record<string, number>;",
            "  wordTimings?: VoiceoverWordTiming[];",
            "}",
            "",
            "export interface SceneWindowSpec {",
            "  id: string;",
            "  sceneKey: string;",
            "  from: number;",
            "  durationInFrames: number;",
            "  startSec: number;",
            "  endSec: number;",
            "  voStartFrame: number;",
            "  voEndFrame: number;",
            "  modes: string[];",
            "  stage: string;",
            "  captionText?: string;",
            "  cueFrames: Record<string, number>;",
            "}",
            "",
        ]
        enr = [{**c, "file": rel_audio} for c in clips_meta]
        ts_lines.append(
            f"export const VOICEOVER_CLIPS: VoiceoverSceneClip[] = {json.dumps(enr, indent=2)};"
        )
        ts_lines.append("")
        ts_lines.append(
            f"export const SCENE_WINDOWS: Record<string, SceneWindowSpec> = {json.dumps(scene_windows, indent=2)};"
        )
        out_manifest.write_text("\n".join(ts_lines) + "\n", encoding="utf-8")

    print(f"Success! Wrote studio master WAV ({total_sec:.2f}s / {total_frames}f @ {fps}fps) to: {out_wav}")
    print(f"Success! Wrote timing manifest to: {out_manifest}")

    if getattr(args, "cleanup_cache", False) and cache_dir.exists():
        removed_wavs = 0
        for cached_wav in cache_dir.glob("*.wav"):
            cached_wav.unlink(missing_ok=True)
            removed_wavs += 1
        for cached_words in cache_dir.glob("*.words.json"):
            cached_words.unlink(missing_ok=True)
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
        choices=["edge", "elevenlabs", "openai", "local", "gemini"],
        help="TTS backend to synthesize sample voices with.",
    )
    p_aud.add_argument("--text", required=True, help="Sample sentence to speak.")
    p_aud.add_argument("--voices", required=True, help="Comma-separated voice names/IDs.")
    p_aud.add_argument("--gender", choices=["female", "male", "neutral"], default="neutral", help="Voice gender.")
    p_aud.add_argument("--tone", default="cheerful", help="Vocal tone (cheerful, energetic, calm, serious, warm).")
    p_aud.add_argument("--director-prompt", default="", help="Optional additional vocal acting direction.")
    p_aud.add_argument("--local-tts-cmd", default="", help="Command template when --provider local.")
    p_aud.add_argument("--edge-rate", default="+0%", help="Edge TTS speaking rate offset (default +0%%).")
    p_aud.add_argument("--edge-pitch", default="+1Hz", help="Edge TTS pitch offset (default +1Hz).")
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
        choices=["foley", "edge", "elevenlabs", "openai", "local", "custom-wav", "gemini"],
        default="",
        help="Override audio/TTS backend defined in storyboard.json ('foley' for clean UI SFX only).",
    )
    p_bld.add_argument("--gender", choices=["female", "male", "neutral"], default="", help="Override voice gender.")
    p_bld.add_argument("--tone", default="", help="Override vocal tone (cheerful, energetic, calm, serious).")
    p_bld.add_argument("--local-tts-cmd", default="", help="Command template for --provider local.")
    p_bld.add_argument("--edge-rate", default="", help="Override Edge TTS rate offset (e.g. +0%%).")
    p_bld.add_argument("--edge-pitch", default="", help="Override Edge TTS pitch offset (e.g. +1Hz).")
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
        "--tight-pack",
        action="store_true",
        help="Measure actual 1.000x TTS clip lengths and pack scene windows tightly without dead air, exporting SCENE_WINDOWS + cueFrames.",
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
