# Codebase Audit Protocol & Reusable Prompt Templates

## 1. Exact-Source Fidelity & Token-Efficient Codebase Audit

When invoked on any React, Next.js, Tailwind CSS, or Vanilla CSS repository, NEVER merely skim CSS variables and draw invented generic cards. Always follow this 5-step surgical flow so every frame matches actual application components while keeping token and disk overhead minimal:

0. **Step 0: Session Brain, Preflight UI/UX Audit, Local Skill & Remotion Reuse (Zero Waste)**:
   - Run `uv run scripts/session_brain.py init --repo-dir .` then `summary`, plus `uv run scripts/render_director.py detect --repo-dir . --output-json hardware_profile.json`.
   - Reuse cached `.code-to-motion/brain.json` (`CACHE HIT`), inspect `.code-to-motion/ui-ux-preflight-audit.md` ("menyelam sambil minum air"), reuse local `.agents/skills` / global companion skills without re-downloading, copy templates via `session_brain.py copy-templates` while reading only `references/template-api-cheatsheet.md`, and reuse any detected Remotion folder with `node_modules/remotion` (NEVER run `npx create-video`, `npm install`, or re-download `chrome-headless-shell`).
1. **Step 1: Shallow Architecture Index (Low Token Cost)**:
   - List directory trees under `src/app/` (or `src/pages/` / `src/screens/`) and read `package.json` ONLY.
   - Skip `node_modules/`, `package-lock.json`, `.next/`, `dist/`, and large mock/seed JSON blobs.
   - If the workspace maintains a knowledge graph (`graphify query`), query it first to jump straight to relevant files.
2. **Step 2: Targeted Symbol & Token Grep**:
   - Run targeted `rg -n` / `grep` queries to find the exact route component(s), child widgets, form handlers, modal triggers, tactile button CSS classes, and root CSS variables (`@theme`, `:root`, `tailwind.config.*`).
3. **Step 3: Bounded Line-Range Inspection**:
   - Read only matched component files with tight `StartLine` / `EndLine` windows (<= 150 lines per read) covering:
     - **Real JSX Structure**: Exact card hierarchy, button copy, badge placement, table columns, icon sets (`lucide-react` paths), empty/loading/verified states.
     - **Exact Styling Tokens**: Surface colors, borders, radii, Neumorphic/glass `box-shadow` stacks, active hover/press states (`globals.css`), primary/success/warning/danger accents, and font families.
     - **Verified Domain Rules**: Real endpoints, OTP/validation steps, role permissions, and active integrations (never invent unbuilt features).
   - Apply the user's Gate 3 **Data Display & Privacy Mode** (`mock`, `censored`, `mock+censored`, or `real`), swapping/blurring only the requested data fields while preserving 100% of the codebase's real layout hierarchy and styling.
4. **Step 4: Distill Into Faithful 1:1 App Views & Mandatory 6-Point Parity Gate**:
   - Save extracted palette/shadow/font constants in `src/styles/tokens.ts`.
   - Clone the target app's real shell chrome (`AppShell`, sidebar, floating topbar, `ModuleSubNav`, mobile bottom dock), brand SVG mark, surface elevation classes, and signature widgets/charts verbatim using `brain.json` (`uiArchitecture`).
   - **Anti-Generic-Box Invariant**: NEVER wrap modes inside invented dark/light floating boxes over a blurred fake screen when a real card, tab strip, chart, dropdown, dock, or button in the user's app can host the animation natively.
   - **Platform Chrome Isolation**: Any external tool/IDE scene (e.g. Antigravity 2.0 workspace, terminal, OS shell) MUST keep its own native neutral aesthetic and NEVER borrow the target app's theme colors or shadows.
   - **6-Point 1:1 Parity Check (Before Final Render)**: Verify on `16:9` & `9:16` stills: (1) Shell & Navigation match source, (2) Brand SVG + Fonts match source, (3) Theme Polarity + Shadow Elevation match source, (4) Signature Charts/Widgets match source, (5) Buttons/Dropdowns/Copy match source, (6) Modes drive real UI elements + IDE chrome stays isolated.
   - Replicate real interactive states deterministically with `UnifiedPageCamera`, `TouchEffectSurface`, `CursorSpotOverlay`, `ScrollPopupSelect`, `CinematicChart`, `SynergyNodeGraph`, `AnimatedNumber`, `Gallery3DMotion`, and `Mobile3DMockup`.

