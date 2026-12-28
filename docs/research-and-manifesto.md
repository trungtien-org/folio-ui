# Folio UI — Research & Tactile Print Manifesto

> **Digital interfaces do not have to feel like sterile glass.**  
> `folio-ui` brings the physical authority, paper grain, ink overprint, and editorial rhythm of independent printmaking, fine publishing, and tactile stationery into React 19 & Tailwind CSS v4.

---

## 1. Research Foundations & Craft References

Before writing a single token or component, `folio-ui` distilled physical principles from five distinct print & publishing disciplines rather than copying existing digital UI kits.

### 1.1 Risograph Printmaking & Soy Ink Overprint
- **Physical medium:** Japanese RISO stencil duplicators print one spot-color drum at a time using semi-translucent soy-based inks on uncoated matte stock. Because drums register mechanically, prints carry subtle 1–2px registration shifts, fine halftone dot screens, and rich third colors created where inks overlap.
- **Official soy ink swatches distilled for `folio-ui`:**
  - Fluorescent Pink `#FF48B0` (Pantone 806 U)
  - Medium Blue `#3255A4` (Pantone 286 U)
  - Sunflower `#FFB511` (Pantone 116 U)
  - Hunter Green `#407060`
  - Bright Red `#F15060`
  - Warm Soy Black `#1D1B18`
- **Digital translation:** Uncoated warm cream stock (`#FAF6EE`), CSS `mix-blend-mode: multiply` in Light mode (`screen` in Dark mode) for authentic overprint overlaps, controlled micro-registration offsets (`--folio-reg-x`, `--folio-reg-y`), and deterministic canvas halftone separation in `RisographDuotoneCanvas` & `RisographStudio`.

### 1.2 Broadsheet & Literary Editorial Craft (NYT, Monocle, Kinfolk, Stripe Press, Edward Tufte)
- **Physical medium:** Fine broadsheet newspapers, Stripe Press hardcovers, Monocle modular grids, Kinfolk quiet breathing room, and Edward Tufte's scientific treatises.
- **Core principles applied:**
  - **Context over clutter:** Following Edward Tufte and Dave Liepmann's *Tufte CSS*, `MarginNote` places citations and commentary in the wide margin directly beside the referenced line on desktop, collapsing gracefully to a subtle interactive `⊕` disclosure toggle on mobile.
  - **Typography as architecture:** Hairline 1px ink rules (`#1A1815` on newsprint `#FCFBF7`), comfortable reading measure (`62ch–70ch`), generous line-height (`1.65–1.75`), ornamental drop caps (`DropCapArticle`), mastheads, datelines, and book colophons.
  - **Restraint:** Hierarchy comes from scale, serif/sans/mono contrast, and rule weight rather than loud gradients or heavy drop shadows.

### 1.3 Japanese Stationery & Field Notebooks (Midori MD, Hobonichi Techo)
- **Physical medium:** Midori MD cream paper (`#F5F2EB`) engineered to reduce glare and cushion fountain-pen ink; Hobonichi Techo Tomoe River white-cream (`#FBF9F5`) with calm 3.7mm cross-hatch grey-blue grid (`#D0D7DE`), graphite markings (`#8C9296`), stitched spine gutters, translucent washi tape strips, and highlighter underlines.
- **Digital translation:** The `notebook` material renders a crisp subtle dot/cross grid pattern, stitched binding edge accents, fountain-pen Prussian/indigo ink (`#1F3A5F`), and translucent patterned `WashiNote` attachments.

### 1.4 Cyanotype & Architectural Blueprint Drafting
- **Physical medium:** 19th-century Anna Atkins cyanotypes and iron-gall diazo engineering blueprints. Sunlight reacts with potassium ferricyanide to produce deep Prussian blue (`#003153` / `#0C2D48`), mid-tone cyanotype wash (`#1C5A82`), drafting cyan (`#4A82A8`), and chalky exposed paper white (`#EAF2F8`).
- **Digital translation:** The `blueprint` material switches cleanly between **Light Diazo Print** (crisp drafting paper `#EDF3F7` with Prussian blue engineering lines) and **Dark Classic Cyanotype** (deep `#0A2540` Prussian bath with chalk-white technical ink `#EAF2F8`, orthogonal 16px/80px drafting grids, crop marks, and engineering `BlueprintFrame` title blocks).

