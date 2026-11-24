# `code-to-motion` (Motion From Your Code)

Turn live **React, Next.js, Tailwind CSS, and Vanilla CSS** repositories into studio-grade MP4 videos for **product launches**, **feature explainers**, and **step-by-step interactive user tutorials**, powered by Remotion 4.x, real WebGL 3D iPhone mockups, optical macro cinematography, natural `1.000x` Gemini Flash Native Audio TTS, and hybrid **Local GPU vs GitHub Actions cloud rendering**.

Instead of recording fragile screen captures or drawing generic Dribbble placeholders, `code-to-motion` audits your live application components, design tokens, modals, forms, and workflows directly from source code and compiles deterministic TSX motion compositions with pixel-authentic parity.

---

## 1. Interactive Mode Switches & Effectiveness Guide

Use **`--flags`** directly in Antigravity (`agy`) or any AI coding CLI (`Use code-to-motion --promo --context --landscape --highlight-inplace`), or omit flags to pick interactively via `ask_question`. Leading `/` prefixes are avoided because `/` triggers Antigravity's built-in slash-command menu.

### A. Story & Purpose Mode (`--promo` vs `--explainer` vs `--tutorial`)
| Switch | Mode & Story Flow | Effectiveness & Recommended Pairing |
| :--- | :--- | :--- |
| **`--promo`** *(Default)* | **Promotional & Launch**: `Pain hook -> live feature payoff -> CTA outro`. | Optimal for acquisition campaigns, product launches, and punchy social cuts (`15s - 45s`). Pair with `--context` + `--portrait` + `--highlight-inplace`. |
| **`--explainer`** | **Interactive Feature Explainer**: Reveals under-the-hood mechanics with animated data flows, business rules, and real KPIs. | Optimal for explaining technical moat features (anti-oversell sync, costing formulas, RBAC locks) in plain language. Pair with `--context` + `--highlight-annotated` or `--highlight-popup`. |
| **`--tutorial`** | **Step-by-Step User Usage Tutorial & Onboarding SOP**: Click-by-click guidance across live screens (plan selection, OTP signup, 3D iPhone QRIS pay, guided onboarding, staff invite). | Eliminates onboarding confusion, lowers support tickets, and speeds up user activation. Pair with `--highlight-inplace` + `--context` (or `--caption`) + `IPhone3DMockup`. |

### B. Text & Voiceover Mode (`--context` vs `--caption`)
| Switch | Visual Behavior | Effectiveness & When to Use |
| :--- | :--- | :--- |
| **`--context`** *(Default)* | Renders proportional **26-30px Title-Case Sans context lead** + large metallic headline summarizing strategic value/step context, while VO speaks fuller detail. Zero top-of-screen pill badges. | **Highest clarity & retention** when sound is ON (promos, explainers, step-by-step tutorials). Eliminates cognitive fatigue from reading word-for-word transcripts over active UI demos. |
| **`--caption`** | Renders active word-by-word `SyncedCaptionOverlay` synced to exact word offsets in `audioManifest.ts` (plus clean context kicker). | **Highest mute-feed completion** for LinkedIn, Instagram Stories, and silent autoplay feeds where accessibility and mute viewers dominate. |

### C. Aspect Ratio & Framing Geometry Mode (`--portrait` vs `--landscape`)
| Switch | Viewport & Camera Geometry | Effectiveness & When to Use |
| :--- | :--- | :--- |
| **`--portrait`** *(9:16)* | `1080x1920` vertical canvas; macro `UnifiedPageCamera` closes into `1.24x - 1.78x` on desktop components so 13px UI typography reads crisp on phones; `IPhone3DMockup` scales `0.78x - 0.90x`. | Optimal for TikTok, Instagram Reels, YouTube Shorts, WhatsApp onboarding links, and mobile-first tutorials. |
| **`--landscape`** *(16:9)* | `1920x1080` widescreen canvas; `1.04x - 1.30x` framing with side-by-side space for full tables, dashboards, and `IPhone3DMockup` paired beside web views. | Optimal for Help Center docs, website hero embeds, YouTube explainers, sales decks, and multi-column workflow demos. |

### D. UI Highlight & Focus Mode (`--highlight-inplace` vs `--highlight-popup` vs `--highlight-annotated`)
| Switch | Component & Optical Physics | Effectiveness & When to Use |
| :--- | :--- | :--- |
| **`--highlight-inplace`** *(Default)* | `FocusRegion` keeps the highlighted KPI/card/input docked inside its authentic DOM grid slot while popping forward (`popScale 1.06-1.09`, glowing 2px key rim, `RimSweep` sheen) and softening siblings (`scale 0.955`, `opacity 0.28`, `blur 5.2px`). | Best for tutorials and live UI explainers so viewers stay oriented on *where* the button/card lives inside the real screen. |
| **`--highlight-popup`** | `FocusCard3D` lifts a detached enlarged card (`0.88x -> 1.04x`) over a dimmed frosted stage (`blur 6.5px`, `brightness 0.45`). | Best for dense finance tables, modal alerts, tax breakdowns, or small badges that need aggressive magnification. |
| **`--highlight-annotated`** | `FocusCard3D` with `annotationLabel` docked cleanly on the card top-left perimeter (`1.5px` accent rim, spring callout). | Best for explaining unfamiliar rules, compliance badges, or hidden automation steps visually. |
| **`--scroll_pop_up`** *(Combinable)* | `ScrollPopupSelect` animates tactile dropdown open -> list scroll sweep -> lock selection -> coordinated rack focus & zoom onto newly loaded content. | Essential whenever real UI workflows use role selectors, plan pickers, or category filters (`combine with --highlight-popup`). |

