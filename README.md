<div align="center">

# `folio-ui`

**Tactile Print, Paper Craft & Editorial Publishing Component Library for React 19 & Tailwind CSS v4.**

*One unified, accessible React 19 API (**zero pixel art**) transforming across **5 distinct physical paper & print artifacts** (`risograph`, `broadsheet`, `notebook`, `blueprint`, `zine`) × **Light & Dark modes** — powered by `@base-ui/react`, 10 contrast-tested palettes (`fg/muted ≥ 7:1`, `accent ≥ 4.5:1`), a real Canvas 2D multi-drum Risograph halftone engine, GPU-safe tiled SVG paper grain, zero-asset paper/stamp Web Audio FX, bilingual EN / VI editorial typography, 100% real `shadcn` Registry JSON (`125` items: 3 foundation, 68 UI, 47 blocks, 7 studios/templates), standalone offline CLI & stdio MCP Server, and 8 modular `folio-*` AI skills.*

<p>
  <a href="./CHANGELOG.md"><img src="https://img.shields.io/badge/version-v2.4.0-c41874?style=flat-square" alt="Version v2.4.0" /></a>
  <a href="https://github.com/trungtien-org/folio-ui/actions/workflows/ci.yml"><img src="https://github.com/trungtien-org/folio-ui/actions/workflows/ci.yml/badge.svg" alt="CI Status" /></a>
  <a href="https://github.com/trungtien-org/folio-ui/actions/workflows/pages.yml"><img src="https://github.com/trungtien-org/folio-ui/actions/workflows/pages.yml/badge.svg" alt="Deploy Pages" /></a>
  <a href="https://trungtien-org.github.io/folio-ui/r/registry.json"><img src="https://img.shields.io/badge/shadcn_registry-125_items-3255a4?style=flat-square" alt="shadcn Registry 125 items" /></a>
  <a href="https://trungtien-org.github.io/folio-ui/icons"><img src="https://img.shields.io/badge/editorial_ink_icons-52_SVGs-1d1824?style=flat-square" alt="52 Editorial Ink SVG Icons" /></a>
  <a href="https://react.dev"><img src="https://img.shields.io/badge/React-19-149eca?style=flat-square" alt="React 19" /></a>
  <a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-0a3666?style=flat-square" alt="Tailwind CSS v4" /></a>
  <a href="#accessibility--print-craft-benchmarks"><img src="https://img.shields.io/badge/token_contrast-10%2F10_tested-24634b?style=flat-square" alt="Token Contrast 10/10 Tested" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-9e5f08?style=flat-square" alt="MIT License" /></a>
</p>

<p>
  <a href="https://trungtien-org.github.io/folio-ui/"><strong>Live Showcase (EN / VI)</strong></a> ·
  <a href="https://trungtien-org.github.io/folio-ui/components"><strong>Catalog (125)</strong></a> ·
  <a href="https://trungtien-org.github.io/folio-ui/blocks"><strong>Editorial &amp; Print Blocks (54)</strong></a> ·
  <a href="https://trungtien-org.github.io/folio-ui/studios"><strong>Studios (3)</strong></a> ·
  <a href="https://trungtien-org.github.io/folio-ui/templates"><strong>Templates (4)</strong></a> ·
  <a href="https://trungtien-org.github.io/folio-ui/icons"><strong>Icons (52)</strong></a> ·
  <a href="https://trungtien-org.github.io/folio-ui/skills"><strong>CLI · MCP · Skills (8)</strong></a> ·
  <a href="https://trungtien-org.github.io/folio-ui/releases"><strong>Releases</strong></a> ·
  <a href="https://trungtien-org.github.io/folio-ui/r/registry.json"><strong>Registry JSON</strong></a> ·
  <a href="https://trungtien-org.github.io/folio-ui/llms.txt"><strong>llms.txt</strong></a>
</p>

<br />

![Folio UI v2.4.0 — Risograph Light Press Front with Live 3-Drum Halftone Separation](./docs/screenshots/risograph-light.png)

</div>

---

## Why Folio UI?

Digital interfaces do not have to feel like sterile glass — and tactile nostalgia does not have to mean pixel art. **`folio-ui`** (`@trungtien-org/folio-ui`) distills five real-world printmaking, stationery, and editorial publishing crafts into a single production-grade React 19 + Tailwind CSS v4 component system:

- **Five Authentic Print Artifacts, Not Five Color Swaps:** Switching `data-folio-theme` transforms paper stock textures, corner geometry, border weights, shadows, typography voices, and press ornaments — from dual-drum soy-ink overprints (`risograph`) and double-ruled zero-shadow newsprint (`broadsheet`), to 24px dot-grid Midori stationery with red margin rules, washi tape, paperclips & Hobonichi edge index tabs (`notebook`), Prussian cyanotype drafting sheets with 2-tier coordinate grids, L-corner crop marks, datum reticles & 100% `IBM Plex Mono` (`blueprint`), and coarse kraft photocopy collages with perforated tear seams & rubber stamps (`zine`).
- **Real Printmaking Engines Built In:** HTML5 Canvas 2D multi-drum Risograph halftone separation (`lib/halftone.ts`) with live **2-drum pass separation (`Overprint` / `Pass 1` / `Pass 2`)**, adjustable screen pitch (`85 / 65 / 45 LPI`), misregistration offset, corner press registration crosshairs (`⊕`), and PNG export — paired with GPU-safe 180×180 tiled SVG `feTurbulence` paper grain and a zero-asset Web Audio paper/stamp synthesizer (`page-turn`, `stamp-thud`, `paper-tear`, `pencil-tick`, `ink-click`, `wax-seal`).
- **Verified Engineering & Accessibility Rigor:** Powered by `@base-ui/react`, programmatically tested across all 10 palettes for token pair contrast (`fg/muted ≥ 7:1` on bg/surface, `accentFg/accent ≥ 4.5:1`), emitted with static HTTP 200 HTML routes for every public page and `/docs/<slug>` on GitHub Pages, and verified with `npm test` + `npm run verify:static`.
- **Standout Bilingual EN / VI Editorial Typography:** Five-voice type stack (`Fraunces`, `Newsreader`, `Source Serif 4`, `Be Vietnam Pro`, `IBM Plex Mono`) verified so Vietnamese stacked diacritics (`ế`, `ắ`, `ộ`, `ử`, `ơ`, `ư`) breathe effortlessly alongside classical English book prose.

> Read our direct live visual analysis of Looseleaf, Fabricator UI Blueprint, Paper & Ink (`hammadrizvi.tech`), and Dotdrum Print Studio in **[docs/competitor-study.md](./docs/competitor-study.md)** and our printmaking research in **[docs/research-and-manifesto.md](./docs/research-and-manifesto.md)**.

---

## Visual Showcase (`v2.4.0`)

### Five Distinct Physical Print Artifacts (`01–05`) — One Unified API
![Folio UI v2.4.0 — Five Physical Print Artifacts Side by Side](./docs/screenshots/five-materials-row.png)

### 12 Tactile Editorial Micro-Components (`v2.4.0` Workbench & Catalog)
<table>
  <tr>
    <td><img src="./docs/screenshots/micro-craft-workbench.png" alt="Editorial Micro-Craft Workbench showing all 12 new v2.4.0 tactile micro-components working together with FloatingActionBar" /></td>
    <td><img src="./docs/screenshots/micro-craft-catalog.png" alt="Micro-Craft Catalog showing all 12 new print and editorial micro-components live in Vietnamese" /></td>
  </tr>
  <tr>
    <td align="center"><strong>Editorial Micro-Craft Workbench (<code>v2.4.0</code>)</strong> — <code>SegmentedControl</code>, <code>InlineEdit</code>, <code>EditionStepper</code>, <code>InkStatusDot</code>, <code>AvatarGroup</code>, <code>EditorialRating</code>, <code>InkSparkline</code>, <code>InkMeter</code>, <code>CopyField</code>, <code>MarginCallout</code> &amp; <code>FloatingActionBar</code></td>
    <td align="center"><strong>12 Micro-Craft Components (VI)</strong> — Live interactive specimens with 1-click <code>CopyField</code> shadcn install, inline JSX drawer &amp; <code>EmptyState</code></td>
  </tr>
</table>

### Notebook, Blueprint & Zine Material Craft (`v2.4.0` Visual-Craft Overhaul)
<table>
  <tr>
    <td><img src="./docs/screenshots/notebook-catalog.png" alt="Notebook Light VI Catalog with 24px dot-grid, red margin rule, striped washi tape, and Hobonichi right-edge index tabs" /></td>
    <td><img src="./docs/screenshots/blueprint-dark.png" alt="Blueprint Dark Cyanotype Hero with Prussian blue #0A3666, 2-tier 16px/80px grid, datum reticle, axis ticks A-D, and 100% IBM Plex Mono" /></td>
  </tr>
  <tr>
    <td align="center"><strong>03 · Midori Notebook (VI)</strong> — 24px dot-grid, red margin rule, striped washi tape &amp; flush Hobonichi right-edge color index tabs</td>
    <td align="center"><strong>04 · Prussian Cyanotype (Dark)</strong> — <code>#0A3666</code>, 16/80px 2-tier grid, inner dashed datum guide, <code>A·B·C·D</code> axis ticks, <code>⊕</code> reticle &amp; 100% Mono</td>
  </tr>
  <tr>
    <td><img src="./docs/screenshots/zine-catalog.png" alt="Zine Light VI Catalog with recycled kraft paper, heavy 2px black borders, hard 5px offset shadows, cut-and-paste corner tape, and tilted rubber stamps" /></td>
    <td><img src="./docs/screenshots/broadsheet-vi.png" alt="Broadsheet Light VI Editorial Press with archival newsprint, 0px corners, zero shadow, double 4px rules, and Newsreader serif" /></td>
  </tr>
  <tr>
    <td align="center"><strong>05 · DIY Kraft Zine (VI)</strong> — Coarse kraft fibers, 2px ink borders, 5px offset shadows, cut-and-paste corner tape &amp; tilted stamps</td>
    <td align="center"><strong>02 · Editorial Broadsheet (VI)</strong> — Archival newsprint, zero shadow, 4px double newspaper rules &amp; Newsreader serif hierarchy</td>
  </tr>