### 1.5 Independent Zine & Collage Press
- **Physical medium:** Cut-and-paste xerox zines, recycled kraft paper (`#EDE3D0`), perforated tear stubs, red rubber library stamps (`#C9332B`), brass staples, and archival index cards.
- **Digital translation:** The `zine` material pairs tactile warm kraft paper, stark bold ink borders, perforated tear edges (`PerforatedTicket`), vermilion ink stamp imprints (`StampButton`), and embossed `WaxSeal` emblems.

---

## 2. Performance-Safe Paper Texture & Sound Craft

### 2.1 GPU-Friendly Paper Grain (`SVG feTurbulence` Data URI)
Applying `filter: url(#noise)` directly on large DOM containers forces full-viewport real-time filter rasterization on every scroll and resize, causing GPU lag and battery drain. Instead, `folio-ui` uses:
- A tiny tileable SVG (`viewBox="0 0 180 180"`) with `feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"` encoded as a CSS `background-image` Data URI with `background-repeat: repeat`.
- Controlled via `data-folio-grain="true|false"` on `<FolioProvider>` so users or low-power devices can disable grain instantaneously with zero layout shift.

### 2.2 Procedural Tactile Paper & Press Sound FX
Zero external `.mp3`/`.wav` assets. `lib/sound.ts` synthesizes subtle, authentic acoustic micro-textures via Web Audio API (SSR-safe, opt-in, respects `reducedMotion` / user gesture):
- `page-turn`: bandpass-filtered pink noise envelope mimicking uncoated paper brush.
- `stamp-thud`: low-frequency damped membrane thump + crisp rubber contact transient.
- `paper-tear`: rapid sequence of micro-perforation snaps along a rising pitch curve.
- `pencil-tick`: short dry graphite scratch impulse.
- `ink-click`: subtle mechanical nib/detent click.
- `wax-seal`: warm muted seal press resonance.

---

## 3. Bilingual Editorial Typography (EN / VI Excellence)

Vietnamese uses stacked diacritics (`ế`, `ắ`, `ộ`, `ử`) and lateral horns (`ơ`, `ư`) that break poorly designed western serifs. After evaluating variable serif, sans, and monospace families with full Vietnamese glyph engineering, `folio-ui` adopts a four-voice editorial stack:

| Voice | CSS Token | Primary Typeface | Why It Shines in EN & VI |
|---|---|---|---|
| **Display Serif** | `--folio-font-display` | `Fraunces`, `Newsreader`, Georgia | Variable optical size (`opsz`) & expressive literary curves for headlines, mastheads, and drop caps. |
| **Editorial Body Serif** | `--folio-font-serif` | `Source Serif 4`, `Newsreader`, serif | Adobe's gold-standard long-form serif with meticulously engineered Vietnamese stacked diacritics and vertical metrics. |
| **UI & Captions Sans** | `--folio-font-sans` | `Be Vietnam Pro`, system-ui | Designed by Vietnamese type designers specifically for pristine diacritics in buttons, badges, tables, and micro-labels. |
| **Technical / Press Mono** | `--folio-font-mono` | `IBM Plex Mono`, monospace | Crisp typewriter/drafting clarity for colophons, catalog numbers, blueprint coordinates, receipts, and code blocks. |

---

## 4. Original Design Manifesto of `folio-ui`

1. **One Unified API, Five Physical Materials:** Switching `data-folio-theme` between `risograph`, `broadsheet`, `notebook`, `blueprint`, and `zine` transforms paper texture, ink chemistry, rule weights, shadows, and typography without changing component JSX.
2. **Authentic Craft, Never Novelty Gimmicks:** Every tactile signature—`StampButton`, `PerforatedTicket`, `IndexCard`, `WashiNote`, `MarginNote`, `DropCapArticle`, `RisographDuotoneCanvas`, `ReceiptSlip`, `BlueprintFrame`, `WaxSeal`—is keyboard-accessible, screen-reader friendly, and genuinely usable in real editorial apps, AI readers, notebooks, and commerce storefronts.
3. **Zero Pixel Art:** Crisp vector typography, razor-sharp hairlines, organic halftone dots, and tactile paper fiber—never stepped pixel corners or 8-bit chiptunes.
4. **WCAG Contrast Across All 10 Material Modes:** Every single combination (`5 materials × Light/Dark = 10 palettes`) is tuned for effortless long-form reading and legible interactive controls.
5. **AI-Native Dual Distribution:** Ships simultaneously as a standalone npm package (`folio-ui` + `folio-ui/styles.css`), a shadcn-compatible Registry JSON (`/r/*.json` + `llms.txt`), a CLI (`@folio-ui/cli`), a built-in stdio MCP server, and modular AI skills (`folio-*`).
