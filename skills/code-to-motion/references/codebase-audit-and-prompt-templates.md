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

## 2. Reusable Prompt Templates (With Antigravity-Safe `--` Flag Switches)

Pass explicit flags (`--promo` | `--explainer` | `--tutorial`, `--context` | `--caption`, `--portrait` | `--landscape`, `--highlight-inplace` | `--highlight-popup` | `--highlight-annotated`, optional `--scroll_pop_up`, `--motion_curve=<preset>`, `--camera_angle=<preset>`, `--lens_focus=<f-stop>`, `--camera_movement=<rig>`, `--camera_zoom=<preset>`, `--duration=<sec>`) to skip interactive pre-flight questions, or omit them to choose via `ask_question`.

### Template A: `--promo` Mode (Promotional & Feature Launch with Pro Camera Rig)

```text
Create a motion video using code-to-motion:
--promo --context --landscape --highlight-inplace --duration=30s --motion_curve=expo-snap --camera_movement=frog-to-front --camera_zoom=medium-punch --lens_focus=f/2.0

Source Truth & Visual Standard:
- Run `uv run scripts/audio_studio.py budget --duration 30s` first so script word counts fit 1.000x natural English/Indonesian voiceover cleanly.
- Audit the React + Tailwind/CSS implementation in `src/` at route `[ROUTE_PATH]` and match its real design tokens, components, and button states 100%.
- Use `buildCameraMovementPath` (`frog-to-front`), `perceptualZoom` coupled with `expo-snap`, real optical `fStop={2.0}` shallow bokeh, ZERO generic top pill badges, and 18-frame `cinemaGlide` transitions.
```

### Template B: `--explainer` + `--scroll_pop_up` Mode (Interactive Dropdowns & Architecture)

```text
Create a feature explainer motion video using code-to-motion:
--explainer --context --landscape --highlight-popup --scroll_pop_up --motion_curve=ease-bicubic --lens_focus=f/1.8 --camera_zoom=macro-tight --duration=45s

Required Workflow Clarity:
1. Real problem scenario inside `[ROUTE_PATH]`
2. Interactive `<select>` / dropdown trigger via `ScrollPopupSelect` -> smooth list scroll -> lock selection -> linked rack focus + macro push (`perceptualZoom`) onto live rule result
3. Highlight verified KPI impact via `FocusCard3D` + clean brand outro `[YOUR_DOMAIN]`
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
