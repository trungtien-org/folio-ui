---
name: folio-editorial-typography
description: Compute classical editorial type scales tuned for English and Vietnamese stacked diacritics across Fraunces, Source Serif 4, Be Vietnam Pro, and IBM Plex Mono.
---

# Bilingual EN/VI Editorial Type Scale

- **Display:** `Fraunces` / `Newsreader` (variable `opsz`)
- **Long-form Body:** `Source Serif 4` (`16px–18px`, `line-height: 1.78–1.84` for stacked Vietnamese diacritics)
- **UI & Labels:** `Be Vietnam Pro`
- **Technical & Press Metadata:** `IBM Plex Mono`

```bash
node skills/folio-editorial-typography/scripts/type-scale.mjs --ratio 1.25
```
