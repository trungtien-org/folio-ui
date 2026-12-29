---
name: folio-tufte-layout
description: Compose multi-column broadsheet spreads and Edward Tufte sidenote essays using EditorialGrid, DropCapArticle, and MarginNote.
---

# Tufte Margin Notes & Broadsheet Grids

1. Wrap long-form essays in `<MarginNoteContainer>` so desktop screens (`xl+`) reserve `17rem` right margin space while mobile screens automatically fold sidenotes behind clickable `[1]` / `⊕` toggles.
2. Keep reading measure between `60ch` and `70ch`.
3. Use `<EditorialMasthead>` + `<EditorialGrid columns={3} divided>` for newspaper/magazine fronts.
