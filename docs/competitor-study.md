# Competitor & Inspiration Field Study — Folio UI (v2.3.0)

> **Date:** 2026-12-29 · **Methodology:** Direct live inspection via headless Chromium Playwright captures (`/tmp/competitors-folio/`) and HTTP metadata inspection of all 4 public reference websites listed in `references.md`.  
> **IP & Originality Policy:** Every takeaway below captures **design principles, physical craft cues, and UX patterns only**. Zero code, zero SVG paths, zero assets, and zero copy were copied from any surveyed site.

---

## 1. Direct Survey Summary

| Reference | URL | Core Positioning | What Stands Out Visually (Observed Live) | Key Gap vs. Folio UI |
|---|---|---|---|---|
| **Looseleaf** (Kevin T. Ngo) | `https://kevintngo.github.io/looseleaf/` | Hand-drawn `shadcn/ui` on notebook paper (`123` Radix components, MIT) | Warm cream textured paper sheets resting on a contrasting desk mat; physical stationery hardware (**binder clip** on sidebar, **metallic paperclip** gripping cards, **translucent masking tape**, **protruding colored sticky index flag tab** on the right edge of ruled cards, numbered notebook footer `no. 0007 · p. 1`); warm hand-drawn underline & dotted blue-ink links. | Single aesthetic (light-only hand-drawn stationery); no multi-material print switching (`risograph`, `broadsheet`, `blueprint`, `zine`), no Dark mode, no real Canvas halftone engine, no bilingual Vietnamese serif typography. |
| **Fabricator UI — Blueprint** | `https://fabricator.sharphaw.com/docs/components/base/blueprint` | Blueprint **loading/sketching wrapper** inside a neutral SaaS component library (`145` pages) | Wraps any child layout and traces it like an architectural plan: rippling dot field, sweeping probe, **dotted outline & dimension guides**, and a **crosshair reticle** tracing elements before content fades in, with a clean `Preview / Code` + `Replay` demo. | Blueprint is strictly a monochrome loading/reveal wrapper, **not** a Prussian cyanotype / diazo architectural design system (`#0A3666` / `#E5F0FA`) with 2-tier coordinate grids, engineering title blocks, and 100% monospace drafting typography. |
| **Paper & Ink (`hammadrizvi.tech`)** | `https://hammadrizvi.tech/` | Editorial personal engineering portfolio on warm archival paper | Restrained warm cream paper with thin hairline borders; **italic terracotta serif accent word** inside a bold headline (*"Turning raw data into verified systems"*); crisp **dossier card** pairing horizontal hairline key-value metadata rows with 3 recessed metric tiles (`9 PUBLIC REPOS`, `116 CI SQL QUERIES`, `3 ACTIVE TRACKS`); calm whitespace and muted sage status pills. | Single bespoke portfolio site, not a reusable React component library or shadcn registry. |
| **Dotdrum — Print Studio Template** (Prajna Web Design) | `https://prajnawebdesign.gumroad.com/l/print-studio-website-template` | Paid Gumroad Risograph print studio website template | High-impact 2-ink Risograph hero (*"Two inks, ten thousand dots"* — **Medium Blue first, Fluorescent Pink second**); bold halftone dot-bands + overlapping overprint circles; crisp dotted nav underlines (`Inks · Process · Editions · Workshops`); direct **"Price a run"** CTA framing the press room around real two-drum production runs. | Commercial single-purpose marketing template; no interactive Canvas 2D ink separation engine, no drum pass inspector, no reusable accessible component library or CLI/MCP ecosystem. |

---

## 2. Strategic Positioning Takeaways

