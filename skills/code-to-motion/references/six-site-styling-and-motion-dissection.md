# Six-Site Motion, Interaction & Styling Deep Dissection (Verified Live Audit)

Comprehensive, strictly sanctioned live inspection report covering all publicly accessible content, parameters, CSS tokens, and interactive mechanics across all 6 motion design websites. Every paywall, PRO tier, and login gate is documented transparently with zero bypass attempts.

*(For the full code/AST dissection of all **309 MIT examples** + 10 guidance topics on `subframe.com/motion`, see [subframe-motion-deep-dissection.md](subframe-motion-deep-dissection.md).)*

---

## Cross-Site Summary Matrix

| Platform | Live Status | Verified Publicly Accessible Scope | Disclosed Paywall / Login Boundaries | Core Styling & Motion Signature |
| :--- | :--- | :--- | :--- | :--- |
| **[subframe.com/motion](https://www.subframe.com/motion)** | `HTTP 200` | **309/309** complete MIT TSX/CSS/WebGL sources + **10** guidance docs via public MCP | None (100% MIT open-source) | `57%` dark / `43%` slate light, `76.4%` hairline `1px` borders, `cubic-bezier(0.22, 1, 0.36, 1)` & `(0.2, 0.8, 0.2, 1)` |
| **[scrolltide.co](https://www.scrolltide.co)** | `HTTP 200` | **8 Free templates**, **14** `/ui` video previews, **132** component videos, **172** shader cards, **24** section previews | Source code / copyable AI prompts gated behind Yearly/Lifetime/Monthly plans (free templates also gate raw prompt copy behind client account action) | Dark `bg-ink text-bone`, `rounded-2xl border-line`, `duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`, hover `scale-[1.04]` + soft sky shadow |
| **[vanta.supply](https://vanta.supply)** | `HTTP 200` | All **4 Free Generators** (full CSS, 3D, screenshot & carousel params) + interactive Preview sliders across **27** Free Vault items | Vault **Export** (`Code`/`Prompt`/`PNG`/`MP4`) gated behind `"Join for free"` login; Paid Vault (`Glass 100`, `Materials 181`, etc.) gated behind Pro | Obsidian `#0a0a0a` editorial stage, exact layered glass (`blur 10.4px`, `saturate 1.208`, `inset` top/angle rim highlights), `18px - 26.4px` card radii |
| **[60fps.design](https://60fps.design)** | `HTTP 200` | Top lines of **8 public SwiftUI snippets (`025-032`)**, **5** storyboard previews, **10** app-site previews, **6** preview cards per filter | Remaining 24 snippets, snippet tails (`68-94 more lines`), remaining 62 storyboards, and deeper filter/shot grids gated behind PRO | Framer light canvas `#f5f5f5`, `#ffffff` `20px` cards, `1px solid #eaeaea`, `backdrop-filter: blur(10px)`, 3-layer micro-shadow |
| **[reelfolio.io](https://reelfolio.io)** | `HTTP 200` | All **17 Showreels** + **253 Loops** (`270` total) interactive editor sliders, **13** `/blog` guides | `Copy JSON` disabled for anonymous sessions | `rounded-3xl` outer frames, `10px` default inner radius, `0.65s - 0.7s` pacing presets, 24 loop categories (`Orbit`, `Carousel & Flow`, `Deck`, etc.) |
| **[motionin.design](https://motionin.design)** | `HTTP 200` *(recovered)* | Full **54** interactive WebM/canvas/WebGL gallery slugs (`9 Free` + `45 Paid`) across **5** categories | Free items require sign-in to copy prompt; 45 Paid sections require `$9/mo` or `$99` Lifetime plan | Dark `#0a0a0a` editorial theme pairing bold condensed display fonts (`Anton`, `Archivo Black`, `Fraunces`) with eased `v2-reveal` frames |

---

## 1. Scrolltide (`https://www.scrolltide.co`)

### 1.1 Card & Global Styling Tokens
- Canvas: dark `bg-ink text-bone`, container `max-w-7xl px-5 pb-24 pt-10`.
- Interactive preview cards: `rounded-2xl border border-line bg-ink-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:border-line-strong group-hover:shadow-[0_18px_60px_-18px_rgba(70,183,255,0.4)]`, wrapping `16:9` `<video>` frames on `bg-black` that zoom subtly (`scale-[1.04]`) on hover.

### 1.2 All 8 Free Templates (`/templates` & `/free`)
1. **`Otis`** (`/templates/otis`, *Hero Section · Free*): `hero, portfolio, webgl, interactive, playful, character, dark, light, react, vite`. Elastic WebGL/canvas portrait you stretch vertically into taffy with wobble rebound + reactive patience meter.
2. **`SELENE`** (`/templates/selene`, *Landing Page · Free*): `landing, parallax, scroll, space, travel, dark, react, vite`. 6-layer lunar parallax expedition, self-inking path up to `384,400 km`, and scroll-driven mission reel.
3. **`NAIADE`** (`/templates/naiade`, *Landing Page · Free*): `landing, ecommerce, jewellery, scroll, frame-sequence, luxury, react, vite`. Continuous scrollbar camera move from night pool into macro jewelry shots (earring, pendant, ring) + fast scroll-back rewind.
4. **`Glacier`** (`/templates/glacier`, *Hero Section · Free*): `hero, react, vite, motion`. Exhibition poster hero pairing centered serif display (`FROZEN IN TIME`), italic subtitle, frosted glass navbar pill, and oval CTA.
5. **`Fluxora`** (`/templates/fluxora`, *Landing Page · Free*): `landing, agency, video, react, vite`. Warm amber rim-lit dark visor hero mixing sans display with italic serif emphasis and stacked social proof beneath.
6. **`Visor`** (`/templates/visor`, *Hero Section · Free*): `hero, product, light, video, react, vite, tailwind`. Light-mode rounded `16:9` frame, oversized headline wrapped behind subject head, and 3 angled fanned cards below.
7. **`Monsoon`** (`/templates/monsoon`, *Hero Section · Free*): `hero, react, vite, motion`. Layered atmospheric weather-roll continuity scroll hero.
8. **`Aurora`** (`/templates/aurora`, *Hero Section · Free*): `hero, react, vite, motion`. Slow breathing dark gradient aurora settling cleanly behind studio headline typography.

### 1.3 Full Library Taxonomy (Paywall Disclosures)
- **Components (`/components` - 132 total)**: `Button` (`18`: `Focus Blinds`, `Match Strike`, `Relay`, `Lather`, `Fullstop`, `Side B`, `Glowcap`, `Lodestone`, `Ember & Tide`, `Ink Button`, `Lumen`, `Bonfire`, `Meniscus`, `Unfurl`, `Glow Ring Button`, `Send Halo`, `Eye Button`, `Liquid Glass Button`), `Input` (`9`: `Myriad`, `Brim`, `Zoom Ring`, `Swish`, `Neon Stay`, `Tuner`, `Pour`, `Cookie Frog`, `Turtle Password`), `Loader` (`4`: `Cairn`, `Fuse`, `Primer`, `Intro Loader`), `Text` (`9`), `Background` (`15`), plus `3D`, `Navigation`, `Card`.
- **Shaders (`/shaders` - 172 total)**: 8 categories (`All, Gradient, Aurora, Metal, Halftone, Swirl, Voronoi, Flame`) with 15 sub-badges (`Light, Metal, Glass, 3D, Grain, Aurora, ASCII, Halftone, Lines, Dither, Pattern, Gradient, Voronoi, Swirl, Flame`).
- **UI Screens (`/ui` - 14 total)** across 8 domain tabs (`Dashboard, Finance, Commerce, Health, People, Projects, Property, Media`), mixing bright white/pastel SaaS palettes with lime/dark fintech panels (`Dark Wallet`, `Commerce Analytics`, `Property Portfolio`, `Project Roadmap`, `Banking Home`, `People Directory`).
- **Sections (`/sections` - 24 total)**: `Features, Pricing, Contact, CTA, Footer`.
- **Gate Note**: Full code/prompts are gated behind Monthly/Yearly/Lifetime plans (`Unlock with Yearly or Lifetime`). Only UI structures and video behaviors were observed.

---

## 2. Vanta Supply (`https://vanta.supply`)

### 2.1 Four Free No-Signup Generators (Full Live CSS & Parameter Dissection)

1. **Glassmorphism Generator (`/tools/glassmorphism-generator/full`)**:
   - Exposes element selector (`Card, Button, Navbar, Tabs`), `Transparency` (`0-100`, def `50`), `Frost` (`26`), `Refraction` (`55`), `Bezel width` (`60`), `Depth` (`40`), `Tint strength` (`54`), `Edge` (`52`), `Shine` (`55`), `Light angle` (`30 deg`), `Corner radius` (`55`), `Card size` (`100%`), `Tilt amount` (`14 deg`), plus live **WCAG Contrast Badge**.
   - **Verified Live CSS Output (at default dials)**:
     ```css
     --glass-blur: 10.4px;
     --glass-saturate: 1.208;
     --glass-tint: rgba(255, 255, 255, 0.459);
     --glass-radius: 26.4px;
     backdrop-filter: url("#gg-glass-filter") blur(10.4px) saturate(1.208);
     border: 1px solid rgba(255, 255, 255, 0.194);
     box-shadow: 0 12px 32px rgba(0, 0, 0, 0.281);
     /* Stacked specular layers: */
     /* Layer 1: linear-gradient(180deg, rgba(255,255,255,0.26), rgba(255,255,255,0.026) 40%, rgba(0,0,0,0.182)) */
     /* Layer 2: linear-gradient(210deg, rgba(255,255,255,0.33) 0%, rgba(255,255,255,0) 45%) */
     /* Layer 3: box-shadow: inset -0.5px 0.866px 0 rgba(255, 255, 255, 0.275) */
     ```
   - Export modes: `CSS Stylesheet` (`14.4KB`), `Tailwind Utilities + CSS` (`13.8KB`), `React GlassCard.tsx` (`15.7KB`), `AI prompt` (`14.6KB`).

2. **3D Shape Generator (`/tools/3d-shape-generator/full`)**:
   - **58 shapes** (+ SVG custom upload), **63 materials** across `Solid, Metal, Glass, Neon, Special, Texture` (`10` micro-surfaces: `Smooth, Leather, Scales, Concrete, Cracks, Ice, Hammered, Brushed, Weave, Rock`), **18 lighting HDRIs**, `Coat` / `Glass thickness` / `Refraction 1.50` / `Rainbow sheen`, **11 post effects** (`Pixelate, Dither, Halftone, ASCII, Outline`, `Chromatic`), floor shadow controls, camera `Lens 35 deg`, `Auto-spin 1.5 rpm`, `Turn`, `Tilt`, `Zoom`. Exports `PNG (1x-4x)`, `GLB`, `Web snippet`, `Prompt`.

3. **Screenshot Studio (`/tools/screenshot-generator/full`)**:
   - Multi-shot (`Shot 1..3`) framing across 7 aspect ratios, **25 backdrop presets**, **7 frame styles** (`Line, Border, Glass light, Glass dark, Inset light, Inset dark, Neon`), edge glow (`Edge light 0.38`, `Spread 0.42`, `Diffusion 0.41`), `Perspective 38 deg`, `Zoom 1.45x`, `Tilt X 6 deg / Tilt Y 32 deg`, and Point/Band DOF blur.

4. **3D Carousel Generator (`/tools/web-carousel-generator/full`)**:
   - **12 geometric modes**: `Coverflow, Dual orbit, Concave arc, Diagonal descent, Depth tunnel, Fanned arch, Helix, Vortex, Cylinder marquee, Flat fan, Peek stack, Vertical column`.
   - Default CSS metrics: `288 x 374.4 px` cards, `border-radius: 18px`, `Lens distance: 1800px`, `Spacing: 216px`, `Card angle: 54 deg`, `Transition: 620ms`, `Shrink with distance: 0.26` via `translate3d + rotateY + scale`. Exports `32.8KB` zero-dep HTML/CSS/JS.

### 2.2 Vault Free Preview Items & Gate Boundaries
- **`/vault/filament` (128 total, Free 8)**: `Basin, Strata, Rosette, Sheaf, Polyhedron, Gyre, Tide, Helicoid`. `Strata` exposes `Grit 0.55, Bars 16, Contrast 1.00, Glow 0, Ink strength 70%, Paper Dark/Light, Scale, Rotate, Speed, Follow pointer`.
- **`/vault/shaders` (55 total, Free 5)**: `Supernova`, `Breakers`, `Raindrop` (`#0e0e10`), `Smoke Ring`, `Twin Moons` with `Hue`, `Vividness`, `Grain`, `Softness`, `Speed`, `Zoom`, `Moment`, `Pointer`, plus 29 background color presets.
- **`/vault/particles` (166 total, Free 14)**: `Galaxy 1 Free` (1 `Code Free`, 500k particles, `Arm curl 1.42`, `Turbulence 0.49`, `Glow 0.47`), `Particles No. 104` (11 `Image Free`), `Particles Video 09 Loop` (2 `Video Free`).
- **Gate Note**: All Vault `Export` / `Download` tabs (`Web snippet, React, Prompt, PNG, MP4`) require `"Join for free to export"` login, and paid vault items require Pro.

---

## 3. 60fps.design (`https://60fps.design`)

- **UI Styling System**: Clean light Framer design system (`Inter 500 14px`, neutral surface `rgb(245, 245, 245)`, crisp card `#ffffff`, border `1px solid rgb(234, 234, 234)`, card radius `20px`, chip/button radius `15px - 48px`, `backdrop-filter: blur(10px)` overlays, and `box-shadow: rgba(0, 0, 0, 0.1) 0px 2px 4px, rgba(0, 0, 0, 0.05) 0px 1px 0px, rgba(255, 255, 255, 0.15) 0px 0px 0px 1px`).
- **Snippets (`/snippets`, 32 total badge, `#025 - #032` publicly previewed)**:
  - All 8 previewed snippets use **SwiftUI + UIKit** (`iOS 17+`): haptic light taps (`UIImpactFeedbackGenerator`), `@Environment(\.accessibilityReduceMotion)`, numeric jump transitions (`.spring(response: 0.22, dampingFraction: 0.88)` + `offset(y: 10)` opacity combo), dark scrub chart canvas (`29, 27, 29` RGB), and periodic border pulse (`5.467s` cycle via `TimelineView`). Full implementations beyond ~25-40 preview lines require **PRO**.
- **Storyboards (`/storyboards`, 67 total)**: Top 5 cards (`Binge Buddy, ChatGPT, Avec, Lovi, Mymind`) publicly visible using structured `Psychology`, `Impacts`, and `Interactions` annotation tags; rest PRO-gated.
- **App Sites (`/app-sites`, 96 total)** & **Shot Filters (113 filters)**: Each filter (`/shared-element`, `/morph`, `/parallax`, `/stagger`, `/blur`) exposes **6 free preview cards** before PRO gate. Key verified mobile interaction benchmarks: `#2126 Plasma Duo` shared-element card -> bottom sheet morph over dimmed blurred canvas; `#2150 Airbnb` fanned card split; `#2118/#2120 Revolut` border coachmark & particle modal exit.

---

## 4. Reelfolio (`https://reelfolio.io`)

- **Catalog Scale**: **270 templates total** inside `/dashboard` = **17 Showreels** (`Wanted, Loupe, Hover, Rig, Viscose, Orbit, Riffle, Folio, Comet, Reveal, Rise, Rolodex, Stack Carousel, Slide, VFlip, Unveil, Snap`) + **253 Loops** across 24 categories (`Carousel & Flow 29, 3D & Perspective 28, Orbit 26, Marquee 25, Grid 20, Stack & Scatter 16, Deck 13, Globe 11`, etc.).
- **Verified Editor & Styling Parameters**:
  - Card container tokens: `rounded-3xl`, inner preview `ring-1 ring-foreground/[0.06] rounded-xl`, default inner `Border Radius: 10px` (`Hover` template) or `0px` (`Wanted`), `Media Scale: 1.0`.
  - Background options: `Wallpaper` (`macOS, Raycast, Sunset` + `Blur 0px` + `Opacity 1`), `Gradient` (`Mesh` + `Grain 0%`), `Solid Color` (`#0d0b17`).
  - Pacing & Audio: Explicit beat timelines (e.g. `Hover`: `Hold Duration 0.7s`, `Open Duration 0.65s`, `17.4s` total) + `Effect volume 90%`, `Music volume 90%`, export presets `480p - 4K` (`24/30/60 fps`, `MP4/WebM`). `Copy JSON` in Settings is disabled for unauthenticated sessions.
- **`/blog` (13 posts)**: Tool comparisons (`Reelfolio vs MockRocket`, `Jitter`, `After Effects`, `Canva`, `CapCut`) and choreography guides including *Nine ways to animate your portfolio reel*.

---

## 5. MotionInDesign (`https://motionin.design`)

- **Live Status**: **HTTP 200** (`"Motion - Premium Interactive Web Sections"`), recovered from the transient `HTTP 503` observed on 2026-11-24.
- **Catalog Inventory**: **54 interactive web sections** across 5 categories (`Portfolio 21, Hero 10, Interactive 8, Product Showcase 5, Immersive 4`):
  - **9 Free Sections**: `Atlas`, `Pantheon`, `Folio`, `Cinema Reel`, `Momentum Slider`, `Drag Gallery`, `Membrane`, `Shape Trail`, `Liquid Type`.
  - **45 Paid Sections**: Include `Aperture`, `Moments`, `Boutique`, `Cabinet`, `Loupe`, `Morph`, `Amour`, `Dimension`, `Burst`, `Lens Bloom`, `Cutout`, `Emulsion`, `Helix`, `Pixels`, `Fluid Gallery`, `Riffle`, `Aurora`, etc.
- **Styling & Auth Gates**:
  - Dark `#0a0a0a` editorial canvas (`Light / Dark / System` switcher) with high-contrast expressive typography (`Anton, Archivo Black, Bungee, Caveat, Fraunces, Big Shoulders Display, Poppins`).
  - Motion cards (`v2-reveal`, `v2-card-frame`, `v2-card-media`) pair eased `0.2s` link transitions with live canvas/Three.js/GSAP demos (`Replay`, `Share`, `Copy Prompt`).
  - `Copy Prompt` on Free sections requires free sign-in; Paid sections gate behind `$9/mo` or `$99` Lifetime plan.
