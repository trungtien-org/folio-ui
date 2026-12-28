#!/usr/bin/env node
/**
 * Folio UI Registry & llms.txt Generator
 *
 * Scans packages/ui/src/components/*.tsx and packages/ui/src/blocks/*.tsx for @registry
 * JSDoc pragmas, combines them with core base items (folio-styles, folio-provider,
 * folio-icons), and emits shadcn-compatible JSON files plus llms.txt into apps/web/public/.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const UI_SRC = path.join(ROOT, "packages", "ui", "src");
const PUBLIC_DIR = path.join(ROOT, "apps", "web", "public");
const REGISTRY_DIR = path.join(PUBLIC_DIR, "r");

const ITEM_SCHEMA = "https://ui.shadcn.com/schema/registry-item.json";
const REGISTRY_SCHEMA = "https://ui.shadcn.com/schema/registry.json";

const DEFAULT_BASE_URL = (
  process.env.FOLIO_REGISTRY_BASE_URL ||
  "https://trungtien-org.github.io/folio-ui"
).replace(/\/+$/, "");

function parseRegistryPragma(source) {
  const blockMatch = source.match(/\/\*\*[\s\S]*?@registry([\s\S]*?)\*\//);
  if (!blockMatch) return null;

  const body = blockMatch[1];
  const attrs = {};
  const attrRegex = /(\w+)\s*=\s*"([^"]*)"/g;
  let match;
  while ((match = attrRegex.exec(body)) !== null) {
    attrs[match[1]] = match[2].trim();
  }

  if (!attrs.name) return null;
  return attrs;
}

function splitCsv(value) {
  if (!value) return [];
  return value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function toRegistryType(rawType) {
  switch (rawType) {
    case "block":
      return "registry:block";
    case "style":
      return "registry:style";
    case "lib":
      return "registry:lib";
    case "ui":
    default:
      return "registry:ui";
  }
}

function toFileType(relPath, fallback) {
  if (relPath.endsWith(".css")) return "registry:file";
  if (relPath.startsWith("lib/")) return "registry:lib";
  return fallback;
}

function readUiFile(relPath) {
  return fs.readFileSync(path.join(UI_SRC, relPath), "utf8");
}

function countFolioIcons() {
  const source = readUiFile("icons/FolioIcon.tsx");
  const mapMatch = source.match(
    /export const FOLIO_ICONS\s*=\s*\{([\s\S]*?)\}\s*as const;/,
  );
  if (!mapMatch) {
    throw new Error("Could not locate FOLIO_ICONS map in icons/FolioIcon.tsx");
  }
  const entries = mapMatch[1].match(/^\s*[A-Za-z0-9_]+Icon\s*(?::|,)/gm);
  return entries ? entries.length : 0;
}

const FOLIO_ICON_COUNT = countFolioIcons();

function collectBaseItems() {
  const themeNames = ["risograph", "broadsheet", "notebook", "blueprint", "zine"];
  const styleFiles = [
    "styles/tokens.css",
    ...themeNames.map((t) => `styles/themes/${t}.css`),
    "styles/index.css",
  ].map((relPath) => ({
    path: `folio-ui/${relPath}`,
    type: "registry:file",
    target: `src/${relPath}`,
    content: readUiFile(relPath),
  }));

  const providerFiles = [
    "lib/types.ts",
    "lib/cn.ts",
    "lib/sound.ts",
    "lib/halftone.ts",
    "provider/FolioProvider.tsx",
  ].map((relPath) => ({
    path: `folio-ui/${relPath}`,
    type: toFileType(relPath, "registry:ui"),
    content: readUiFile(relPath),
  }));

  const iconFiles = ["icons/FolioIcon.tsx", "icons/index.ts"].map((relPath) => ({
    path: `folio-ui/${relPath}`,
    type: "registry:ui",
    content: readUiFile(relPath),
  }));

  return [
    {
      $schema: ITEM_SCHEMA,
      name: "folio-styles",
      type: "registry:style",
      title: "Folio Styles & 5 Print Materials",
      description:
        "Core --folio-* CSS tokens, GPU-safe tiled SVG feTurbulence paper grain, print primitives (.folio-paper, .folio-sheet, .folio-overprint, .folio-drop-cap, .folio-highlight), and 5 materials (risograph, broadsheet, notebook, blueprint, zine) in Light & Dark modes.",
      dependencies: [],
      registryDependencies: [],
      files: styleFiles,
    },
    {
      $schema: ITEM_SCHEMA,
      name: "folio-provider",
      type: "registry:ui",
      title: "FolioProvider, Paper Audio & Halftone Engine",
      description:
        "Context provider for switching 5 print materials, light/dark modes, paper grain, ink bleed, reduced motion, SSR-safe tactile paper/stamp Web Audio synth, and deterministic Risograph halftone canvas engine.",
      dependencies: ["clsx", "tailwind-merge"],
      registryDependencies: ["folio-styles"],
      files: providerFiles,
    },
    {
      $schema: ITEM_SCHEMA,
      name: "folio-icons",
      type: "registry:ui",
      title: `Folio Editorial Ink Icons (${FOLIO_ICON_COUNT} × 24×24)`,
      description: `${FOLIO_ICON_COUNT} custom hand-crafted 24x24 editorial, printmaking, stationery & drafting SVG icons with FOLIO_ICONS map and category metadata.`,
      dependencies: [],
      registryDependencies: [],
      files: iconFiles,
    },
  ];
}

function inferRegistryDeps(content, declared) {
  const deps = new Set(declared);
  const importRe = /(?:from|import)\s+["'](\.[^"']+)["']/g;
  let match;
  while ((match = importRe.exec(content)) !== null) {
    const spec = match[1];
    if (spec.startsWith("../lib/") || spec.startsWith("../provider/")) {
      deps.add("folio-provider");
    } else if (spec.startsWith("../icons")) {
      deps.add("folio-icons");
    } else if (spec.startsWith("../components/")) {
      const target = spec.slice("../components/".length).split("/")[0];
      if (target && target !== "index") {
        deps.add(target.replace(/\.(ts|tsx)$/, ""));
      }
    } else if (spec.startsWith("./")) {
      const target = spec.slice(2).split("/")[0];
      if (target && target !== "index") {
        deps.add(target.replace(/\.(ts|tsx)$/, ""));
      }
    }
  }
  return Array.from(deps);
}

function scanDirectoryItems(subdir, defaultType) {
  const dir = path.join(UI_SRC, subdir);
  if (!fs.existsSync(dir)) return [];

  const entries = fs
    .readdirSync(dir)
    .filter(
      (file) =>
        file.endsWith(".tsx") &&
        !file.endsWith(".test.tsx") &&
        !file.endsWith(".spec.tsx") &&
        file !== "index.tsx",
    )
    .sort();

  const items = [];
  for (const file of entries) {
    const fullPath = path.join(dir, file);
    const content = fs.readFileSync(fullPath, "utf8");
    const pragma = parseRegistryPragma(content);
    if (!pragma) {
      console.warn(`[build-registry] Skipping ${subdir}/${file}: missing @registry pragma`);
      continue;
    }

    const type = toRegistryType(pragma.type || defaultType);
    const registryDependencies = inferRegistryDeps(
      content,
      splitCsv(pragma.registryDependencies),
    );
    items.push({
      $schema: ITEM_SCHEMA,
      name: pragma.name,
      type,
      title: pragma.title || pragma.name,
      description: pragma.description || "",
      dependencies: splitCsv(pragma.dependencies),
      registryDependencies,
      files: [
        {
          path: `folio-ui/${subdir}/${file}`,
          type,
          content,
        },
      ],
    });
  }

  return items;
}

function generateLlmsTxt(items) {
  const baseItems = items.filter((item) =>
    ["folio-styles", "folio-provider", "folio-icons"].includes(item.name),
  );
  const uiItems = items.filter(
    (item) =>
      item.type === "registry:ui" &&
      !["folio-provider", "folio-icons"].includes(item.name),
  );
  const blockItems = items.filter((item) => item.type === "registry:block");

  const formatList = (list) =>
    list
      .map(
        (item) =>
          `- **${item.title}** (\`${item.name}\`): ${item.description} — Registry: \`${DEFAULT_BASE_URL}/r/${item.name}.json\``,
      )
      .join("\n");

  return `# Folio UI

> Tactile print, paper craft & editorial publishing component library for React 19 & Tailwind CSS v4. One unified non-pixel API that transforms across 5 physical paper & ink materials (\`risograph\`, \`broadsheet\`, \`notebook\`, \`blueprint\`, \`zine\`) in both Light and Dark modes, with GPU-safe SVG paper grain, procedural paper/stamp Web Audio FX, Vietnamese-verified editorial typography, and ${FOLIO_ICON_COUNT} custom ink SVG icons.

## Installation

### Option 1: Standalone npm package
\`\`\`bash
npm install folio-ui
\`\`\`

\`\`\`tsx
import { FolioProvider, StampButton, EditorialMasthead } from "folio-ui";
import "folio-ui/styles.css";

export function App() {
  return (
    <FolioProvider defaultTheme="risograph" defaultMode="light">
      <EditorialMasthead publication="THE MERIDIAN PRESS" />
      <StampButton stampText="APPROVED">Approve Proof</StampButton>
    </FolioProvider>
  );
}
\`\`\`

### Option 2: Folio UI CLI & Built-in MCP Server
\`\`\`bash
npx @folio-ui/cli init
npx @folio-ui/cli add folio-provider stamp-button perforated-ticket margin-note
npx @folio-ui/cli skill list
npx @folio-ui/cli mcp
\`\`\`

### Option 3: shadcn-compatible Registry JSON
\`\`\`bash
npx shadcn@latest add ${DEFAULT_BASE_URL}/r/stamp-button.json
\`\`\`

## Materials & HTML Attributes
- \`data-folio-theme\`: \`"risograph"\` | \`"broadsheet"\` | \`"notebook"\` | \`"blueprint"\` | \`"zine"\`
- \`data-folio-mode\`: \`"light"\` | \`"dark"\`
- \`data-folio-grain\`: \`"true"\` | \`"false"\`
- \`data-folio-bleed\`: \`"true"\` | \`"false"\`
- \`data-folio-reduced-motion\`: \`"true"\` | \`"false"\`

## Bilingual Editorial Typography (EN / VI)
- Display Serif: \`Fraunces\`, \`Newsreader\`
- Body Serif: \`Source Serif 4\`
- UI Sans: \`Be Vietnam Pro\`
- Technical Mono: \`IBM Plex Mono\`

## Foundation Registry Items
${formatList(baseItems)}

## Base Components (${uiItems.length})
${formatList(uiItems)}

## Signature Tactile Print Blocks, Studios & Templates (${blockItems.length})
${formatList(blockItems)}

## Full Registry Index
- Registry JSON: \`${DEFAULT_BASE_URL}/r/registry.json\`
- LLMs guide: \`${DEFAULT_BASE_URL}/llms.txt\`
`;
}

function main() {
  const baseItems = collectBaseItems();
  const componentItems = scanDirectoryItems("components", "ui");
  const blockItems = scanDirectoryItems("blocks", "block");
  const allItems = [...baseItems, ...componentItems, ...blockItems];

  fs.rmSync(REGISTRY_DIR, { recursive: true, force: true });
  fs.mkdirSync(REGISTRY_DIR, { recursive: true });

  for (const item of allItems) {
    const outPath = path.join(REGISTRY_DIR, `${item.name}.json`);
    fs.writeFileSync(outPath, `${JSON.stringify(item, null, 2)}\n`, "utf8");
  }

  const registryIndex = {
    $schema: REGISTRY_SCHEMA,
    name: "folio-ui",
    homepage: DEFAULT_BASE_URL,
    items: allItems.map(({ $schema: _s, files, ...meta }) => ({
      ...meta,
      files: files.map(({ path: filePath, type, target }) => ({
        path: filePath,
        type,
        ...(target ? { target } : {}),
      })),
    })),
  };

  fs.writeFileSync(
    path.join(REGISTRY_DIR, "registry.json"),
    `${JSON.stringify(registryIndex, null, 2)}\n`,
    "utf8",
  );

  fs.writeFileSync(
    path.join(PUBLIC_DIR, "llms.txt"),
    generateLlmsTxt(allItems),
    "utf8",
  );

  console.log(
    `[build-registry] Generated ${allItems.length} registry items (${baseItems.length} base, ${componentItems.length} ui, ${blockItems.length} blocks), registry.json, and llms.txt`,
  );
}

main();
