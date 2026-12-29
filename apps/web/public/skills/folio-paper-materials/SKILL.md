---
name: folio-paper-materials
description: Audit WCAG contrast across all 10 Folio UI material palettes (5 materials × Light/Dark) and configure GPU-safe paper grain tokens.
---

# 5-Material Paper Tokens & Contrast Audit

`folio-ui` ships 5 distinct physical print materials (`risograph`, `broadsheet`, `notebook`, `blueprint`, `zine`) in Light and Dark modes.

## Performance-Safe Grain Rule
Never apply CSS `filter: url(#noise)` to full-viewport containers. Always rely on `folio-ui`'s tiled `180×180` SVG `feTurbulence` Data URI (`numOctaves="2"`, `stitchTiles="stitch"`) toggled via `<FolioProvider defaultPaperGrain={true}>`.

## Executable Audit Script
```bash
node skills/folio-paper-materials/scripts/audit-contrast.mjs
```
