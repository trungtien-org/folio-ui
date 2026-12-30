#!/usr/bin/env node
/**
 * Folio UI Registry, llms.txt, llms-full.txt, skills mirror & sitemap.xml Generator (v2.3)
 *
 * Scans packages/ui/src/components/*.tsx and packages/ui/src/blocks/*.tsx for @registry
 * JSDoc pragmas, rewrites all relative imports to @/lib/folio/* and @/components/ui/folio/*,
 * emits full HTTPS URL registryDependencies, infers external npm dependencies, and writes
 * shadcn-compatible JSON files + llms.txt + llms-full.txt + skills mirror + sitemap.xml
 * into apps/web/public/.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const UI_SRC = path.join(ROOT, "packages", "ui", "src");
const SKILLS_SRC = path.join(ROOT, "skills");
const PUBLIC_DIR = path.join(ROOT, "apps", "web", "public");
const REGISTRY_DIR = path.join(PUBLIC_DIR, "r");
const PUBLIC_SKILLS_DIR = path.join(PUBLIC_DIR, "skills");
const GENERATED_WEB_META = path.join(ROOT, "apps", "web", "src", "generated", "registry-meta.json");

const ROOT_PKG = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
const VERSION = ROOT_PKG.version || "2.4.0";

const ITEM_SCHEMA = "https://ui.shadcn.com/schema/registry-item.json";
const REGISTRY_SCHEMA = "https://ui.shadcn.com/schema/registry.json";

const DEFAULT_BASE_URL = (
  process.env.FOLIO_REGISTRY_BASE_URL ||
  "https://trungtien-org.github.io/folio-ui"
).replace(/\/+$/, "");

function toRegistryUrl(dep) {
  if (dep.startsWith("http://") || dep.startsWith("https://")) return dep;
  const clean = dep.replace(/\.json$/, "");
  return `${DEFAULT_BASE_URL}/r/${clean}.json`;
}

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

/**
 * Rewrite relative TS/TSX imports to clean @/ aliases so installed files
 * work out-of-the-box in any shadcn + Vite + React 19 + Tailwind CSS v4 project
 * with zero "../" relative imports.
 */