</table>

### Dedicated `/docs/:slug` Reference & Interactive 2-Drum Risograph Print Studio
<table>
  <tr>
    <td><img src="./docs/screenshots/docs-segmented-control.png" alt="/docs/segmented-control detail documentation page with 5-material SegmentedControl preview, CopyField install commands, and auto-extracted TS Props" /></td>
    <td><img src="./docs/screenshots/print-studio-template.png" alt="TemplatePrintStudioPortfolio with 2-drum pass inspector, LPI screen pitch selector, registration marks, 3-tile press dossier, and stamp approval" /></td>
  </tr>
  <tr>
    <td align="center"><strong><code>/docs/segmented-control</code> (118 Detail Pages)</strong> — Live 5-material × Light/Dark preview, one-click <code>CopyField</code> install &amp; auto-extracted TS Props</td>
    <td align="center"><strong>2-Drum Risograph Press Room (<code>template-print-studio</code>)</strong> — Peel apart Drum 1 / Drum 2 / Overprint, tune 85/65/45 LPI, price runs across 3 paper stocks</td>
  </tr>
</table>

### Live Risograph Layer Studio & 52 Custom Editorial Ink SVG Icons
<table>
  <tr>
    <td><img src="./docs/screenshots/risograph-studio.png" alt="Live Risograph Layer and Halftone Studio with soy ink drum pickers, paper stock selector, and PNG export" /></td>
    <td><img src="./docs/screenshots/editorial-icons.png" alt="52 custom hand-crafted 24x24 editorial, printmaking, stationery, and drafting SVG icons" /></td>
  </tr>
  <tr>
    <td align="center"><strong>Risograph Layer &amp; Halftone Studio</strong> — Upload any artwork or pick procedural motifs, tune 2–3 soy-ink drums &amp; export crisp PNG</td>
    <td align="center"><strong>52 Editorial Ink SVG Icons</strong> — Custom 24×24 printmaking, stationery, editorial &amp; drafting glyphs with instant JSX copy</td>
  </tr>
</table>

---

## 5 Physical Print Materials × `<FolioProvider>`

Wrap your application once (`target="root"`, default) or isolate independent material specimens anywhere in your page (`target="self"`):

| Material (`data-folio-theme`) | Physical Lineage | Light / Dark Paper Ground | Typography & Structural Craft Signature | WCAG AAA Text (`fg` / `muted`) |
|---|---|---|---|---|
| **`risograph`** | 2–3 Drum Soy-Ink Riso Press | `#FAF4E6` / `#191522` | `Fraunces` display + `Be Vietnam Pro`; dual-layer Pink/Blue registration offset shadows, halftone screens & multiply overprints | Light `16.2:1` / `9.7:1` · Dark `15.9:1` / `10.1:1` |
| **`broadsheet`** | NYT / Monocle Fine Editorial Press | `#F8F6F1` / `#111110` | `Newsreader` display + `Source Serif 4` body; strictly **zero shadow**, 0px corners, 4px double newspaper rules & Tufte margin notes | Light `17.5:1` / `10.1:1` · Dark `16.1:1` / `9.0:1` |
| **`notebook`** | Midori MD / Hobonichi Stationery | `#F5F1E6` / `#171B21` | `Be Vietnam Pro`; 24px dot-grid + ruled lines, vertical red margin rule, stitched spine, striped washi tape, paperclips & edge index tabs | Light `13.4:1` / `8.4:1` · Dark `14.5:1` / `9.6:1` |
| **`blueprint`** | Prussian Cyanotype & Diazo CAD | `#E5F0FA` / `#0A3666` | **100% `IBM Plex Mono`** (including prose & headings); 2-tier 16px/80px grid, 4 L-shaped corner crop marks, dashed datum guide & `⊕` reticles | Light `12.9:1` / `8.7:1` · Dark `11.3:1` / `8.2:1` |
| **`zine`** | Underground DIY Kraft & Photocopy | `#EADBC3` / `#1E1813` | `Fraunces` extra-bold uppercase; recycled kraft fibers, heavy 2px ink borders, hard 5px offset shadows, cut-and-paste tape, tilt & rubber stamps | Light `13.9:1` / `9.7:1` · Dark `15.2:1` / `10.0:1` |

### Provider Attributes & Accessibility Defaults

| HTML Attribute | Values | Behavior |
|---|---|---|
| `data-folio-theme` | `"risograph"` · `"broadsheet"` · `"notebook"` · `"blueprint"` · `"zine"` | Switches all `--folio-*` design tokens, patterns, chrome & fonts live |
| `data-folio-mode` | `"light"` · `"dark"` | Syncs `color-scheme`, overprint blend (`multiply` / `screen`) & AAA dark palette; supports `defaultMode="system"` |
| `data-folio-grain` | `"true"` · `"false"` | Enables GPU-safe 180×180 tiled SVG `feTurbulence` paper fiber overlay |
| `data-folio-bleed` | `"true"` · `"false"` | Subtle organic soy-ink feathering on `.folio-ink-text` |
| `data-folio-reduced-motion` | `"true"` · `"false"` | Auto-synced with OS `prefers-reduced-motion: reduce`; audio defaults to off (`defaultSound={false}`) |