1. **Uncontested Category Leadership:** Across all surveyed sites, **no open-source React 19 + Tailwind CSS v4 library** unifies a full accessible component registry (`106` items, `@base-ui/react`, WCAG AAA `10/10`) with **5 genuinely distinct physical print & paper artifacts** (`Risograph`, `Broadsheet`, `Notebook`, `Blueprint`, `Zine`) × Light/Dark modes, a real HTML5 Canvas halftone engine, bilingual EN/VI editorial typography, and AI-native distribution (`shadcn` registry + standalone CLI + stdio MCP + 8 modular skills).
2. **Real Market Pull for Physical Craft:** Looseleaf's strong community traction and commercial Gumroad Risograph templates prove developers actively crave tactile paper, stationery, and printmaking interfaces — not just abstract glassmorphism.
3. **Where Direct Visual Inspection Revealed Craft Gaps to Close in v2.3.0:**
   - Our `Notebook` & `Zine` themes had solid base textures (dot-grid, red margin, washi tape, kraft fibers), yet could feel even more physically grounded with **stationery hardware cues** (edge index flag tabs, optional metallic paperclip pins, numbered notebook folio markers, and Zine photocopy corner tape).
   - Our `Blueprint` theme & `BlueprintFrame` had strong Prussian cyanotype color and L-shaped crop marks, yet could gain sharper architectural precision from **datum reticle crosshairs (`+`), coordinate axis ticks (`A · B · C · D`), inner dotted datum guides, and explicit dimension callouts**.
   - Our `RisographDuotoneCanvas` & `TemplatePrintStudioPortfolio` could celebrate the **two-drum physical press process** much more visibly by letting users **peel apart Pass 1 (Drum A), Pass 2 (Drum B), and Combined Multiply Overprint**, adjust halftone screen pitch (`Fine / Classic / Poster`), inspect the mixed overprint swatch, and view a Paper & Ink–style press dossier spec strip with transparent per-card pricing.

---

## 3. Concrete Upgrades Implemented in Folio UI v2.3.0

| # | Distilled From | Target in Folio UI | Specific Craft Upgrade (Original Implementation) |
|---|---|---|---|
| **1** | **Looseleaf** | `notebook.css`, `zine.css`, `FieldNotebookEntry`, `WashiNote` | Added flush **Hobonichi-style right-edge color index tabs** on Notebook catalog cards (zero horizontal overflow on 390px mobile), optional **`pageNo` folio numbering** (`no. 0029 · p. 1`) & original SVG **metallic paperclip** pin on `FieldNotebookEntry` and `WashiNote` (`pinStyle="washi" \| "paperclip"`), plus subtle **photocopy corner tape strips** on Zine catalog cards. |
| **2** | **Fabricator Blueprint** | `blueprint.css`, `BlueprintFrame` | Added **datum reticle crosshairs (`+`)** at inner frame corners, **coordinate axis witness ticks (`A · B · C · D`)**, optional **`dimensions`** callout & **`datumLabel`** readout in `BlueprintFrame`, and subtle dotted inner datum guides on Blueprint mastheads & crop frames. |
| **3** | **Dotdrum & Paper & Ink** | `halftone.ts`, `RisographDuotoneCanvas`, `TemplatePrintStudioPortfolio` | Added **`layerMode` (`"overprint" \| "drum-a" \| "drum-b"`)** and **corner registration crosshair targets (`⊕`)** to the Canvas 2D halftone engine; added live **Drum Pass Inspector** (`2-Drum Overprint` / `Pass 1` / `Pass 2`), **Halftone Screen Pitch selector** (`5px / 7px / 10px`), **Overprint Color-Mix Swatch**, **3-tile Press Dossier Spec Strip** (`RUN · SCREEN · UNIT`), and **3rd paper stock (`300gsm Kraft Card`)** in `TemplatePrintStudioPortfolio`. |
| **4** | **Open-Source Benchmarks** | `README.md`, `packages/ui/README.md`, `packages/cli/README.md` | Complete README overhaul featuring real v2.3.0 showcase screenshots, exact badges, 5-material reference matrix, verified `npx shadcn@latest add` Quick Start, full categorized index of all 106 items linked to `/docs/<slug>`, AI-Native CLI/MCP/Skills guide, WCAG AAA 10/10 benchmarks, and the 7-library `trungtien-org` Sister Libraries table. |

---

## 4. Guardrails Maintained Throughout v2.3.0

- **Zero pixel art** — 100% vector print, paper craft, and editorial publishing aesthetics.
- **WCAG AAA 10/10 palettes intact** — Verified automatically via `contrast-and-registry.test.ts` (`fg ≥ 9.7:1`, `muted ≥ 7.9:1`, `accentFg/accent ≥ 5.3:1`).
- **Knowns UI 5/5 checkers = 0 issues** — Zero regressions on `surface-theming`, `alignment`, `accessibility`, `data-presentation`, and `motion-choreography`.
- **Zero mobile horizontal overflow** — Every new ornament stays strictly within card/viewport bounds at `390×844`.