### E. Pro Cinematography & Timing Controls (Velocity, Optics, Rigs & Duration)
Customize every shot with genuine film-production controls mapped natively in `UnifiedPageCamera` and `audio_studio.py`:

| Flag | Supported Values / Presets | Engineering Behavior |
| :--- | :--- | :--- |
| **`--motion_curve`** | `hermite-c1`, `ease-bicubic`, `expo-snap`, `smooth-sweep`, `constant`, `linear`, `spring-settled`, `custom(x1,y1,x2,y2)` | Controls Graph-Editor velocity curves per scene or per keyframe segment (`step` holds for technical edits, bicubic/expo glides for Stripe/Apple motion). |
| **`--camera_angle`** *(or `--camera_angel`)* | `eye-level`, `frog-view`, `birds-eye`, `isometric`, `dutch-low`, `three-quarter`, `custom(rx,ry,rz,persp)` | Sets 3D camera projection pitch/yaw/roll and perspective focal depth (`-21 deg` monumental frog-view, `+24 deg` overhead, etc.). |
| **`--lens_focus`** | `f/1.4`, `f/1.8`, `f/2.8`, `f/4.0`, `f/5.6`, `f/8.0`, `f/11`, `rack(f1.8->f5.6)` | Optical Circle-of-Confusion f-stop simulation scaling sibling defocus blur (`13.5px` @ `f/1.4` bokeh -> `0px` @ `f/11` deep sharp), brightness, and vignette. |
| **`--camera_movement`** | `frog-to-front`, `bird-to-eye`, `dolly-push`, `dolly-pull`, `truck-pan`, `orbit-arc`, `pedestal-rise`, `pedestal-drop`, `steadicam-float` | Generates multi-knot camera paths automatically (`buildCameraMovementPath`), e.g. dramatic worm's-eye entrance sweeping up into clean front lock. |
| **`--camera_zoom`** | `macro-tight`, `medium-punch`, `subtle-breathe`, `custom(start,peak)` | Sets spotlight magnification coupled with logarithmic `perceptualZoom` + active `--motion_curve` velocity for natural human-eye acceleration. |
| **`--duration`** | `15s`, `30s`, `45s`, `60s`, `90s`, or custom `<N>s` | Runs `audio_studio.py budget --duration <N>s` to dynamically size scene frame counts, cut overlaps, and spoken WPM word caps without `atempo` distortion. |

---

## 2. Built for React, Tailwind CSS & Vanilla CSS Codebases

Rather than redrawing generic wireframes, `code-to-motion` extracts your exact styling tokens and interaction architecture:

1. **Tailwind CSS (`tailwind.config.*`, `@theme`)**: Maps palette tokens (`bg-slate-950`, primary/emerald/rose hex accents), border radii (`rounded-2xl`, `rounded-3xl`), typography families, and glass/backdrop rules straight into Remotion styles.
2. **Vanilla CSS (`globals.css`, `:root` variables, custom utility classes)**: Extracts custom variables, tactile Neumorphic light/dark shadows, button bevels, and badge borders into shared theme tokens so dark-mode and light-mode renders stay authentic to production.
3. **Interactive Component Extraction**: Audits JSX routes (`src/app/**/page.tsx`, modals, drawers, multi-step onboarding wizards, form validations) and drives deterministic frame animation using:
   - `UnifiedPageCamera`: C1-continuous Fritsch-Carlson spline camera + subtle Steadicam breathing + GPU bicubic sampling.
   - `IPhone3DMockup`: Real WebGL PBR 3D iPhone via `@remotion/three` & `three` with `SMOOTH_3D_SWEEP` cinematic angle rotation (`+-50 deg -> 0 deg`) for every mobile/biometric/scan/QRIS step.
   - `cinemaGlide`: 18-frame cubic Hermite directional optical whip-glide between scenes.
   - `audio_studio.py`: Gemini Flash Native Audio TTS at natural `1.000x` speed (zero pitch/cadence distortion) + synced WebAudio SFX + post-render `ffprobe` / PNG extraction.

---

## 3. Dynamic Rendering: Local GPU vs GitHub Actions Cloud

High-resolution Remotion compositions with WebGL 3D Three.js models (`IPhone3DMockup`) and `backdrop-filter` glass blur render fast on GPU hardware, but can stall low-spec CPU-only laptops. `scripts/render_director.py` resolves this automatically:

1. **Hardware Probe (`render_director.py detect`)**:
   - Inspects CPU threads, RAM, and GPU (`nvidia-smi` / Apple Silicon / DirectX).
   - Inspects GitHub connection status (`gh auth status` + git `origin` remote).
2. **Fast Path (Dedicated GPU Detected, e.g. NVIDIA / Apple Silicon)**:
   - Renders locally via ANGLE / Vulkan GPU acceleration (`--gl=angle --hardware-acceleration=if-possible`).
3. **Low-Spec Path (CPU-Only / <= 8 GB RAM / Integrated Graphics Only)**:
   - **Pre-Flight GitHub Gate**: If GitHub is not connected (`gh auth` missing or no `origin` remote), the agent asks the user to connect GitHub first (`gh auth login` + push repo).
   - Once connected, `render_director.py render --mode github` dispatches `.github/workflows/render-motion-video.yml` on `ubuntu-latest` (`2 vCPU / 7-16 GB RAM` on private repos or `4 vCPU` on public repos, auto-scaled via `nproc`) with required Chrome shared libs + `--gl=swangle --hardware-acceleration=disable`, then downloads the final MP4 via `gh run download`.

### Empirical Benchmark (`benchmark-sample`: 5s / 150f `1080x1920`, WebGL 3D iPhone + Spotlight UI)

| Environment | Concurrency & Pipeline | Measured Elapsed Time | Output Artifact |
| :--- | :--- | :--- | :--- |
| **Local NVIDIA GTX 1650 Ti** (`15.37 GB RAM`, warm cache) | `--gl=angle --hardware-acceleration=if-possible --concurrency=3` | **`27.1s`** | `3.3 MB` (`1080x1920`, `30 fps`, H.264) |
| **Local NVIDIA GTX 1650 Ti** (first-run cold Chromium download) | `--gl=angle --hardware-acceleration=if-possible --concurrency=3` | **`75.4s`** | `3.3 MB` (`1080x1920`, `30 fps`, H.264) |
| **GitHub Actions `ubuntu-latest` Cloud** (private repo `2 vCPU` runner, cold VM) | `--gl=swangle --hardware-acceleration=disable --concurrency=2` (`nproc`) | **`205s`** render step (**`241.1s`** end-to-end dispatch to download) | `2.8 MiB` (`2,924,654` bytes, `1080x1920`, `30 fps`, H.264) |

> **Key takeaway**: Local GPU rendering is **~7.5x faster** when a discrete GPU is available (`27.1s` vs `205s` for pure render), while GitHub Actions cloud offload reliably finishes WebGL 3D + Spotlight UI compositions with **pixel-identical output and zero laptop CPU/RAM load** for low-spec devices.

See `benchmark-sample/` for the self-contained 5-second WebGL 3D + React/Tailwind sample project used to benchmark local GPU vs GitHub Actions cloud rendering.

---

## 4. All-in-One Bundled Skills & Credits

Installing from this repository equips both `code-to-motion` and 18 open-source companion skills inside `skills/`:

| Suite | Included Skills | Role & Attribution |
| :--- | :--- | :--- |
| **Core Orchestrator** | `code-to-motion` | Codebase audit, React/Tailwind/CSS token extraction, cinematography engine, Gemini Flash TTS pipeline, `render_director.py`, CI workflow |
| **Remotion Engine** | `remotion-best-practices`, `remotion-create`, `remotion-render`, `remotion-markup`, `remotion-captions`, `remotion-multimedia`, `remotion-studio`, `remotion-docs` | Official Remotion (`remotion-dev/skills`) patterns, transitions, captions, Three.js, and rendering |
| **Marketing & Hooks** | `marketing-psychology`, `marketing-ideas`, `copywriting`, `product-marketing` | Open-source conversion psychology, objection busting, and persuasive scripting |
| **Anti-Slop Guard** | `antislop`, `antislop-copywriting`, `antislop-ui` | `miqdadbadjuber/anti-slop` typography, contrast, and zero-cliche copy rules |
| **Engineering Rigor** | `writing-plans`, `verification-before-completion`, `uv` | Multi-step planning, empirical artifact verification, and zero-setup Python CLI tooling |

---

## 5. Installation & Quick Start

### Windows (PowerShell)
```powershell
git clone https://github.com/velolynx-id/code-to-motion.git
cd code-to-motion
.\install.ps1 -Target antigravity   # or claude | codex | gemini | all
```

### macOS / Linux
```bash
git clone https://github.com/velolynx-id/code-to-motion.git
cd code-to-motion
chmod +x install.sh
./install.sh --target antigravity   # or claude | codex | gemini | all
```

### Prerequisites
- Node.js 20+ (`npx remotion`)
- [`uv`](https://docs.astral.sh/uv/) + `ffmpeg`/`ffprobe`
- `GEMINI_API_KEY` set in environment or `~/.env` (for voiceover generation via `audio_studio.py`)
- Optional [`gh`](https://cli.github.com/) CLI authenticated (`gh auth login`) for low-spec GitHub Actions cloud rendering

### License
MIT