---

## Quick Start

### Option 1 — `shadcn` Registry JSON (Recommended — Works Immediately Today)

Every one of the **125 items** is published as a verified `shadcn` Registry JSON with explicit `target` paths (`src/styles/folio/*`, `src/lib/folio/*`, `src/components/ui/folio/*`), full HTTPS `registryDependencies`, and zero `../` relative imports. Smoke-tested end-to-end on clean **Vite 6 + React 19 + Tailwind CSS v4** projects:

```bash
# 1. Install the core provider, 5 print materials, paper grain, Web Audio & halftone engine
npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/folio-provider.json

# 2. Install any components, tactile print blocks, or templates (dependencies auto-resolve)
npx shadcn@latest add \
  https://trungtien-org.github.io/folio-ui/r/stamp-button.json \
  https://trungtien-org.github.io/folio-ui/r/perforated-ticket.json \
  https://trungtien-org.github.io/folio-ui/r/blueprint-frame.json \
  https://trungtien-org.github.io/folio-ui/r/field-notebook-entry.json \
  https://trungtien-org.github.io/folio-ui/r/template-print-studio.json
```

Import the Folio stylesheet once in your global CSS (`src/index.css`):

```css
@import "tailwindcss";
@import "./styles/folio/index.css";
```

Use the components in React 19:

```tsx
import { FolioProvider } from "@/components/ui/folio/folio-provider";
import { StampButton } from "@/components/ui/folio/stamp-button";
import { PerforatedTicket } from "@/components/ui/folio/perforated-ticket";
import { BlueprintFrame } from "@/components/ui/folio/blueprint-frame";
import { FieldNotebookEntry } from "@/components/ui/folio/field-notebook-entry";

export function App() {
  return (
    <FolioProvider defaultTheme="risograph" defaultMode="light" defaultPaperGrain>
      <main className="folio-paper min-h-screen p-8 space-y-6">
        <StampButton stampText="PRESS APPROVED">Approve Galley Proof</StampButton>
        <PerforatedTicket title="Risograph Open-Press Night" date="29 DEC · 19:00" />
        <BlueprintFrame title="Press Elevation" dimensions="312 × 165 MM" revision="REV 2.4">
          <p className="folio-font-mono text-xs">16px / 80px cyanotype drafting datum.</p>
        </BlueprintFrame>
        <FieldNotebookEntry date="29 DEC" title="Stationery Log" pageNo="no. 0029 · p. 1">
          <p>Warm Midori cream stock with stitched spine and metallic paperclip.</p>
        </FieldNotebookEntry>
      </main>
    </FolioProvider>
  );
}
```

### Option 2 — Scoped Package & Standalone CLI (GitHub Source / Local Tarball)

> **Honest Distribution Note:** `@trungtien-org/folio-ui` and `@trungtien-org/folio-ui-cli` are currently distributed via GitHub source or local tarball (`npm pack`) and are **not yet published on `npmjs.org`**. Do **not** run `npm install folio-ui` (the unscoped name on npmjs.org belongs to an unrelated package).

```bash
git clone https://github.com/trungtien-org/folio-ui.git
cd folio-ui && npm install && npm run build

# Run the standalone CLI & skills manager from ANY working directory (even /tmp)
node packages/cli/dist/index.js list
node packages/cli/dist/index.js add folio-provider stamp-button blueprint-frame
node packages/cli/dist/index.js skill list
node packages/cli/dist/index.js skill add all
```

---

## Complete Catalog — All 125 Live Registry Items

Real registry breakdown (never calling everything a "component"): **3 Foundation** (`folio-styles`, `folio-provider`, `folio-icons`) + **68 UI Components** (Base UI, Micro-Craft & Editorial Primitives) + **47 Editorial, Print & App Blocks** + **7 Interactive Studios & Full-App Templates** = **125 registry items** (plus **52** custom 24×24 ink SVG icons bundled inside `folio-icons`).

Every slug below links directly to its dedicated static HTTP 200 documentation page (`/docs/<slug>`) featuring an interactive **5-material × Light/Dark playground**, one-click `shadcn` install command, auto-extracted TypeScript Props table, and dependency graph.

