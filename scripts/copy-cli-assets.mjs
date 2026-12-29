#!/usr/bin/env node
/**
 * Copies built registry JSON (apps/web/public/r), llms.txt, and skills/ into
 * packages/cli/dist/assets/ so @trungtien-org/folio-ui-cli & its built-in MCP server
 * run 100% standalone outside the monorepo (e.g. from /tmp or an npm tarball).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PUBLIC_R = path.join(ROOT, "apps", "web", "public", "r");
const PUBLIC_LLMS = path.join(ROOT, "apps", "web", "public", "llms.txt");
const SKILLS_SRC = path.join(ROOT, "skills");
const CLI_ASSETS = path.join(ROOT, "packages", "cli", "dist", "assets");

function main() {
  if (!fs.existsSync(path.join(PUBLIC_R, "registry.json"))) {
    throw new Error(
      `[copy-cli-assets] Missing ${PUBLIC_R}/registry.json. Run 'npm run build:registry' first.`,
    );
  }
  if (!fs.existsSync(path.join(SKILLS_SRC, "catalog.json"))) {
    throw new Error(`[copy-cli-assets] Missing ${SKILLS_SRC}/catalog.json.`);
  }

  fs.rmSync(CLI_ASSETS, { recursive: true, force: true });
  fs.mkdirSync(CLI_ASSETS, { recursive: true });
  fs.cpSync(PUBLIC_R, path.join(CLI_ASSETS, "r"), { recursive: true });
  fs.cpSync(SKILLS_SRC, path.join(CLI_ASSETS, "skills"), { recursive: true });
  if (fs.existsSync(PUBLIC_LLMS)) {
    fs.copyFileSync(PUBLIC_LLMS, path.join(CLI_ASSETS, "llms.txt"));
  }

  const index = JSON.parse(
    fs.readFileSync(path.join(CLI_ASSETS, "r", "registry.json"), "utf8"),
  );
  const skills = JSON.parse(
    fs.readFileSync(path.join(CLI_ASSETS, "skills", "catalog.json"), "utf8"),
  );

  console.log(
    `[copy-cli-assets] Bundled ${index.items?.length ?? 0} registry items + ${skills.total ?? 0} skills into packages/cli/dist/assets/`,
  );
}

main();
