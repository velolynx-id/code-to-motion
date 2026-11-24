# Mode Effectiveness, Use-Case Matrix, React/Tailwind/CSS Token Extraction & Hybrid Rendering

Complete strategy guide explaining **when and why each mode performs best**, how **code-to-motion** handles **Promos**, **Feature Explainers**, and **Step-by-Step User Tutorials**, how to map **React / Next.js + Tailwind CSS + Vanilla CSS** designs faithfully into Remotion, and when to choose **Local GPU vs GitHub Actions Cloud Rendering**.

---

## 1. Story & Purpose Modes (`--promo`, `--explainer`, `--tutorial`)

`code-to-motion` is NOT limited to social ad promos. Choose one of three first-class purpose modes directly in your prompt or via the `ask_question` pre-flight gate:

| Switch | Mode Name | Structure & Visual Focus | Effectiveness & Best Combinations |
| :--- | :--- | :--- | :--- |
| **`--promo`** | **Promotional & Launch** | `Hook masalah -> payoff fitur live -> outro CTA` (`15s - 45s`) | Scroll-stopping ad conversion & launch buzz. Pair with `--context` + `--portrait` + `--highlight-inplace` (TikTok/Reels/Shorts) or `--landscape` (Product Hunt/Hero). |
| **`--explainer`** | **Interactive Feature Explainer** | Cara kerja fitur/arsitektur di balik layar dengan indikator aliran data, rule, dan KPI riil (`20s - 45s`) | Membangun kepercayaan teknis & memperjelas mekanisme otomasi tanpa jargon. Pair with `--context` + `--highlight-annotated` atau `--highlight-popup`. |
| **`--tutorial`** | **Step-by-Step User Usage Tutorial & Onboarding SOP** | Panduan klik demi klik penggunaan aplikasi nyata (pilih paket, daftar/OTP, bayar/QRIS di iPhone 3D, onboarding bertahap, invite tim) agar user langsung paham alur tanpa bingung (`30s - 90s`) | Memangkas tiket support onboarding & mempercepat aktivasi user baru. Pair with `--highlight-inplace` + `--context` (atau `--caption` untuk modul belajar mandiri) dan `IPhone3DMockup` untuk step mobile. |

---

## 2. Mode Switches & Effectiveness Guide

### 2.1 Text & Voiceover Modes (`--context` vs `--caption`)

| Mode | How It Works | Effectiveness & Best Fit | Avoid When |
| :--- | :--- | :--- | :--- |
| **`--context`** *(Default)* | Gemini TTS voiceover speaks conversational narration at `1.000x`, while screen displays a **Proportional Title-Case Sans Context Lead + Large Metallic Display Headline** summarizing the strategic topic or value pillar. | **Highest clarity & perceived premium quality (Apple/Linear style)**. Eliminates cognitive friction caused by reading the exact words being spoken simultaneously while giving silent scrollers the value payoff in 0.4s. | Strict step-by-step accessibility transcripts where users expect exact spoken words on screen. |
| **`--caption`** | Gemini TTS voiceover pairs with **Synced Active-Word Captions** (`SyncedCaptionOverlay.tsx`) rendered directly from `VOICEOVER_CLIPS` timing metadata. | **Highest silent-scroll retention on fast TikTok/Reels tutorials** where exact button names or multi-step spoken commands benefit from word-by-word emphasis. | Dense UI tutorials where captions plus complex lower modals compete for the bottom third unless camera zoom clears `bottom: 284px`. |

### 2.2 Aspect & Framing Modes (`--portrait` vs `--landscape`)

| Mode | Canvas & Framing | Effectiveness & Best Fit | Mobile 3D Stage |
| :--- | :--- | :--- | :--- |
| **`--portrait`** (`1080x1920`) | Macro Close-Up (`1.24x - 1.78x`) dynamically tracking active components via C1 Hermite splines inside the upper-center clear zone (`0..1290px`). | **Essential for TikTok, Instagram Reels, Threads, YouTube Shorts**. Desktop screens zoomed out at `0.75x` fail completely on phones; macro tracking makes buttons, inputs, and charts feel tactile and readable on a 6-inch screen. | Centered `IPhone3DMockup` (`width: 470`, `translateY: -182`, sweeping `Â±50 deg -> 0 deg`). |
| **`--landscape`** (`1920x1080`) | Wide Cinema Stage (`1.04x - 1.30x`) showcasing multi-column tables, side-by-side dashboards, and lower-left typography (`left: 68px, bottom: 48px`). | **Best for Website Hero Embeds, SaaS Docs, YouTube Tutorials, Investor Pitch Decks** where spatial navigation context across sidebars and tables matters. | Asymmetric right-offset `IPhone3DMockup` (`translateX: +340px`, `width: 380`) so left-aligned headlines never collide. |

### 2.3 Highlight Modes (`--highlight-inplace` vs `--highlight-popup` vs `--highlight-annotated`)

| Mode | Mechanism (`UnifiedPageCamera.tsx`) | Effectiveness & Visual Impact | Ideal Scenario |
| :--- | :--- | :--- | :--- |
| **`--highlight-inplace`** *(Default)* | `FocusRegion` pops the active element forward right inside its real grid (`popScale 1.06 - 1.09`, luminous `2px` key rim, ambient glow halo, specular top sheen, `RimSweep`) while dimming/blurring siblings (`opacity 0.28`, `brightness 0.54`, `blur 5.2px`). | Preserves **100% authentic spatial context** (viewers see where the KPI or button lives inside your real product) while pulling eyes straight to the active target. | Pricing plan comparisons, live executive KPI dashboards, form sections, multi-step onboarding fields. |
| **`--highlight-popup`** | `FocusCard3D` lifts a detached, enlarged Z-space card into the center (`scaleIn 0.88 -> 1.04`, soft `blur(6.5px)` backdrop). | Maximizes **legibility of small dense components** (tax reconciliation rows, mobile alerts, mini charts) on vertical screens. | Showing fine-print rows, compact audit drawers, or quick before/after states. |
| **`--highlight-annotated`** | `FocusCard3D` with `annotationLabel` anchored cleanly onto the card border (`top: -16px, left: 24px`). | Adds **self-contained micro-explanation directly on the object** without cluttering screen edges with generic numbered scene pills. | Technical explainers (explaining automated rules, compliance formulas, or security locks in one glance). |