### 1. Foundation & Icons (`3` items)
[`folio-styles`](https://trungtien-org.github.io/folio-ui/docs/folio-styles) · [`folio-provider`](https://trungtien-org.github.io/folio-ui/docs/folio-provider) · [`folio-icons`](https://trungtien-org.github.io/folio-ui/docs/folio-icons) *(52 custom 24×24 editorial ink SVGs)*

### 2. Base UI, Editorial & Micro-Craft Primitives (`68` items — `@base-ui/react` & Paper-Styled)
- **Editorial Primitives (`3`):** [`byline`](https://trungtien-org.github.io/folio-ui/docs/byline) · [`footnote`](https://trungtien-org.github.io/folio-ui/docs/footnote) · [`reading-progress`](https://trungtien-org.github.io/folio-ui/docs/reading-progress)
- **Editorial Micro-Craft (`12`):** [`avatar-group`](https://trungtien-org.github.io/folio-ui/docs/avatar-group) · [`callout`](https://trungtien-org.github.io/folio-ui/docs/callout) · [`copy-field`](https://trungtien-org.github.io/folio-ui/docs/copy-field) · [`empty-state`](https://trungtien-org.github.io/folio-ui/docs/empty-state) · [`floating-action-bar`](https://trungtien-org.github.io/folio-ui/docs/floating-action-bar) · [`inline-edit`](https://trungtien-org.github.io/folio-ui/docs/inline-edit) · [`meter`](https://trungtien-org.github.io/folio-ui/docs/meter) · [`number-stepper`](https://trungtien-org.github.io/folio-ui/docs/number-stepper) · [`rating`](https://trungtien-org.github.io/folio-ui/docs/rating) · [`segmented-control`](https://trungtien-org.github.io/folio-ui/docs/segmented-control) · [`sparkline`](https://trungtien-org.github.io/folio-ui/docs/sparkline) · [`status-dot`](https://trungtien-org.github.io/folio-ui/docs/status-dot)
- **Actions & Forms (19):** [`action-button`](https://trungtien-org.github.io/folio-ui/docs/action-button) · [`button`](https://trungtien-org.github.io/folio-ui/docs/button) · [`checkbox`](https://trungtien-org.github.io/folio-ui/docs/checkbox) · [`combobox`](https://trungtien-org.github.io/folio-ui/docs/combobox) · [`date-picker`](https://trungtien-org.github.io/folio-ui/docs/date-picker) · [`file-dropzone`](https://trungtien-org.github.io/folio-ui/docs/file-dropzone) · [`form-field`](https://trungtien-org.github.io/folio-ui/docs/form-field) · [`hold-button`](https://trungtien-org.github.io/folio-ui/docs/hold-button) · [`input`](https://trungtien-org.github.io/folio-ui/docs/input) · [`input-group`](https://trungtien-org.github.io/folio-ui/docs/input-group) · [`otp-input`](https://trungtien-org.github.io/folio-ui/docs/otp-input) · [`radio-group`](https://trungtien-org.github.io/folio-ui/docs/radio-group) · [`secret-field`](https://trungtien-org.github.io/folio-ui/docs/secret-field) · [`select`](https://trungtien-org.github.io/folio-ui/docs/select) · [`slider`](https://trungtien-org.github.io/folio-ui/docs/slider) · [`switch`](https://trungtien-org.github.io/folio-ui/docs/switch) · [`tag-input`](https://trungtien-org.github.io/folio-ui/docs/tag-input) · [`textarea`](https://trungtien-org.github.io/folio-ui/docs/textarea) · [`toggle-group`](https://trungtien-org.github.io/folio-ui/docs/toggle-group)
- **Overlays & Menus (11):** [`alert-dialog`](https://trungtien-org.github.io/folio-ui/docs/alert-dialog) · [`command-menu`](https://trungtien-org.github.io/folio-ui/docs/command-menu) · [`context-menu`](https://trungtien-org.github.io/folio-ui/docs/context-menu) · [`dialog`](https://trungtien-org.github.io/folio-ui/docs/dialog) · [`drawer`](https://trungtien-org.github.io/folio-ui/docs/drawer) · [`dropdown-menu`](https://trungtien-org.github.io/folio-ui/docs/dropdown-menu) · [`hover-card`](https://trungtien-org.github.io/folio-ui/docs/hover-card) · [`popover`](https://trungtien-org.github.io/folio-ui/docs/popover) · [`sheet`](https://trungtien-org.github.io/folio-ui/docs/sheet) · [`toast`](https://trungtien-org.github.io/folio-ui/docs/toast) · [`tooltip`](https://trungtien-org.github.io/folio-ui/docs/tooltip)
- **Layout, Navigation & Disclosure (11):** [`accordion`](https://trungtien-org.github.io/folio-ui/docs/accordion) · [`breadcrumb`](https://trungtien-org.github.io/folio-ui/docs/breadcrumb) · [`calendar`](https://trungtien-org.github.io/folio-ui/docs/calendar) · [`card`](https://trungtien-org.github.io/folio-ui/docs/card) · [`carousel`](https://trungtien-org.github.io/folio-ui/docs/carousel) · [`collapsible`](https://trungtien-org.github.io/folio-ui/docs/collapsible) · [`pagination`](https://trungtien-org.github.io/folio-ui/docs/pagination) · [`resizable`](https://trungtien-org.github.io/folio-ui/docs/resizable) · [`scroll-area`](https://trungtien-org.github.io/folio-ui/docs/scroll-area) · [`separator`](https://trungtien-org.github.io/folio-ui/docs/separator) · [`tabs`](https://trungtien-org.github.io/folio-ui/docs/tabs)
- **Data Display, Typography & Feedback (12):** [`alert`](https://trungtien-org.github.io/folio-ui/docs/alert) · [`animated-number`](https://trungtien-org.github.io/folio-ui/docs/animated-number) · [`announcement-bar`](https://trungtien-org.github.io/folio-ui/docs/announcement-bar) · [`avatar`](https://trungtien-org.github.io/folio-ui/docs/avatar) · [`badge`](https://trungtien-org.github.io/folio-ui/docs/badge) · [`code-block`](https://trungtien-org.github.io/folio-ui/docs/code-block) · [`countdown`](https://trungtien-org.github.io/folio-ui/docs/countdown) · [`kbd`](https://trungtien-org.github.io/folio-ui/docs/kbd) · [`progress`](https://trungtien-org.github.io/folio-ui/docs/progress) · [`skeleton`](https://trungtien-org.github.io/folio-ui/docs/skeleton) · [`spinner`](https://trungtien-org.github.io/folio-ui/docs/spinner) · [`table`](https://trungtien-org.github.io/folio-ui/docs/table)

### 3. Signature Tactile Print & Editorial Publishing Blocks (`18` items)
[`article-header`](https://trungtien-org.github.io/folio-ui/docs/article-header) · [`blueprint-frame`](https://trungtien-org.github.io/folio-ui/docs/blueprint-frame) · [`bookmark-ribbon`](https://trungtien-org.github.io/folio-ui/docs/bookmark-ribbon) · [`drop-cap-article`](https://trungtien-org.github.io/folio-ui/docs/drop-cap-article) *(includes `PullQuote` & `Colophon`)* · [`editorial-grid`](https://trungtien-org.github.io/folio-ui/docs/editorial-grid) · [`field-notebook-entry`](https://trungtien-org.github.io/folio-ui/docs/field-notebook-entry) · [`folio-theme-switcher`](https://trungtien-org.github.io/folio-ui/docs/folio-theme-switcher) · [`index-card`](https://trungtien-org.github.io/folio-ui/docs/index-card) · [`issue-cover`](https://trungtien-org.github.io/folio-ui/docs/issue-cover) · [`margin-note`](https://trungtien-org.github.io/folio-ui/docs/margin-note) · [`page-spread`](https://trungtien-org.github.io/folio-ui/docs/page-spread) · [`perforated-ticket`](https://trungtien-org.github.io/folio-ui/docs/perforated-ticket) · [`print-preview`](https://trungtien-org.github.io/folio-ui/docs/print-preview) · [`receipt-slip`](https://trungtien-org.github.io/folio-ui/docs/receipt-slip) · [`risograph-duotone-canvas`](https://trungtien-org.github.io/folio-ui/docs/risograph-duotone-canvas) · [`stamp-button`](https://trungtien-org.github.io/folio-ui/docs/stamp-button) · [`washi-note`](https://trungtien-org.github.io/folio-ui/docs/washi-note) · [`wax-seal`](https://trungtien-org.github.io/folio-ui/docs/wax-seal)

### 4. Editorial, Data, AI, Workspace & SaaS Blocks (`29` items)
- **Data & Operations (8):** [`data-flow`](https://trungtien-org.github.io/folio-ui/docs/data-flow) · [`data-table`](https://trungtien-org.github.io/folio-ui/docs/data-table) · [`editorial-chart`](https://trungtien-org.github.io/folio-ui/docs/editorial-chart) · [`kanban-board`](https://trungtien-org.github.io/folio-ui/docs/kanban-board) · [`leaderboard`](https://trungtien-org.github.io/folio-ui/docs/leaderboard) · [`stat-bar`](https://trungtien-org.github.io/folio-ui/docs/stat-bar) · [`timeline`](https://trungtien-org.github.io/folio-ui/docs/timeline) · [`uptime-heatmap`](https://trungtien-org.github.io/folio-ui/docs/uptime-heatmap)
- **AI & Developer Workflows (6):** [`ai-agent-card`](https://trungtien-org.github.io/folio-ui/docs/ai-agent-card) · [`execution-trace`](https://trungtien-org.github.io/folio-ui/docs/execution-trace) · [`full-chat`](https://trungtien-org.github.io/folio-ui/docs/full-chat) · [`notification-center`](https://trungtien-org.github.io/folio-ui/docs/notification-center) · [`press-terminal`](https://trungtien-org.github.io/folio-ui/docs/press-terminal) · [`prompt-library`](https://trungtien-org.github.io/folio-ui/docs/prompt-library)
- **Workspace & Publishing Desk (8):** [`app-shell`](https://trungtien-org.github.io/folio-ui/docs/app-shell) · [`control-center`](https://trungtien-org.github.io/folio-ui/docs/control-center) · [`export-panel`](https://trungtien-org.github.io/folio-ui/docs/export-panel) · [`floating-dock`](https://trungtien-org.github.io/folio-ui/docs/floating-dock) · [`focus-timer`](https://trungtien-org.github.io/folio-ui/docs/focus-timer) · [`folder-deck`](https://trungtien-org.github.io/folio-ui/docs/folder-deck) · [`palette-picker`](https://trungtien-org.github.io/folio-ui/docs/palette-picker) · [`project-checklist`](https://trungtien-org.github.io/folio-ui/docs/project-checklist)
- **Media, Marketing & SaaS (7):** [`audio-article-player`](https://trungtien-org.github.io/folio-ui/docs/audio-article-player) · [`auth-card`](https://trungtien-org.github.io/folio-ui/docs/auth-card) · [`editorial-404`](https://trungtien-org.github.io/folio-ui/docs/editorial-404) · [`marketing-showcase`](https://trungtien-org.github.io/folio-ui/docs/marketing-showcase) · [`pricing-table`](https://trungtien-org.github.io/folio-ui/docs/pricing-table) · [`questionnaire`](https://trungtien-org.github.io/folio-ui/docs/questionnaire) · [`weather-almanac`](https://trungtien-org.github.io/folio-ui/docs/weather-almanac)

### 5. Interactive Print Studios (`3` items)
[`studio-risograph`](https://trungtien-org.github.io/folio-ui/docs/studio-risograph) *(Risograph Layer & Halftone Studio)* · [`studio-layout-composer`](https://trungtien-org.github.io/folio-ui/docs/studio-layout-composer) *(Zine & Broadsheet Layout Composer)* · [`studio-stamp-seal`](https://trungtien-org.github.io/folio-ui/docs/studio-stamp-seal) *(Rubber Stamp & Wax Seal Maker)*

### 6. Full-App Bilingual Templates (`4` items)
[`template-print-studio`](https://trungtien-org.github.io/folio-ui/docs/template-print-studio) *(2-Drum Risograph Print Studio & Greeting Card Press Room)* · [`template-digital-magazine`](https://trungtien-org.github.io/folio-ui/docs/template-digital-magazine) *(Broadsheet Digital Magazine)* · [`template-field-notebook`](https://trungtien-org.github.io/folio-ui/docs/template-field-notebook) *(Research Field-Notebook & AI Reader)* · [`template-indie-bookstore`](https://trungtien-org.github.io/folio-ui/docs/template-indie-bookstore) *(Indie Bookstore & Publishing House)*

---

## AI-Native DX: CLI, stdio MCP Server, 8 Modular Skills & `llms.txt`

`@trungtien-org/folio-ui-cli` bundles all **125 registry JSONs**, **`llms.txt`**, and **8 modular AI skills** directly inside `packages/cli/dist/assets/` with automatic HTTPS fallback to GitHub Pages, so every command and MCP tool runs cleanly from any directory (including `/tmp` outside the monorepo).

### Built-in stdio JSON-RPC 2.0 MCP Server (8 Tools)
Connect Claude Code, Cursor, Windsurf, or Antigravity:

```json
{
  "mcpServers": {
    "folio-ui": {
      "command": "node",
      "args": ["/path/to/folio-ui/packages/cli/dist/index.js", "mcp"]
    }
  }
}
```

Available MCP tools: `list_components`, `get_component`, `search_components`, `list_themes_and_tokens`, `list_skills`, `get_skill`, `generate_risograph_spec`, `get_print_craft_guide`.

### 8 Modular `folio-*` AI Skills (`3` Executable + `5` Playbooks)

| Skill | Kind | Purpose |
|---|---|---|
| `folio-risograph-halftone` | Executable | Generates 2–3 drum soy-ink separation specs, screen angles & `<RisographDuotoneCanvas />` JSX |
| `folio-paper-materials` | Executable | Audits WCAG contrast across all 10 palettes & configures GPU-safe SVG paper grain |
| `folio-editorial-typography` | Executable | Computes classical EN/VI editorial type scales tuned for stacked Vietnamese diacritics |
| `folio-tufte-layout` | Playbook | Multi-column broadsheet grids & responsive Edward Tufte sidenote margins |
| `folio-stamp-seal-craft` | Playbook | Pairs `StampButton`, `WaxSeal`, `PerforatedTicket` & `ReceiptSlip` with Web Audio cues |
| `folio-bilingual-vi-editorial` | Playbook | Line-height, diacritic breathing room & bilingual EN/VI publishing copy standards |
| `folio-mcp-integration` | Playbook | Configures AI coding agents with the bundled `@trungtien-org/folio-ui-cli` MCP server |
| `folio-registry-authoring` | Playbook | Authors new `@base-ui/react` registry components with `@registry` JSDoc pragmas |

### Machine-Readable Endpoints
- Registry Index: `https://trungtien-org.github.io/folio-ui/r/registry.json`
- Skills Catalog: `https://trungtien-org.github.io/folio-ui/skills/catalog.json`
- Concise LLM Guide: `https://trungtien-org.github.io/folio-ui/llms.txt`
- Full LLM Reference: `https://trungtien-org.github.io/folio-ui/llms-full.txt`

---

## Accessibility & Print Craft Benchmarks

| Gate / Benchmark | Verified Status | How It Is Checked |
|---|---|---|
| **10-Palette Token Contrast** | **PASS** (`fg/bg ≥ 7:1`, `fg/surface ≥ 7:1`, `fg/surface-alt ≥ 7:1`, `muted/bg ≥ 7:1`, `muted/surface ≥ 7:1`, `muted/surface-alt ≥ 4.5:1`, `accentFg/accent ≥ 4.5:1`) | Automated in `packages/ui/src/__tests__/contrast-and-registry.test.ts` on every test run |
| **Static HTTP 200 Direct Routes** | **PASS** (`135+` public routes & `/docs/<slug>` return HTTP 200; unknown routes return real HTTP 404) | Verified on a strict static server without SPA fallback via `npm run verify:static` |
| **Typography & Focus Guarantees** | Global 2px `:focus-visible`, Skip-to-content link, dynamic `<html lang>` & `<link rel="canonical">`, `prefers-reduced-motion` + `prefers-color-scheme`, audio off by default | Enforced in `tokens.css`, `FolioProvider.tsx`, `App.tsx`, and Vitest suite |
| **GPU-Safe Paper Grain & Calm Docs** | 180×180 tiled SVG `feTurbulence` (`numOctaves="2"`, `stitchTiles="stitch"`); halftone/drafting grids reserved for `.folio-paper` demo stages while docs use `.folio-reading-surface` | Enforced in `tokens.css` & verified across desktop/mobile Playwright QA |
| **Registry & Standalone CLI Integrity** | `125/125` live showcase demos, `0` relative `../` imports, `100%` HTTPS `registryDependencies`, CLI/MCP `/tmp` pass | `npm test` + `verify-showcase-coverage.mjs` + `npm pack --dry-run` in CI |

---

## Local Development & Contributing

```bash
git clone https://github.com/trungtien-org/folio-ui.git
cd folio-ui
npm install

npm run dev              # Launch bilingual EN/VI showcase (apps/web)
npm run typecheck        # Strict TypeScript check across ui, cli, and web
npm test                 # Vitest + standalone CLI/MCP tests + 125/125 showcase coverage
npm run build            # Build packages/ui, registry JSON, packages/cli, apps/web & static HTTP 200 routes
npm run build:registry   # Regenerate public/r/*.json, llms.txt, llms-full.txt, sitemap.xml & TS props metadata
npm run verify:static    # Verify direct-link HTTP 200 & real 404 on a strict static server without SPA fallback
```

Contributions are welcome! Please ensure `npm run typecheck && npm test && npm run build && npm run build:registry` pass cleanly and every new component or block includes a `@registry` JSDoc pragma, WCAG AAA token usage (`var(--folio-*)`), and a live showcase entry. See [CHANGELOG.md](./CHANGELOG.md) for full release history.

---

## Sister Libraries in `trungtien-org`

| Library | Aesthetic & Domain Focus | Live Showcase | Repository |
|---|---|---|---|
| **`nibble-ui`** | Multi-era pixel component library across 5 nostalgic eras (`8bit`, `gameboy`, `rpg`, `win98`, `neo`) | [Live Docs](https://trungtien-org.github.io/nibble-ui/) | [`trungtien-org/nibble-ui`](https://github.com/trungtien-org/nibble-ui) |
| **`dial-ui`** | Tactile hardware, Dieter Rams industrial design, Teenage Engineering field gear, Eurorack, Avionics & CRT | [Live Docs](https://trungtien-org.github.io/dial-ui/) | [`trungtien-org/dial-ui`](https://github.com/trungtien-org/dial-ui) |
| **`folio-ui`** *(this repo)* | Tactile print, paper craft & editorial publishing (`risograph`, `broadsheet`, `notebook`, `blueprint`, `zine`) | [Live Docs](https://trungtien-org.github.io/folio-ui/) | [`trungtien-org/folio-ui`](https://github.com/trungtien-org/folio-ui) |
| **`inkwell-ui`** | Hand-drawn ink, architectural draft, cold-press watercolor, East Asian / Đông Hồ woodblock & atelier chalk | [Live Docs](https://trungtien-org.github.io/inkwell-ui/) | [`trungtien-org/inkwell-ui`](https://github.com/trungtien-org/inkwell-ui) |
| **`prism-ui`** | Optical glass, pointer-reactive lighting & 5 physical architectural materials for shadcn & React 19 | [Live Docs](https://trungtien-org.github.io/prism-ui/) | [`trungtien-org/prism-ui`](https://github.com/trungtien-org/prism-ui) |
| **`forma-ui`** | Swiss Graphic, Bauhaus, Neo-Brutal, High-Density TUI & Kinetic Poster design system | [Live Docs](https://trungtien-org.github.io/forma-ui/) | [`trungtien-org/forma-ui`](https://github.com/trungtien-org/forma-ui) |
| **`gov-ui`** | Authoritative WCAG 2.2 AA/AAA component library for universities, research institutes & public institutions | [Live Docs](https://trungtien-org.github.io/gov-ui/) | [`trungtien-org/gov-ui`](https://github.com/trungtien-org/gov-ui) |

---

## License

MIT © [trungtien-org](https://github.com/trungtien-org) — see [LICENSE](./LICENSE).
