---
name: folio-risograph-halftone
description: Generate authentic 2-to-3 drum Risograph soy ink separation specifications, screen angles, and ready-to-paste <RisographDuotoneCanvas /> JSX.
---

# Risograph Soy Ink & Halftone Separation

Use this skill when composing Risograph print artworks, cover plates, or duotone editorial cards with `folio-ui`.

## Official Soy Ink Palette
- Fluorescent Pink `#FF48B0` (Pantone 806 U)
- Medium Blue `#3255A4` (Pantone 286 U)
- Sunflower `#FFB511` (Pantone 116 U)
- Hunter Green `#407060` (Pantone 342 U)
- Bright Red `#F15060` (Pantone 185 U)
- Teal `#00838A` (Pantone 321 U)
- Warm Black `#1D1B18`

## Rules
1. Always separate screen angles by at least `45°–60°` (e.g. `15°` and `75°`) to avoid moiré artifacts.
2. Keep registration offset subtle (`2px–5px`) so prints feel tactile without hurting readability.
3. Use `mix-blend-mode: multiply` on light uncoated stocks (`#FAF5EA`, `#F2ECE0`) and `screen` on dark surfaces.

## Executable Script
```bash
node skills/folio-risograph-halftone/scripts/generate-riso-spec.mjs --preset botanical-duotone
```
