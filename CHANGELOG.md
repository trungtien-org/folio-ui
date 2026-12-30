# Changelog

All notable changes to **Folio UI** (`@trungtien-org/folio-ui` & `@trungtien-org/folio-ui-cli`) are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.4.0] — 2026-12-30

### Added
- **12 Editorial Micro-Craft Components (`106 → 118` registry items, category: `micro-craft`)**:
  - `SegmentedControl` (`segmented-control`), `EditionStepper` (`number-stepper`), `InkStatusDot` (`status-dot`), `MarginCallout` (`callout`), `CopyField` (`copy-field`), `InlineEdit` (`inline-edit`), `AvatarGroup` (`avatar-group`), `EditorialRating` (`rating`), `InkSparkline` (`sparkline`), `InkMeter` (`meter`), `EmptyState` (`empty-state`), and `FloatingActionBar` (`floating-action-bar`).
- **Editorial Micro-Craft Workbench**: New interactive section (`01B`) on `HomePage` showcasing all 12 new micro-components working together across all 5 print materials × Light/Dark modes.
- **Full Showcase Coverage & Vitest Suites**: Added live EN/VI interactive demos (`apps/web/src/showcase/microCraftDemos.tsx`) covering 118/118 registry items and comprehensive unit tests (`packages/ui/src/__tests__/micro-craft.test.tsx`).

### Changed
- **Unified Motion Choreography & Surface Hierarchy**: Added `--folio-dur-fast` / `--folio-dur` / `--folio-dur-slow` / `--folio-dur-glide` tokens, zero-FOUC boot script in `apps/web/index.html`, `.folio-switching` 1-frame transition guard in `FolioProvider`, `.folio-fold` (`grid-template-rows`) collapsible disclosures, `.folio-well` hairline inner surfaces, `.folio-num` (`tabular-nums`), and asymmetric open/close animations for dialogs/popovers/floating bars.
- **Flattened Nested Boxes (Max 2 Bordered Surface Layers)**: Removed redundant outer border in Blueprint Hero, duplicate left red margin line in Notebook cards, and nested `.folio-sheet` frames across Risograph Specimen, `TemplatePrintStudioPortfolio`, `RisographStudio`, `EditorialLayoutComposer`, `StampAndSealStudio`, `DocsPage`, and `ComponentDetailPage`.
- **Mobile & Touch Ergonomics**: Switched `body` to `overflow-x: clip`, added `min-h-dvh` & `max-h-[82dvh]`, bumped all `<input>`/`<textarea>`/`<select>` controls to `text-base sm:text-sm` (prevents iOS focus zoom), added `.folio-touch-target` (≥ 44×44px on coarse pointers), and converted mobile filter strips on Catalog & Templates into single-row horizontal scrollbars.
- **Strict Visual-Craft Audit**: Verified 0 issues across all 6/6 strict checkers (`accessibility`, `alignment`, `data-presentation`, `motion-choreography`, `responsive`, `surface-theming`) on both `packages/ui/src` and `apps/web/src`.

## [2.3.0] — 2026-12-29

### Added
- **Direct Competitor & Inspiration Field Study (`docs/competitor-study.md`)**: Live Playwright visual inspection and architectural comparison of Looseleaf, Fabricator UI Blueprint, Paper & Ink (`hammadrizvi.tech`), and Dotdrum Print Studio Template — strictly distilling physical craft principles without copying code or assets.
- **2-Drum Ink Pass Separation & Corner Registration Marks**: Added `layerMode` (`"overprint" | "drum-a" | "drum-b"`) and `showRegistrationMarks` (`⊕` corner press crosshairs) to `renderRisographHalftone` (`lib/halftone.ts`) and `RisographDuotoneCanvas`, with overlapping multiply swatch pills.
- **Stationery Hardware Props**: Added optional `pageNo` folio numbering and metallic SVG paperclip (`showPaperclip`) to `FieldNotebookEntry`, plus `pinStyle?: "washi" | "paperclip"` to `WashiNote`.
- **Architectural Drafting Frame Precision**: Added inner dashed datum frame, coordinate axis witness ticks (`A · B · C · D`), reticle indicator (`⊕`), and `dimensions` / `datumLabel` / `showReticle` props to `BlueprintFrame`.

### Changed
- **Notebook & Zine Theme Craft**: Added flush Hobonichi-style right-edge color index tabs on Notebook catalog cards (zero mobile horizontal overflow) and diagonal DIY photocopy corner tape strips on Zine catalog cards.
- **Blueprint Theme Chrome**: Added subtle inner dashed datum guides on Blueprint mastheads and crop frames.
- **TemplatePrintStudioPortfolio Upgrade**: Added interactive **2-Drum Pass Inspector** (`Overprint (2-Drum)` / `Pass 1` / `Pass 2`), **Halftone Screen Pitch selector** (`85 LPI Fine` / `65 LPI Classic` / `45 LPI Poster`), **3-tile Press Dossier KPI strip** (`Copies` / `LPI Screen` / `Per Unit`), and a third uncoated paper stock (`300gsm Kraft Folded Card`).
- **Flagship Documentation & README Overhaul**: Rewrote root `README.md`, `packages/ui/README.md`, and `packages/cli/README.md` with fresh `v2.3.0` Playwright screenshots, categorized 106-item live index with `/docs/<slug>` links, verified `shadcn` Quick Start, AI-Native CLI/MCP/Skills guide, WCAG AAA 10/10 benchmarks, and the 7-library `trungtien-org` Sister Libraries table.

