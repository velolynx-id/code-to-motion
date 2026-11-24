# Codebase Audit Protocol & Reusable Prompt Templates

## 1. Mandatory Target Codebase Audit (Execute Before Writing Scenes)

When invoked on any React, Next.js, Tailwind CSS, or Vanilla CSS repository, inspect the live application source FIRST so every pixel in Remotion matches real software:

1. **Locate App Routes & Real Feature Components**:
   - Inspect router pages (e.g. `src/app/**/page.tsx`, `src/pages/**`, `app/routes/**`, or React Native / mobile screens).
   - Inspect actual modals, multi-step drawers, forms, tables, buttons, progress bars, toast notifications, and conditional error/success states triggered during user workflows.
2. **Extract Real React + Tailwind CSS + Vanilla CSS Design Tokens**:
   - Inspect `tailwind.config.*`, `globals.css` / `index.css` / CSS Modules (`@theme`, `:root` custom properties, `.glass-panel`, Neumorphic or bordered card classes):
     - Surface background, card elevation, dark/light theme hex colors
     - Border widths/radii, box-shadows, backdrop-filter blur rules
     - Brand primary, emerald/success, amber/warning, and rose/danger accent hex colors
     - Exact sans-serif & monospace font stacks (`Inter`, `Plus Jakarta Sans`, etc.)
   - Map extracted tokens directly into `UnifiedPageCamera`, `FocusRegion`, `FocusCard3D`, `IPhone3DMockup` (`screenBg`, `fontFamily`), `CinematicKineticText` (`palette`, `fontSans`), and `SyncedCaptionOverlay` (`fontSans`, `accentColor`).
   - Either reuse pure CSS/Tailwind markup faithfully in Remotion TSX or compute deterministic layout styles inline so zero Tailwind JIT mismatch can break headless Chromium frames.
3. **Verify Domain Rules & Active Integrations**:
   - Check which payment gateways, OAuth providers, validation checks, OTP flows, RBAC guards, or API endpoints are ACTUALLY enabled in production code. Never invent unimplemented buttons or features.
4. **Sanitize & Simplify Copy**:
   - Replace all real tenant names, emails, phone numbers, internal DB IDs, and staff/product photos with safe synthetic aliases (`Brand Partner`, `owner@example.id`, synthetic SKU codes, clean vector artwork).
   - Translate developer jargon (`HTTP 409`, SQL errors, enum keys) into natural user-friendly phrasing.
   - Respect project hygiene rules (zero emojis and zero em dashes where specified).

---

## 2. Reusable Prompt Templates (With Mode Switches)

Include explicit switches (`--promo` or `--explainer` or `--tutorial`, `--context` or `--caption`, `--portrait` or `--landscape`, `--highlight-inplace` or `--highlight-popup` or `--highlight-annotated`) to skip pre-flight questions, or omit them to pick interactively via `ask_question`:

### Template A: `--promo` Mode (Promotional & Feature Launch, 15s to 30s)

```text
Create a motion video ([15 / 30] seconds) for "[FEATURE NAME]" using `--promo`, `--context`, `--portrait`, and `--highlight-inplace` (or swap `--caption`, `--landscape`, `--highlight-popup`).

Source Truth & Visual Standard:
- Audit the React + Tailwind/CSS implementation in `src/` at route `[ROUTE_PATH]` and match its real design tokens, components, and button states 100%.
- Follow `code-to-motion`: Unified Live-Page macro close-up (`1.24x - 1.78x` on `--portrait`, `1.04x - 1.30x` on `--landscape`), WebGL 3D iPhone if any mobile step exists, ZERO generic top pill badges, and 18-frame `cinemaGlide` transitions with C1 spline cameras.
- If `--context`: kinetic headlines highlight strategic context ONLY (proportional 26-30px Title-Case sans context lead + large metallic headline, zero verbatim repetition of spoken VO).
- If `--caption`: render active-word `SyncedCaptionOverlay` driven directly from `audioManifest.ts`.
- Run `render_director.py detect`: use GPU NVENC locally if available, or connect GitHub Actions first on CPU-only low-spec devices.

Story Arc:
- 0:00 - 0:03 (Hook): "[PAIN QUESTION OR BOLD CLAIM]"
- 0:03 - 0:24 (Live Feature Payoff): Highlight [STEP 1], [STEP 2], and [METRIC RESULT].
- Last 3s: Clean dark brand outro with logo + CTA `[YOUR_DOMAIN]`.
```

### Template B: `--explainer` Mode (Interactive Feature Explainer, 20s to 35s)

```text
Create a feature explainer motion video ([20 / 35] seconds) explaining how "[SYSTEM / MODULE NAME]" works behind the scenes using `--explainer`, `--context`, `--landscape` (or `--portrait`), and `--highlight-annotated`.

Required Clarity Flow:
1. Real problem scenario inside `[ROUTE_PATH]`
2. Trigger action in the UI -> backend/automation data flow indicators, business rules, and real live KPIs
3. Highlight impacted UI controls / KPI states with `FocusRegion` / `FocusCard3D`
4. Concrete business outcome + clean brand outro `[YOUR_DOMAIN]`

Use `code-to-motion` so every UI panel, badge, and Tailwind/CSS card style matches our actual codebase without generic mockups.
```

### Template C: `--tutorial` Mode (Step-by-Step User Usage Tutorial & Onboarding SOP, 30s to 60s)

```text
Create a step-by-step usage tutorial motion video ([30 / 45] seconds) guiding users click by click through "[WORKFLOW NAME]" (e.g. subscribe, checkout/QRIS, OTP registration, onboarding steps, staff invite) using `--tutorial`, `--context`, `--portrait`, and `--highlight-inplace` from our live flow in `src/`.

Required Interactive Journey (100% Authentic UI):
1. Hook + Starting Screen (`[START_ROUTE]`)
2. Step 1 Click / Selection (`[STEP1_COMPONENT]`, e.g. Plan Selection / Menu Filter)
3. Step 2 Form Input / Validation (`[STEP2_COMPONENT]`, e.g. Signup / OTP / Form Drawer)
4. Step 3 Confirmation / Mobile Action (`[STEP3_COMPONENT]` + WebGL 3D iPhone if mobile scan/verify)
5. Step 4 Guided Setup / Invite / Execution (`[STEP4_COMPONENT]`)
6. Done: Final Success State & Live Dashboard + Brand Outro (`[YOUR_DOMAIN]`)

Apply `code-to-motion` end to end (in-place spotlight focus so user stays oriented inside the full page, proportional context lockups, `1.000x` Gemini Flash TTS narration, keyframe PNG checks, and `render_director.py` GPU or GitHub Actions render).
```

### Template D: Mode Switch or Hardware/Cloud Re-Render

```text
Update the existing motion video in `video-marketing/` using `code-to-motion`:
- Switch text presentation to [`--context` / `--caption`], highlight style to [`--highlight-inplace` / `--highlight-popup` / `--highlight-annotated`], or aspect ratio to [`--portrait` / `--landscape`].
- Reuse cached `1.000x` Gemini TTS stems via `--reuse-cached` for unchanged beats.
- Render via `render_director.py render --mode auto` (uses GPU NVENC when available, or dispatches GitHub Actions SwANGLE cloud render if no GPU is connected), then `probe` and inspect key proof frames.
```
