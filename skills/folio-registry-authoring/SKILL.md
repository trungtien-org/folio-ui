---
name: folio-registry-authoring
description: Author new accessible Base UI components with @registry pragmas and build shadcn-compatible Registry JSON and llms.txt.
---

# Authoring Folio UI Registry Components

1. Add a top-of-file JSDoc pragma:
```ts
/**
 * @registry
 * name="my-component"
 * type="ui"
 * title="My Component"
 * description="One-line description."
 * dependencies="@base-ui/react"
 */
```
2. Export from `packages/ui/src/components/index.ts` or `blocks/index.ts`.
3. Run `npm run build:registry` to emit `apps/web/public/r/*.json` and update `llms.txt`.