## [2.2.0] — 2026-12-29

### Added
- **Print Studio & Risograph Portfolio Template (`TemplatePrintStudioPortfolio` / `template-print-studio`)**: Interactive 2-drum Risograph print studio & greeting card commission template with live halftone separation preview, misregistration shift slider, edition archive, paper stock selector, and press run estimator.
- **Path-based SPA Router & 106 Component Detail Pages (`/docs/:slug`)**: Dedicated documentation page for every registry item with live interactive preview, 5-material × Light/Dark switcher, auto-extracted TypeScript Props table, JSX usage example, dependency graph links, and prev/next navigation.
- **Dedicated Routes**: `/blocks` filtered blocks view, `/releases` changelog page, and custom `Editorial404` Not Found route (with GitHub Pages `404.html` path restoration).
- **SEO & Brand Identity**: `favicon.svg`, `og.png`, OpenGraph & Twitter Card meta tags, canonical link, `robots.txt`, `sitemap.xml`, and `llms-full.txt`.
- **Standalone CLI & MCP Assets**: Bundled `r/*.json`, `llms.txt`, and `skills/` into `packages/cli/dist/assets/` plus HTTPS fallback to GitHub Pages so the CLI and stdio MCP server run 100% standalone from any directory (including `/tmp`).
- **Expanded Verification & CI**: Automated 10-palette WCAG contrast test, registry integrity test (0 `../` relative imports, 100% full HTTPS `registryDependencies`, required `target` fields), out-of-repo CLI/MCP tests, and `npm pack --dry-run` checks.

### Changed
- **Scoped Package Names**: Migrated `packages/ui` to `@trungtien-org/folio-ui` and `packages/cli` to `@trungtien-org/folio-ui-cli`, synchronized at `v2.2.0` across all workspaces, CLI, MCP, docs, and `llms.txt`. Copied `MIT LICENSE` directly into both packages.
- **Primary Install Flow**: Removed unscoped `npm install folio-ui` (which collided with an unrelated npm package) and promoted `npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/<slug>.json` as the primary installation method, with transparent documentation that `@trungtien-org/*` packages are currently distributed via GitHub/local tarball.
- **shadcn Registry Compatibility**: Added explicit `target` paths to every registry file, rewrote all relative imports to `@/lib/folio/*` and `@/components/ui/folio/*`, converted all `registryDependencies` to full HTTPS URLs, and auto-inferred external npm `dependencies`.
- **Accessibility & Knowns UI (`knu-*`) Strict Zero-Issue Polish**:
  - Passed all 5 Knowns UI executable checkers (`surface-theming`, `alignment`, `accessibility`, `data-presentation`, `motion-choreography`) with **0 issues** on both `packages/ui/src` and `apps/web/src`.
  - Tuned `--folio-muted` across all 10 palettes so both primary text and muted text meet WCAG AAA (`>= 7.9:1` on surface/background).
  - Raised all sub-11px typography to `>= 11px`, added Skip-to-content link, replaced navbar `<button>` links with semantic `<a href>` links, added global `:focus-visible` ring, and wired `FolioProvider` to respect `prefers-color-scheme` and `prefers-reduced-motion` (with audio defaulting to off).
  - Synchronized `<html lang="en|vi">` and `document.title` dynamically with locale and route; scrubbed leftover English strings in Vietnamese mode.
  - Enforced 100% `IBM Plex Mono` typography (including prose/serif) in Blueprint theme and distinct display typography and hero structure across all 5 print materials.

### Fixed
- Fixed horizontal code block clipping by adding a Wrap/Scroll toggle to `CodeBlock`.
- Fixed mobile menu missing audio & paper grain toggles and truncated search placeholders.
- Fixed fractional CSS pixels, `transition-all` repaints, `translate(-50%, -50%)` modal centering, and clickable `<div>` accessibility issues.

## [2.1.0] — 2026-12-29

### Changed
- Overhauled all 5 physical print materials (`risograph`, `broadsheet`, `notebook`, `blueprint`, `zine`) with distinct structural chrome, ornaments, borders, shadows, and specimen cards.

## [2.0.0] — 2026-12-28

### Added
- Expanded library to 105 live registry items (53 base UI primitives, 49 tactile print blocks/studios/templates, 3 foundation items) with 100% live showcase coverage verification (`verify-showcase-coverage.mjs`).

## [1.0.0] — 2026-12-28

### Added
- Initial release of Folio UI with 5 tactile print materials × Light/Dark modes, 52 custom editorial ink SVG icons, 3 interactive studios, 3 full-app templates, CLI, stdio MCP server, and 8 modular AI skills.