---

## 2. Reusable Prompt Templates (Antigravity-Safe `--` Flags)

Pass explicit flags to configure any video, or omit them to pick interactively via the 6-gate `ask_question` pre-flight check (Purpose/Tempo, Layout/Effects, Data Display Mode, TTS Provider + ToS consent, Voice Gender/Tone, Local vs Opt-In Cloud Render):

### Template A: `--extream_mode` High-BPM CTA Ad (`15s - 30s`)

```text
Create a high-energy CTA promo motion video using code-to-motion:
--promo --extream_mode --context --portrait --data=mock --tilt_shift_macro --macro_popup=center-card --border_beam --morph_button --liquid_card --highlight-popup --touch_mode_effect=tactile_touch,water_ripple,highlighted_animated_prismatic_line --cursor_spot --cut_scene=mix --number_animation --duration=15s

Voice, Privacy & Render Preferences:
- Data Mode: [mock | censored | mock+censored | real]
- Voice Provider: elevenlabs (or openai / local / opt-in gemini with --accept-gemini-tos)
- Voice Persona: female, energetic cheerful delivery
- Render Target: local GPU/CPU (--mode auto --hardware_gpu --reuse_remotion --auto_cleanup)
- Audit Route: `[ROUTE_PATH]` (extract exact JSX components + Tailwind/CSS styling, never CSS-only mockup)
```

### Template B: `--explainer` + `--node_animation` + `--chart_animation` (`45s` Landscape)

```text
Create an interactive feature & synergy explainer using code-to-motion:
--explainer --regular_mode --context --landscape --data=mock+censored --tilt_shift_macro --carousel_3d --arc_fan=fan --kinetic_text_fx=scramble --stacked_notifications --chart_crosshair --particle_globe --highlight-annotated --node_animation --chart_animation --scroll_pop_up --3D_galery_motion --motion_curve=smooth-cinematic --camera_angle=isometric --lens_focus=f/2.0 --cut_scene=mix --duration=45s

Voice, Privacy & Source Fidelity:
- Data Mode: [mock | censored | mock+censored | real]
- Audit `[ROUTE_PATH]` TSX structure + styling tokens verbatim without bloating context reads.
- Show connected feature synergy (`SynergyNodeGraph` with Bezier pulses + optical f/2.0 focus), scrubbed telemetry (`ChartCrosshairLens`), animated metrics (`CinematicChart`), dropdown filter rack focus (`ScrollPopupSelect`), and 3D carousel/feature summary (`Carousel3DRing` / `Gallery3DMotion`).
- Voice Provider: [elevenlabs | openai | local | custom-wav | gemini], Gender: [male|female], Tone: [calm|warm|cheerful].
```

### Template C: `--tutorial` + Mobile Swipe/Button Flow (`60s`)

```text
Create a step-by-step usage tutorial using code-to-motion:
--tutorial --slow_mode --caption --portrait --data=censored --tilt_shift_macro --bottom_sheet=half --glass_tabs --dock_magnify --morph_button --highlight-inplace --cursor_spot --swipe_action --swipe_use_button --slide_animation --touch_mode_effect=codebase,back_glow --lens_focus=f/2.8 --duration=60s

Required Click-by-Click Flow from `[START_ROUTE]`:
1. Hook + real workspace entry screen (reproduce actual JSX buttons & navigation)
2. Desktop form / filter walkthrough with `--cursor_spot` + codebase tactile press
3. Mobile action inside WebGL `Mobile3DMockup` (`--bottom_sheet` / `--swipe_action` + `--swipe_use_button`)
4. Success confirmation & clear outro
- Data Mode: [mock | censored | mock+censored | real]
- Voice Provider: [provider], Gender: [female|male], Tone: [calm, clear instructional].
```
