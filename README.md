# Folio UI (v2.2.0)

> **Tactile Print, Paper Craft & Editorial Publishing Component Library for React 19 & Tailwind CSS v4.**  
> One unified non-pixel API transforming across **5 distinct physical paper & print materials** (`risograph`, `broadsheet`, `notebook`, `blueprint`, `zine`) × **Light / Dark** modes.

[![CI](https://github.com/trungtien-org/folio-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/trungtien-org/folio-ui/actions/workflows/ci.yml)
[![Deploy Pages](https://github.com/trungtien-org/folio-ui/actions/workflows/pages.yml/badge.svg)](https://trungtien-org.github.io/folio-ui/)
[![Live Showcase](https://img.shields.io/badge/Live_Showcase-v2.2.0-c41874?style=flat-square)](https://trungtien-org.github.io/folio-ui/)
[![License: MIT](https://img.shields.io/badge/License-MIT-3255a4?style=flat-square)](./LICENSE)
[![React 19](https://img.shields.io/badge/React-19-141311?style=flat-square)](https://react.dev)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-0a3666?style=flat-square)](https://tailwindcss.com)

---

![Folio UI v2.2 — Risograph Light Showcase](./docs/screenshots/risograph-light.png)

## Why Folio UI?

Digital interfaces do not have to feel like sterile glass—and nostalgic design does not have to mean pixel art. **Folio UI** (`@trungtien-org/folio-ui`) distills five physical printmaking and publishing crafts into an accessible React 19 design system built on `@base-ui/react`:

- **5 Physical Materials × Light/Dark (10 Automated WCAG AAA Palettes):**
  - `risograph` (`#FAF4E6` / `#191522`) — Soy-ink overprints (Fluorescent Pink `#FF48B0`, Medium Blue `#3255A4`, Sunflower `#FFB511`), dual-layer registration offset shadows, and halftone screens on warm uncoated cotton stock.
  - `broadsheet` (`#F8F6F1` / `#111110`) — NYT / Monocle editorial grids, zero shadow, sharp corners, double top/bottom newspaper rules, literary Newsreader serif, and Edward Tufte margin sidenotes.
  - `notebook` (`#F5F1E6` / `#171B21`) — Midori MD / Hobonichi cream stock, 24px dot-grid & ruled lines, vertical red margin rule, stitched spine seam, translucent diagonal washi tape, and highlighter sweeps.
  - `blueprint` (`#E5F0FA` / `#0A3666`) — 19th-century Prussian cyanotype & diazo drafting vellum, 2-tier 16px/80px coordinate grid, 4 L-shaped corner crop marks, engineering title blocks, and **100% IBM Plex Mono** typography.
  - `zine` (`#EADBC3` / `#1E1813`) — Coarse recycled kraft stock, heavy 2px black photocopy borders, hard 5px offset collage shadows, subtle organic tilt, perforated tear seams, and vermilion rubber stamps.
- **Verified Accessibility & Knowns UI Craft:**
  - All 10 palettes are automatically verified in CI for WCAG AAA text contrast (`fg ≥ 9.7:1`, `muted ≥ 7.9:1`) and AA accent buttons (`≥ 5.3:1`).
  - Zero issues across all 5 Knowns UI engineering checkers (`surface-theming`, `alignment`, `accessibility`, `data-presentation`, `motion-choreography`).
  - Honors `prefers-color-scheme`, `prefers-reduced-motion`, crisp 2px `:focus-visible` rings, skip-to-content navigation, and audio off by default (`defaultSound={false}`).
- **Standout Bilingual EN / VI Editorial Typography:**
  - Verified five-voice stack (`Fraunces`, `Newsreader`, `Source Serif 4`, `Be Vietnam Pro`, `IBM Plex Mono`) tuned so Vietnamese stacked diacritics (`ế`, `ắ`, `ộ`, `ử`, `ơ`, `ư`) breathe effortlessly.

---

## Visual Tour (v2.2)

| Broadsheet Vietnamese Edition | Blueprint Dark Cyanotype (100% Mono) |
|---|---|
| ![Broadsheet VI](./docs/screenshots/broadsheet-vi.png) | ![Blueprint Dark](./docs/screenshots/blueprint-dark.png) |

| New: Print Studio & Risograph Portfolio Template | 106 Live Components & Print Blocks |
|---|---|
| ![Print Studio Template](./docs/screenshots/print-studio-template.png) | ![Components Catalog](./docs/screenshots/components-catalog.png) |

| Live Risograph Layer Studio | 52 Custom Editorial Ink Icons |
|---|---|
| ![Risograph Studio](./docs/screenshots/risograph-studio.png) | ![Editorial Ink Icons](./docs/screenshots/editorial-icons.png) |

---

## Ecosystem Overview

| Pillar | Included in Folio UI v2.2.0 |
|---|---|
| **Base UI Components** | 53 accessible `@base-ui/react` & paper-styled primitives (`Button`, `ActionButton`, `HoldButton`, `AnimatedNumber`, `Countdown`, `AnnouncementBar`, `Calendar`, `DatePicker`, `Carousel`, `Combobox`, `ContextMenu`, `Drawer`, `FileDropzone`, `FormField`, `InputGroup`, `OtpInput`, `SecretField`, `TagInput`, `Resizable`, `Dialog`, `Tabs`, `Accordion`, `Select`, `Slider`, `Switch`, `Toast`, `Table`, `CommandMenu`, `CodeBlock`, …) |
| **Signature Print Blocks** | 14 original tactile blocks: `StampButton`, `PerforatedTicket`, `IndexCard` & `IndexCardDeck`, `WashiNote`, `EditorialMasthead` & `EditorialGrid`, `DropCapArticle`, `MarginNote`, `RisographDuotoneCanvas`, `BookmarkRibbon`, `ReceiptSlip`, `BlueprintFrame`, `WaxSeal`, `FieldNotebookEntry`, `FolioThemeSwitcher` |
| **App, Data, AI & SaaS Blocks** | 29 print & editorial blocks: `DataTable`, `DataFlow`, `KanbanBoard`, `Timeline`, `UptimeHeatmap`, `EditorialChart`, `StatBar`, `Leaderboard`, `AiAgentCard`, `ExecutionTrace`, `FullChat`, `PromptLibrary`, `PressTerminal`, `NotificationCenter`, `AppShell`, `ControlCenter`, `FocusTimer`, `ProjectChecklist`, `ExportPanel`, `PalettePicker`, `AudioArticlePlayer`, `Questionnaire`, `PricingTable`, `AuthCard`, `MarketingShowcase`, `Editorial404`, `WeatherAlmanac`, `FolderDeck`, `FloatingDock` |
| **100% Live Showcase + 106 Detail Docs** | All **106 registry items** render live in `apps/web` with dedicated `/docs/:slug` pages (5-material live preview + auto-extracted TypeScript Props table), `/blocks`, `/releases`, and `Editorial404` |
| **Interactive Studios** | 3 live creative studios: `RisographStudio`, `EditorialLayoutComposer`, `StampAndSealStudio` |
| **Full-App Templates** | 4 bilingual interactive templates: `TemplatePrintStudioPortfolio` (**new in v2.2**), `TemplateDigitalMagazine`, `TemplateFieldNotebook`, `TemplateIndieBookstore` |
| **Custom Ink Icons** | 52 hand-crafted 24×24 editorial, printmaking, stationery & drafting SVG icons |
| **shadcn Registry (Primary)** | 106 `/r/*.json` items with explicit `target` paths, full HTTPS `registryDependencies`, and rewritten `@/lib/folio/*` & `@/components/ui/folio/*` imports + `/llms.txt` + `/llms-full.txt` |
| **Standalone CLI, MCP & AI Skills** | `@trungtien-org/folio-ui-cli` (`init`, `add`, `list`, `diff`, `skill`, `mcp` stdio JSON-RPC 2.0 server) with bundled `dist/assets/` + Pages HTTPS fallback so it runs from any directory (including `/tmp`) + 8 modular `folio-*` AI skills |

---

## Quick Start

### Option 1 — shadcn-compatible Registry JSON (Recommended — Works Today)

Install any component directly into a React 19 + Tailwind CSS v4 project (with `@/*` mapped to `./src/*`):

```bash
npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/folio-provider.json
npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/stamp-button.json
npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/perforated-ticket.json
```

Import the generated stylesheet once in your global CSS (`src/index.css`):

```css
@import "tailwindcss";
@import "./styles/folio/index.css";
```

```tsx
import { FolioProvider } from "@/components/ui/folio/folio-provider";
import { StampButton } from "@/components/ui/folio/stamp-button";
import { PerforatedTicket } from "@/components/ui/folio/perforated-ticket";

export function App() {
  return (
    <FolioProvider defaultTheme="risograph" defaultMode="light" defaultPaperGrain>
      <main className="folio-paper min-h-screen p-8 space-y-6">
        <StampButton stampText="PRESS APPROVED">Approve Proof</StampButton>
        <PerforatedTicket title="Risograph Open-Press Night" />
      </main>
    </FolioProvider>
  );
}
```

### Option 2 — Scoped Package & Standalone CLI (GitHub / Local Tarball)

> **Distribution note:** `@trungtien-org/folio-ui` and `@trungtien-org/folio-ui-cli` are currently distributed via GitHub source or local tarball (`npm pack`) and are **not yet published on `npmjs.org`**. Do not install the unscoped `folio-ui` name from npmjs.org (that unscoped name belongs to an unrelated package).

```bash
git clone https://github.com/trungtien-org/folio-ui.git
cd folio-ui && npm install && npm run build

# Run CLI & skills from ANY directory (even /tmp — bundled assets + HTTPS fallback)
node packages/cli/dist/index.js list
node packages/cli/dist/index.js add folio-provider stamp-button
node packages/cli/dist/index.js skill list
node packages/cli/dist/index.js skill add all
```

### Option 3 — Standalone stdio MCP Server

Connect Claude Code, Cursor, Windsurf, or Antigravity to the built-in stdio MCP server:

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

---

## Development

```bash
npm install
npm run dev              # Launch bilingual EN/VI showcase (apps/web)
npm run typecheck        # Strict TypeScript check across all workspaces
npm test                 # Vitest UI + contrast + registry tests + standalone CLI/MCP tests + 100% showcase coverage
npm run build            # Build packages/ui, registry JSON, packages/cli (with bundled assets), and apps/web
npm run build:registry   # Regenerate apps/web/public/r/*.json, llms.txt, llms-full.txt, sitemap.xml & props metadata
```

See [CHANGELOG.md](./CHANGELOG.md) for full release history and [docs/research-and-manifesto.md](./docs/research-and-manifesto.md) for printmaking research notes.

## License

MIT © [trungtien-org](https://github.com/trungtien-org)
