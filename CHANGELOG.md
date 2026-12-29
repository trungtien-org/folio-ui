# Changelog

All notable changes to **Folio UI** (`@trungtien-org/folio-ui` & `@trungtien-org/folio-ui-cli`) are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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
