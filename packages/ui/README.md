# @trungtien-org/folio-ui

Tactile print, paper craft & editorial publishing component library for **React 19** and **Tailwind CSS v4** (`v2.4.0`).

One unified non-pixel component API switching seamlessly across **5 physical print artifacts** (`risograph`, `broadsheet`, `notebook`, `blueprint`, `zine`) × Light/Dark modes (**10 automated WCAG AAA palettes**), built on `@base-ui/react`.

## Distribution Status

- **Works today (Recommended):** Install copy-owned components directly via the `shadcn`-compatible Registry JSON:
  ```bash
  npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/folio-provider.json
  npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/stamp-button.json
  npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/blueprint-frame.json
  npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/template-print-studio.json
  ```
- **Scoped npm package (`@trungtien-org/folio-ui`):** Currently distributed via GitHub source or local tarball (`npm pack --workspace=packages/ui`) and **not yet published on `npmjs.org`**. Do not install the unscoped `folio-ui` name from npmjs.org.

## Usage (Workspace / Tarball)

```tsx
import {
  FolioProvider,
  StampButton,
  PerforatedTicket,
  BlueprintFrame,
  FieldNotebookEntry,
} from "@trungtien-org/folio-ui";
import "@trungtien-org/folio-ui/styles.css";

export function App() {
  return (
    <FolioProvider defaultTheme="risograph" defaultMode="light" defaultPaperGrain>
      <main className="folio-paper min-h-screen p-8 space-y-6">
        <StampButton stampText="APPROVED">Approve Proof</StampButton>
        <PerforatedTicket title="Risograph Press Night" />
        <BlueprintFrame title="Press Elevation" dimensions="312 × 165 MM" revision="REV 2.3">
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

## Exports

- `@trungtien-org/folio-ui` — `FolioProvider`, `useFolio`, `renderRisographHalftone` (`layerMode` + corner registration marks), 53 base primitives, 14 signature print blocks, 29 editorial/data/AI/SaaS blocks, 3 interactive print studios & 4 full-app templates (`TemplatePrintStudioPortfolio`, `TemplateDigitalMagazine`, `TemplateFieldNotebook`, `TemplateIndieBookstore`).
- `@trungtien-org/folio-ui/icons` — 52 custom 24×24 editorial ink SVG icons.
- `@trungtien-org/folio-ui/styles.css` — Compiled CSS tokens, 5 physical print materials × Light/Dark (WCAG AAA 10/10), GPU-safe 180×180 tiled SVG paper grain.

## Links

- Live Showcase & 118 Detail Docs: https://trungtien-org.github.io/folio-ui/
- Registry Index JSON: https://trungtien-org.github.io/folio-ui/r/registry.json
- Repository & Changelog: https://github.com/trungtien-org/folio-ui
- License: MIT (see `./LICENSE`)