function rewriteTsImports(content, relPath) {
  const isLib = relPath.startsWith("lib/");
  return content.replace(
    /(\b(?:from|import)\s+)(["'])(\.\.?\/[^"']+)\2/g,
    (full, prefix, quote, spec) => {
      const stripped = spec.replace(/\.(ts|tsx)$/, "");
      if (stripped.startsWith("../lib/")) {
        const name = stripped.slice("../lib/".length);
        return `${prefix}${quote}@/lib/folio/${name}${quote}`;
      }
      if (isLib && stripped.startsWith("./")) {
        const name = stripped.slice(2);
        return `${prefix}${quote}@/lib/folio/${name}${quote}`;
      }
      if (stripped.startsWith("../provider/")) {
        return `${prefix}${quote}@/components/ui/folio/folio-provider${quote}`;
      }
      if (stripped === "../icons" || stripped.startsWith("../icons/") || stripped === "./FolioIcon") {
        return `${prefix}${quote}@/components/ui/folio/folio-icons${quote}`;
      }
      if (stripped.startsWith("../components/")) {
        const name = stripped.slice("../components/".length);
        return `${prefix}${quote}@/components/ui/folio/${name}${quote}`;
      }
      if (stripped.startsWith("../blocks/")) {
        const name = stripped.slice("../blocks/".length);
        return `${prefix}${quote}@/components/ui/folio/${name}${quote}`;
      }
      if (stripped.startsWith("./")) {
        const name = stripped.slice(2);
        return `${prefix}${quote}@/components/ui/folio/${name}${quote}`;
      }
      return full;
    },
  );
}

/**
 * Infer external npm package dependencies from all TS/TSX files in an item.
 */
function inferNpmDeps(contents, declared = []) {
  const deps = new Set(declared.filter(Boolean));
  const importRe = /\b(?:from|import)\s+["']([^"']+)["']/g;
  for (const content of contents) {
    let match;
    while ((match = importRe.exec(content)) !== null) {
      const spec = match[1];
      if (
        spec.startsWith(".") ||
        spec.startsWith("@/") ||
        spec.startsWith("node:") ||
        spec === "react" ||
        spec === "react-dom" ||
        spec.startsWith("react/") ||
        spec.startsWith("react-dom/")
      ) {
        continue;
      }
      if (spec.startsWith("@")) {
        const parts = spec.split("/");
        if (parts.length >= 2) deps.add(`${parts[0]}/${parts[1]}`);
      } else {
        deps.add(spec.split("/")[0]);
      }
    }
  }
  return Array.from(deps).sort();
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
    } else if (spec.startsWith("../blocks/")) {
      const target = spec.slice("../blocks/".length).split("/")[0];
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
  return Array.from(deps)
    .map(toRegistryUrl)
    .sort();
}

function collectBaseItems() {
  const themeNames = ["risograph", "broadsheet", "notebook", "blueprint", "zine"];
  const styleFiles = [
    "styles/tokens.css",
    ...themeNames.map((t) => `styles/themes/${t}.css`),
    "styles/index.css",
  ].map((relPath) => {
    const sub = relPath.slice("styles/".length);
    return {
      path: `styles/folio/${sub}`,
      type: "registry:file",
      target: `src/styles/folio/${sub}`,
      content: readUiFile(relPath),
    };
  });

  const providerRelPaths = [
    "lib/types.ts",
    "lib/cn.ts",
    "lib/sound.ts",
    "lib/halftone.ts",
    "provider/FolioProvider.tsx",
  ];
  const providerFiles = providerRelPaths.map((relPath) => {
    const raw = readUiFile(relPath);
    const rewritten = rewriteTsImports(raw, relPath);
    if (relPath.startsWith("lib/")) {
      const sub = relPath.slice("lib/".length);
      return {
        path: `lib/folio/${sub}`,
        type: "registry:lib",
        target: `src/lib/folio/${sub}`,
        content: rewritten,
      };
    }
    return {
      path: "components/ui/folio/folio-provider.tsx",
      type: "registry:ui",
      target: "src/components/ui/folio/folio-provider.tsx",
      content: rewritten,
    };
  });

  const iconRaw = readUiFile("icons/FolioIcon.tsx");
  const iconFiles = [
    {
      path: "components/ui/folio/folio-icons.tsx",
      type: "registry:ui",
      target: "src/components/ui/folio/folio-icons.tsx",
      content: rewriteTsImports(iconRaw, "icons/FolioIcon.tsx"),
    },
  ];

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
        "Context provider for switching 5 print materials, light/dark modes, paper grain, ink bleed, prefers-reduced-motion & prefers-color-scheme, SSR-safe tactile paper/stamp Web Audio synth, and deterministic Risograph halftone canvas engine.",
      dependencies: inferNpmDeps(
        providerFiles.map((f) => f.content),
        ["clsx", "tailwind-merge"],
      ),
      registryDependencies: [toRegistryUrl("folio-styles")],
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
    const rawContent = fs.readFileSync(fullPath, "utf8");
    const pragma = parseRegistryPragma(rawContent);
    if (!pragma) {
      console.warn(`[build-registry] Skipping ${subdir}/${file}: missing @registry pragma`);
      continue;
    }

    const type = toRegistryType(pragma.type || defaultType);
    const relPath = `${subdir}/${file}`;
    const rewrittenContent = rewriteTsImports(rawContent, relPath);
    const registryDependencies = inferRegistryDeps(
      rawContent,
      splitCsv(pragma.registryDependencies),
    );
    const dependencies = inferNpmDeps(
      [rewrittenContent],
      splitCsv(pragma.dependencies),
    );

    items.push({
      $schema: ITEM_SCHEMA,
      name: pragma.name,
      type,
      title: pragma.title || pragma.name,
      description: pragma.description || "",
      dependencies,
      registryDependencies,
      files: [
        {
          path: `components/ui/folio/${file}`,
          type: "registry:ui",
          target: `src/components/ui/folio/${file}`,
          content: rewrittenContent,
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
          `- **${item.title}** (\`${item.name}\`): ${item.description} — Docs: \`${DEFAULT_BASE_URL}/docs/${item.name}\` · Registry: \`${DEFAULT_BASE_URL}/r/${item.name}.json\``,
      )
      .join("\n");

  return `# Folio UI v${VERSION}

> Tactile print, paper craft & editorial publishing component library for React 19 & Tailwind CSS v4. One unified non-pixel API that transforms across 5 physical paper & ink materials (\`risograph\`, \`broadsheet\`, \`notebook\`, \`blueprint\`, \`zine\`) in both Light and Dark modes, with GPU-safe SVG paper grain, procedural paper/stamp Web Audio FX, Vietnamese-verified editorial typography, and ${FOLIO_ICON_COUNT} custom ink SVG icons.

## Installation (Recommended — Works Today)

### Option 1: shadcn-compatible Registry JSON (Primary)
Install any component directly into a React 19 + Tailwind CSS v4 project (with \`@/*\` alias to \`./src/*\`):
\`\`\`bash
npx shadcn@latest add ${DEFAULT_BASE_URL}/r/folio-provider.json
npx shadcn@latest add ${DEFAULT_BASE_URL}/r/stamp-button.json
npx shadcn@latest add ${DEFAULT_BASE_URL}/r/perforated-ticket.json
\`\`\`

Import the installed stylesheet once in your global CSS (e.g. \`src/index.css\`):
\`\`\`css
@import "tailwindcss";
@import "./styles/folio/index.css";
\`\`\`

\`\`\`tsx
import { FolioProvider } from "@/components/ui/folio/folio-provider";
import { StampButton } from "@/components/ui/folio/stamp-button";

export function App() {
  return (
    <FolioProvider defaultTheme="risograph" defaultMode="light">
      <StampButton stampText="APPROVED">Approve Proof</StampButton>
    </FolioProvider>
  );
}
\`\`\`

### Option 2: Scoped Package & CLI (GitHub / Local Tarball — Not Yet Published on npmjs.org)
> Note: \`@trungtien-org/folio-ui\` and \`@trungtien-org/folio-ui-cli\` are currently distributed via GitHub source / local tarball (\`npm pack\`) and are not yet published on \`npmjs.org\`. Do NOT install the unscoped \`folio-ui\` name from npmjs.org (that unscoped package belongs to an unrelated project).

\`\`\`bash
# Build & run CLI / MCP server locally from GitHub clone or tarball:
node packages/cli/dist/index.js list
node packages/cli/dist/index.js add folio-provider stamp-button
node packages/cli/dist/index.js skill list
node packages/cli/dist/index.js mcp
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
- Technical Mono: \`IBM Plex Mono\` (100% monospace in Blueprint theme)

## Foundation Registry Items (${baseItems.length})
${formatList(baseItems)}

## Base Components (${uiItems.length})
${formatList(uiItems)}

## Signature Tactile Print Blocks, Studios & Templates (${blockItems.length})
${formatList(blockItems)}

## Full Registry & Machine-Readable Endpoints
- Registry Index: \`${DEFAULT_BASE_URL}/r/registry.json\`
- Skills Catalog: \`${DEFAULT_BASE_URL}/skills/catalog.json\`
- LLMs Summary: \`${DEFAULT_BASE_URL}/llms.txt\`
- LLMs Full Guide: \`${DEFAULT_BASE_URL}/llms-full.txt\`
- Releases & Changelog: \`${DEFAULT_BASE_URL}/releases\`
`;
}

function generateLlmsFullTxt(items) {
  const base = generateLlmsTxt(items);
  const details = items
    .map((item) => {
      const deps = item.dependencies.length ? item.dependencies.join(", ") : "none";
      const regDeps = item.registryDependencies.length
        ? item.registryDependencies.join(", ")
        : "none";
      const files = item.files.map((f) => f.target || f.path).join(", ");
      return [
        `### ${item.title} (\`${item.name}\`)`,
        `- Type: \`${item.type}\``,
        `- Description: ${item.description}`,
        `- Install: \`npx shadcn@latest add ${DEFAULT_BASE_URL}/r/${item.name}.json\``,
        `- Docs: \`${DEFAULT_BASE_URL}/docs/${item.name}\``,
        `- npm dependencies: ${deps}`,
        `- Registry dependencies: ${regDeps}`,
        `- Target files: ${files}`,
      ].join("\n");
    })
    .join("\n\n");

  return `${base}\n\n---\n\n## Detailed Item Reference (${items.length} items)\n\n${details}\n`;
}

function generateSitemapXml(items) {
  const today = new Date().toISOString().slice(0, 10);
  const staticRoutes = [
    "",
    "/components",
    "/blocks",
    "/studios",
    "/templates",
    "/icons",
    "/skills",
    "/docs",
    "/releases",
  ];
  const urls = [
    ...staticRoutes.map((route) => ({
      loc: `${DEFAULT_BASE_URL}${route || "/"}`,
      priority: route === "" ? "1.0" : "0.8",
    })),
    ...items.map((item) => ({
      loc: `${DEFAULT_BASE_URL}/docs/${item.name}`,
      priority: "0.7",
    })),
  ];

  const entries = urls
    .map(
      (u) =>
        `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

function extractTsProps(source) {
  const props = [];
  const ifaceRe = /export\s+interface\s+([A-Za-z0-9_]*Props)\b[^{]*\{([\s\S]*?)\n\}/g;
  let match;
  while ((match = ifaceRe.exec(source)) !== null) {
    const interfaceName = match[1];
    const body = match[2];
    const lines = body.split("\n");
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.startsWith("//") || line.startsWith("/*") || line.startsWith("*")) {
        continue;
      }
      const propMatch = line.match(/^([A-Za-z0-9_]+)(\??)\s*:\s*([^;]+);?$/);
      if (propMatch) {
        props.push({
          interfaceName,
          name: propMatch[1],
          required: propMatch[2] !== "?",
          type: propMatch[3].trim(),
        });
      }
    }
  }
  return props.slice(0, 24);
}

function mirrorSkillsToPublic() {
  if (!fs.existsSync(SKILLS_SRC)) return;
  fs.rmSync(PUBLIC_SKILLS_DIR, { recursive: true, force: true });
  fs.cpSync(SKILLS_SRC, PUBLIC_SKILLS_DIR, { recursive: true });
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
    name: "@trungtien-org/folio-ui",
    version: VERSION,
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

  fs.writeFileSync(
    path.join(PUBLIC_DIR, "llms-full.txt"),
    generateLlmsFullTxt(allItems),
    "utf8",
  );

  fs.writeFileSync(
    path.join(PUBLIC_DIR, "sitemap.xml"),
    generateSitemapXml(allItems),
    "utf8",
  );

  mirrorSkillsToPublic();

  // Emit web documentation metadata (real TS props + dependencies) for /docs/:slug pages
  const webMeta = {};
  for (const item of allItems) {
    const combinedTs = item.files
      .filter((f) => f.path.endsWith(".tsx") || f.path.endsWith(".ts"))
      .map((f) => f.content)
      .join("\n");
    webMeta[item.name] = {
      name: item.name,
      type: item.type,
      title: item.title,
      description: item.description,
      dependencies: item.dependencies,
      registryDependencies: item.registryDependencies,
      targets: item.files.map((f) => f.target || f.path),
      props: extractTsProps(combinedTs),
    };
  }
  fs.mkdirSync(path.dirname(GENERATED_WEB_META), { recursive: true });
  fs.writeFileSync(GENERATED_WEB_META, `${JSON.stringify(webMeta, null, 2)}\n`, "utf8");

  console.log(
    `[build-registry] Generated v${VERSION}: ${allItems.length} registry items (${baseItems.length} base, ${componentItems.length} ui, ${blockItems.length} blocks), registry.json, llms.txt, llms-full.txt, sitemap.xml, and public/skills/`,
  );
}

main();
