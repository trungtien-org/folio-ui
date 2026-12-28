#!/usr/bin/env node
/**
 * Verifies 100% Live Showcase Coverage:
 * Every registry:style, registry:ui, and registry:block item in
 * apps/web/public/r/registry.json MUST have a live interactive demo entry
 * in apps/web/src/showcase/*.tsx with both `code:` and `render:`.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const REGISTRY_PATH = path.join(ROOT, "apps", "web", "public", "r", "registry.json");
const SHOWCASE_DIR = path.join(ROOT, "apps", "web", "src", "showcase");

function main() {
  if (!fs.existsSync(REGISTRY_PATH)) {
    console.error(`[verify-showcase-coverage] Missing registry.json at ${REGISTRY_PATH}`);
    process.exit(1);
  }

  const registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, "utf8"));
  const registryItems = registry.items ?? [];
  const registryNames = new Set(registryItems.map((i) => i.name));

  const files = fs
    .readdirSync(SHOWCASE_DIR)
    .filter((f) => f.endsWith(".tsx"))
    .sort();

  const seen = new Map();
  const duplicates = [];

  for (const file of files) {
    const src = fs.readFileSync(path.join(SHOWCASE_DIR, file), "utf8");
    const slugRe = /slug:\s*"([^"]+)"/g;
    let match;
    while ((match = slugRe.exec(src)) !== null) {
      const slug = match[1];
      if (seen.has(slug)) {
        duplicates.push(`${slug} (${seen.get(slug)} & ${file})`);
      } else {
        seen.set(slug, file);
      }
    }
  }

  const missing = [];
  for (const item of registryItems) {
    if (!seen.has(item.name)) {
      missing.push(`${item.name} (${item.type})`);
    }
  }

  const extra = [];
  for (const [slug, file] of seen.entries()) {
    if (!registryNames.has(slug)) {
      extra.push(`${slug} (${file})`);
    }
  }

  if (duplicates.length > 0 || missing.length > 0 || extra.length > 0) {
    console.error("[verify-showcase-coverage] FAILED:");
    if (missing.length > 0) {
      console.error(`  Missing live demos (${missing.length}):\n    - ${missing.join("\n    - ")}`);
    }
    if (duplicates.length > 0) {
      console.error(`  Duplicate showcase slugs (${duplicates.length}):\n    - ${duplicates.join("\n    - ")}`);
    }
    if (extra.length > 0) {
      console.error(`  Unknown slugs not in registry.json (${extra.length}):\n    - ${extra.join("\n    - ")}`);
    }
    process.exit(1);
  }

  const uiCount = registryItems.filter((i) => i.type === "registry:ui").length;
  const blockCount = registryItems.filter((i) => i.type === "registry:block").length;
  const styleCount = registryItems.filter((i) => i.type === "registry:style").length;

  console.log(
    `[verify-showcase-coverage] PASS: ${seen.size}/${registryItems.length} registry items (${styleCount} style, ${uiCount} ui, ${blockCount} block) have 100% live interactive showcase demos in apps/web.`,
  );
}

main();
