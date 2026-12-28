# Folio UI

> **Tactile Print, Paper Craft & Editorial Publishing Component Library for React 19 & Tailwind CSS v4.**  
> One unified non-pixel API switching smoothly across **5 physical paper & ink materials** (`risograph`, `broadsheet`, `notebook`, `blueprint`, `zine`) × **Light / Dark** modes.

[![Live Showcase](https://img.shields.io/badge/Live_Showcase-GitHub_Pages-c51d76?style=flat-square)](https://trungtien-org.github.io/folio-ui/)
[![License: MIT](https://img.shields.io/badge/License-MIT-2b4ea2?style=flat-square)](./LICENSE)
[![React 19](https://img.shields.io/badge/React-19-141311?style=flat-square)](https://react.dev)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-0f4c7a?style=flat-square)](https://tailwindcss.com)

---

![Folio UI — Risograph Light Showcase](./docs/screenshots/risograph-light.png)

## Why Folio UI?

Digital interfaces do not have to feel like sterile glass—and nostalgic design does not have to mean pixel art. **`folio-ui`** distills five physical printmaking and publishing crafts into an accessible React 19 design system built on `@base-ui/react`:

- **5 Physical Materials × Light/Dark (10 WCAG AAA Palettes):**
  - `risograph` — Official soy-ink swatches (Fluorescent Pink, Medium Blue, Sunflower, Hunter Green), multiply overprint blend, micro-registration shifts, and halftone screens on warm uncoated cotton stock.
  - `broadsheet` — NYT / Monocle / Kinfolk editorial grids, hairline 1px rules, literary drop caps, and Edward Tufte margin sidenotes.
  - `notebook` — Midori MD cream stock (`#F5F2EB`), subtle 20px cross-grid, stitched binding spine, translucent Japanese washi tape notes, and highlighter sweeps.
  - `blueprint` — 19th-century Prussian cyanotype (`#082038`) & diazo drafting vellum, orthogonal engineering grids, crop marks, and title blocks.
  - `zine` — Recycled kraft paper (`#EBE1CE`), perforated tear stubs, stark offset ink borders, and vermilion rubber stamps.
- **Performance-Safe Paper Craft & Procedural Audio:**
  - GPU-friendly `180×180` tiled SVG `feTurbulence` paper grain Data URI (`numOctaves="2"`, `stitchTiles="stitch"`) — toggleable via `<FolioProvider defaultPaperGrain>`.
  - Zero-asset procedural Web Audio API sound synthesis (`page-turn`, `stamp-thud`, `paper-tear`, `pencil-tick`, `ink-click`, `wax-seal`), SSR-safe and `reducedMotion`-aware.
- **Standout Bilingual EN / VI Editorial Typography:**
  - Verified four-voice stack (`Fraunces`, `Source Serif 4`, `Be Vietnam Pro`, `IBM Plex Mono`) tuned so Vietnamese stacked diacritics (`ế`, `ắ`, `ộ`, `ử`, `ơ`, `ư`) breathe effortlessly.

---

## Visual Tour

| Broadsheet Vietnamese Edition | Blueprint Dark Cyanotype |
|---|---|
| ![Broadsheet VI](./docs/screenshots/broadsheet-vi.png) | ![Blueprint Dark](./docs/screenshots/blueprint-dark.png) |

| Signature Print & Editorial Catalog | Live Risograph Layer & Halftone Studio |
|---|---|
| ![Components Catalog](./docs/screenshots/components-catalog.png) | ![Risograph Studio](./docs/screenshots/risograph-studio.png) |

| 52 Custom Editorial Ink SVG Icons |
|---|
| ![Editorial Ink Icons](./docs/screenshots/editorial-icons.png) |

---

## Ecosystem Overview

| Pillar | Included in `folio-ui` |
|---|---|
| **Base UI Components** | 53 accessible `@base-ui/react` & paper-styled primitives (`Button`, `ActionButton`, `HoldButton`, `AnimatedNumber`, `Countdown`, `AnnouncementBar`, `Calendar`, `DatePicker`, `Carousel`, `Combobox`, `ContextMenu`, `Drawer`, `FileDropzone`, `FormField`, `InputGroup`, `OtpInput`, `SecretField`, `TagInput`, `Resizable`, `Dialog`, `Tabs`, `Accordion`, `Select`, `Slider`, `Switch`, `Toast`, `Table`, `CommandMenu`, `CodeBlock`, …) |
| **Signature Print Blocks** | 14 original tactile blocks: `StampButton`, `PerforatedTicket`, `IndexCard` & `IndexCardDeck`, `WashiNote`, `EditorialMasthead` & `EditorialGrid`, `DropCapArticle`, `MarginNote`, `RisographDuotoneCanvas`, `BookmarkRibbon`, `ReceiptSlip`, `BlueprintFrame`, `WaxSeal`, `FieldNotebookEntry`, `FolioThemeSwitcher` |
| **App, Data, AI & SaaS Blocks** | 29 print & editorial blocks: `DataTable`, `DataFlow`, `KanbanBoard`, `Timeline`, `UptimeHeatmap`, `EditorialChart`, `StatBar`, `Leaderboard`, `AiAgentCard`, `ExecutionTrace`, `FullChat`, `PromptLibrary`, `PressTerminal`, `NotificationCenter`, `AppShell`, `ControlCenter`, `FocusTimer`, `ProjectChecklist`, `ExportPanel`, `PalettePicker`, `AudioArticlePlayer`, `Questionnaire`, `PricingTable`, `AuthCard`, `MarketingShowcase`, `Editorial404`, `WeatherAlmanac`, `FolderDeck`, `FloatingDock` |
| **100% Live Showcase** | All **105 registry items** render live & interactive in `apps/web` — enforced automatically by `npm run verify:showcase` |
| **Interactive Studios** | 3 live creative studios: `RisographStudio`, `EditorialLayoutComposer`, `StampAndSealStudio` |
| **Full-App Templates** | 3 bilingual interactive templates: `TemplateDigitalMagazine`, `TemplateFieldNotebook` (AI Reader), `TemplateIndieBookstore` |
| **Custom Ink Icons** | 52 hand-crafted 24×24 editorial, printmaking, stationery & drafting SVG icons (`folio-ui/icons`) |
| **Dual Distribution** | Standalone npm package (`folio-ui` + `folio-ui/styles.css`) + shadcn-compatible Registry JSON (`/r/registry.json`, `/r/*.json`) + `/llms.txt` |
| **CLI, MCP & AI Skills** | `@folio-ui/cli` (`init`, `add`, `list`, `diff`, `skill`, `mcp` stdio JSON-RPC 2.0 server) + 8 modular `folio-*` AI skills (including executable contrast audit, Riso spec, and type-scale scripts) |

---

## Quick Start

### Option 1 — Standalone npm Package

```bash
npm install folio-ui
```

```tsx
import {
  FolioProvider,
  FolioThemeSwitcher,
  EditorialMasthead,
  DropCapArticle,
  MarginNote,
  MarginNoteContainer,
  StampButton,
} from "folio-ui";
import "folio-ui/styles.css";

export function App() {
  return (
    <FolioProvider defaultTheme="risograph" defaultMode="light" defaultPaperGrain>
      <main className="folio-paper min-h-screen p-8 space-y-6">
        <FolioThemeSwitcher />
        <EditorialMasthead publication="THE MERIDIAN PRESS" />
        <MarginNoteContainer>
          <DropCapArticle headline="Crafted for Deep Reading">
            <p>
              Tactile digital publishing begins with calm paper contrast.
              <MarginNote number={1}>
                Sidenotes sit cleanly in the desktop margin and fold neatly on mobile.
              </MarginNote>
            </p>
          </DropCapArticle>
        </MarginNoteContainer>
        <StampButton stampText="PRESS APPROVED">Approve Proof</StampButton>
      </main>
    </FolioProvider>
  );
}
```

### Option 2 — Folio UI CLI & shadcn Registry

```bash
npx @folio-ui/cli init
npx @folio-ui/cli add folio-provider stamp-button perforated-ticket margin-note
npx @folio-ui/cli list

# Or directly via shadcn CLI
npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/stamp-button.json
```

### Option 3 — Built-in stdio MCP Server & Modular AI Skills

Add `@folio-ui/cli mcp` to Claude Code, Cursor, Windsurf, or Antigravity:

```json
{
  "mcpServers": {
    "folio-ui": {
      "command": "npx",
      "args": ["-y", "@folio-ui/cli", "mcp"]
    }
  }
}
```

Install modular print & editorial AI skills:

```bash
npx @folio-ui/cli skill list
npx @folio-ui/cli skill add all
```

---

## Development

```bash
npm install
npm run dev              # Launch bilingual EN/VI showcase (apps/web)
npm run typecheck        # Strict TypeScript check across all workspaces
npm test                 # Vitest UI suite + CLI & MCP server tests + 100% showcase coverage check
npm run build            # Build packages/ui, packages/cli, registry JSON, and apps/web
npm run build:registry   # Regenerate apps/web/public/r/*.json, llms.txt & verify 100% live coverage
```

Read the full research notes and design philosophy in [docs/research-and-manifesto.md](./docs/research-and-manifesto.md).

## License

MIT © [trungtien-org](https://github.com/trungtien-org)