---

## 3. Extracting Real React + Tailwind CSS + Vanilla CSS Designs

Most SaaS apps combine React/Next.js TSX with Tailwind utility classes (`rounded-3xl`, `bg-card`, `shadow-xl`), `globals.css` custom properties (`--background`, `--card`, `--primary`), or custom CSS classes (Neumorphic shadows, glassmorphism, border tokens). **Follow this exact extraction workflow before coding scenes:**

1. **Inspect Style Sources in the Target Codebase**:
   - Check `tailwind.config.*`, `app/globals.css` / `src/index.css`, theme providers, and shared UI primitives (`components/ui/*`).
   - Extract exact tokens into `video-marketing/src/styles/tokens.ts`:
     - Surface hierarchy (`surfaceBase`, `surfaceRaised`, `surfaceInset`)
     - Exact border styles (`1px solid ...`), radii, and `box-shadow` stacks (preserve flat SaaS cards, crisp Light Mode paper cards, glassmorphic dark panels, or tactile Neumorphic shadows verbatim!)
     - Primary, success, warning, and danger accent hex values
     - Exact `font-sans` and `font-mono` names loaded via `@remotion/google-fonts`
2. **Translate Tailwind/CSS Components Faithfully to Deterministic Inline/CSS Styles**:
   - Avoid relying on unpredictable external runtime theme toggles inside Remotion frames; bind exact deterministic frame values (using `interpolate` / `spring`, NEVER CSS `transition` or `animate-pulse`, which cause frame flickering!).
   - Pass extracted palette & fonts directly into `UnifiedPageCamera`, `IPhone3DMockup`, `CinematicKineticText`, and `SyncedCaptionOverlay`.

---

## 4. Hybrid Hardware Rendering: Local GPU vs Low-Spec Cloud (GitHub Actions)

| Environment | Hardware Detected (`render_director.py`) | Pipeline & Flags | Expected Speed (45s 1080x1920 + WebGL 3D) |
| :--- | :--- | :--- | :--- |
| **Windows / Linux NVIDIA GPU** | Discrete NVIDIA (`nvidia-smi` present, e.g. GTX 1650 Ti / RTX) | `--hardware-acceleration=if-possible --gl=angle --concurrency=2..4` (`h264_nvenc` hardware encode + Direct3D11 WebGL decode) | **~1m 35s - 2m 00s** (~2.5 GB RAM at `concurrency=3`) |
| **macOS Apple Silicon** | ARM64 M1/M2/M3/M4 (`VideoToolbox` + Metal ANGLE) | `--hardware-acceleration=if-possible --gl=angle --concurrency=2..4` | **~1m - 1m 45s** |
| **Low-Spec CPU-Only Laptop** (`<= 8 GB RAM` / no GPU) | No discrete GPU detected | **GitHub Actions Preflight Gate**: checks `gh auth status` & `git remote`. If connected, dispatches `.github/workflows/render-motion-video.yml` cleanly on GitHub Ubuntu runners (`--gl=swangle --hardware-acceleration=disable --concurrency=$(nproc)` auto-handling `2 vCPU` private / `4 vCPU` public runners) and downloads final MP4 via `gh run download`. If unconnected, asks user to connect GitHub first! | Cloud offload (`~205s` step / `241s` end-to-end on private 2-vCPU runner for 5s 3D+UI benchmark; zero laptop CPU/RAM load) |


### 4.1 Pro Cinematography Pairing Matrix (`--motion_curve`, `--lens_focus`, `--camera_*`, `--scroll_pop_up`, `--duration`)

| Goal Scenario | Recommended Cinematography Combination | Why Enterprise Motion Teams Pair These |
| :--- | :--- | :--- |
| **Dramatic SaaS Hero Reveal** | `--promo --motion_curve=expo-snap --camera_movement=frog-to-front --camera_zoom=medium-punch --lens_focus=f/1.8` | Low worm's-eye elevation communicates architectural scale before snapping onto eye-level hero UI with shallow cinematic bokeh. |
| **Complex Selector / Role Setup Tutorial** | `--tutorial --highlight-inplace --scroll_pop_up --camera_movement=dolly-push --lens_focus=rack(f4.0->f1.8)` | Clicks dropdown, scrolls cleanly through real roles/tiers, locks selection, and rack-focuses straight to the unlocked panel. |
| **High-Trust Architecture Explainer** | `--explainer --motion_curve=hermite-c1 --camera_angle=isometric --lens_focus=f/5.6` | Deep editorial aperture (`f/5.6`) keeps data conduits & sibling nodes crisp while gliding seamlessly across C1 tangents. |
| **Schematics & Hard Spec Cutdown (`15s`)** | `--duration=15s --motion_curve=constant --camera_angle=eye-level --lens_focus=f/2.8` | Crisp frame-stepped velocity (`constant`) matches tight 15-second pacing with dynamic `audio_studio.py budget` word bounds (~30 words max). |
