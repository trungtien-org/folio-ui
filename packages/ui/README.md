# @trungtien-org/folio-ui

Tactile print, paper craft & editorial publishing component library for **React 19** and **Tailwind CSS v4** (`v2.2.0`).

One unified non-pixel component API switching seamlessly across 5 physical print materials (`risograph`, `broadsheet`, `notebook`, `blueprint`, `zine`) × Light/Dark modes (10 automated WCAG AAA palettes).

## Distribution Status

- **Works today (Recommended):** Install individual copy-owned components via the shadcn-compatible Registry JSON:
  ```bash
  npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/folio-provider.json
  npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/stamp-button.json
  ```
- **Scoped npm package (`@trungtien-org/folio-ui`):** Currently distributed via GitHub source or local tarball (`npm pack --workspace=packages/ui`) and not yet published on `npmjs.org`. Do not install the unscoped `folio-ui` name from npmjs.org.

## Usage (Workspace / Tarball)

```tsx
import { FolioProvider, StampButton, PerforatedTicket } from "@trungtien-org/folio-ui";
import "@trungtien-org/folio-ui/styles.css";

export function App() {
  return (
    <FolioProvider defaultTheme="risograph" defaultMode="light" defaultPaperGrain>
      <main className="folio-paper min-h-screen p-8 space-y-6">
        <StampButton stampText="APPROVED">Approve Proof</StampButton>
        <PerforatedTicket title="Risograph Night" />
      </main>
    </FolioProvider>
  );
}
```

## Exports

- `@trungtien-org/folio-ui` — `FolioProvider`, `useFolio`, 53 base primitives, 50 tactile print blocks, studios & 4 full-app templates (`TemplatePrintStudioPortfolio`, `TemplateDigitalMagazine`, `TemplateFieldNotebook`, `TemplateIndieBookstore`).
- `@trungtien-org/folio-ui/icons` — 52 custom 24×24 editorial ink SVG icons.
- `@trungtien-org/folio-ui/styles.css` — Compiled CSS tokens, 5 materials × Light/Dark, GPU-safe 180×180 tiled SVG paper grain.

## Docs & Showcase

- Live Showcase & Docs: https://trungtien-org.github.io/folio-ui/
- Registry Index: https://trungtien-org.github.io/folio-ui/r/registry.json
- License: MIT (see `./LICENSE`)
