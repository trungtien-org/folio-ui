---
name: folio-ui
description: Umbrella skill for building Tactile Print, Paper Craft & Editorial Publishing interfaces with Folio UI (React 19, Tailwind CSS v4, 5 materials × Light/Dark).
---

# Folio UI — Tactile Print, Paper & Editorial Skill (v2.2)

Use Folio UI to build editorial web applications, digital magazines, AI research notebooks, indie publishing storefronts, print studio portfolios, and drafting interfaces that feel physically printed on paper — **never pixel art**.

## Quick Start (Recommended — shadcn Registry)
```bash
npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/folio-provider.json
npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/stamp-button.json
```

```tsx
import { FolioProvider } from "@/components/ui/folio/folio-provider";
import { StampButton } from "@/components/ui/folio/stamp-button";
```

Or when consuming the scoped workspace/tarball package `@trungtien-org/folio-ui`:
```tsx
import { FolioProvider, EditorialMasthead, DropCapArticle, MarginNote } from "@trungtien-org/folio-ui";
import "@trungtien-org/folio-ui/styles.css";
```

## Five Physical Materials (`data-folio-theme`)
1. `risograph`: soy-ink overprint, halftone screens, uncoated cotton stock
2. `broadsheet`: hairline editorial grids, literary serif, vermilion accent
3. `notebook`: Midori MD cream paper, 24px dot-grid & ruled lines, red margin rule, washi tape & highlighter
4. `blueprint`: Prussian cyanotype drafting grid, 4 corner crop marks & 100% IBM Plex Mono typography
5. `zine`: recycled kraft paper, perforated stubs & tilted vermilion rubber stamps
