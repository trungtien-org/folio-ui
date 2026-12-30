import fs from "node:fs";
import path from "node:path";
import {
  DEFAULT_REGISTRY_URL,
  findLocalRegistryDir,
  runSkillCommand,
} from "./commands/skill";
import { runMcpServer } from "./commands/mcp";

const VERSION = "2.4.0";

interface RegistryItem {
  name: string;
  type: string;
  title: string;
  description: string;
  dependencies?: string[];
  registryDependencies?: string[];
  files: { path: string; type: string; target?: string; content: string }[];
}

interface RegistryIndex {
  name: string;
  homepage: string;
  items: { name: string; type: string; title: string; description: string }[];
}

function normalizeSlug(raw: string): string {
  const trimmed = raw.trim();
  const match = trimmed.match(/\/r\/([^/]+?)(?:\.json)?$/);
  if (match) return match[1];
  return trimmed.replace(/\.json$/, "");
}

function printHelp() {
  console.log(`@trungtien-org/folio-ui-cli v${VERSION} — Tactile Print, Paper Craft & Editorial UI CLI

Usage:
  folio-ui init [--dir src/components]       Initialize folio.config.json in your project
  folio-ui list                              List all available registry components & blocks
  folio-ui add <name...> [--dir src]         Install components & dependencies from registry
  folio-ui diff <name> [--dir src]           Compare local installed file against registry
  folio-ui skill <list|info|add> [slug|all]  Manage modular Folio UI AI skills
  folio-ui mcp                               Start built-in stdio JSON-RPC 2.0 MCP server
  folio-ui --version | --help                Show version or help

Recommended shadcn install (works without cloning):
  npx shadcn@latest add ${DEFAULT_REGISTRY_URL}/stamp-button.json
`);
}

async function fetchJson<T>(fileName: string): Promise<T> {
  const localDir = findLocalRegistryDir();
  if (localDir) {
    const localPath = path.join(localDir, fileName);
    if (fs.existsSync(localPath)) {
      return JSON.parse(fs.readFileSync(localPath, "utf8")) as T;
    }
  }
  const res = await fetch(`${DEFAULT_REGISTRY_URL}/${fileName}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${fileName} from ${DEFAULT_REGISTRY_URL} (${res.status})`);
  }
  return (await res.json()) as T;
}

async function resolveWithDeps(names: string[]): Promise<RegistryItem[]> {
  const visited = new Set<string>();
  const resolved: RegistryItem[] = [];

  async function visit(rawName: string) {
    const slug = normalizeSlug(rawName);
    if (visited.has(slug)) return;
    visited.add(slug);
    const item = await fetchJson<RegistryItem>(`${slug}.json`);
    for (const dep of item.registryDependencies ?? []) {
      await visit(dep);
    }
    resolved.push(item);
  }

  for (const name of names) {
    await visit(name);
  }
  return resolved;
}

function getFlagValue(args: string[], flag: string, fallback: string): string {
  const idx = args.indexOf(flag);
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
}

async function main() {
  const args = process.argv.slice(2);
  const cmd = args[0];

  if (!cmd || cmd === "--help" || cmd === "-h") {
    printHelp();
    return;
  }

  if (cmd === "--version" || cmd === "-v") {
    console.log(VERSION);
    return;
  }

  if (cmd === "mcp") {
    runMcpServer();
    return;
  }

  if (cmd === "skill") {
    await runSkillCommand(args.slice(1));
    return;
  }

  if (cmd === "init") {
    const outDir = getFlagValue(args, "--dir", "src/components/ui/folio");
    const configPath = path.resolve(process.cwd(), "folio.config.json");
    const cfg = {
      $schema: `${DEFAULT_REGISTRY_URL}/registry.json`,
      defaultTheme: "risograph",
      defaultMode: "light",
      componentsDir: outDir,
      registryUrl: DEFAULT_REGISTRY_URL,
    };
    fs.writeFileSync(configPath, `${JSON.stringify(cfg, null, 2)}\n`, "utf8");
    console.log(`✓ Created folio.config.json (componentsDir: ${outDir})`);
    console.log(`Next: npx shadcn@latest add ${DEFAULT_REGISTRY_URL}/stamp-button.json`);
    return;
  }

  if (cmd === "list") {
    const index = await fetchJson<RegistryIndex>("registry.json");
    console.log(`Folio UI Registry v${VERSION} (${index.items.length} items)\n`);
    for (const item of index.items) {
      const kind = item.type.replace("registry:", "").padEnd(6);
      console.log(`  [${kind}] ${item.name.padEnd(28)} ${item.title}`);
    }
    return;
  }

  if (cmd === "add") {
    const dir = getFlagValue(args, "--dir", ".");
    const targets = args.slice(1).filter((a, i, arr) => a !== "--dir" && arr[i - 1] !== "--dir");
    if (targets.length === 0) {
      console.error("Usage: folio-ui add <component-name...> [--dir .]");
      process.exit(1);
    }

    const items = await resolveWithDeps(targets);
    const npmDeps = new Set<string>();
    for (const item of items) {
      for (const dep of item.dependencies ?? []) npmDeps.add(dep);
      for (const file of item.files) {
        const relTarget = file.target || path.join("src", file.path);
        const dest = path.resolve(process.cwd(), dir, relTarget);
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.writeFileSync(dest, file.content, "utf8");
        console.log(`✓ Wrote ${path.relative(process.cwd(), dest)}`);
      }
    }

    if (npmDeps.size > 0) {
      console.log(
        `\nInstall runtime dependencies:\n  npm install ${Array.from(npmDeps).join(" ")}`,
      );
    }
    return;
  }

  if (cmd === "diff") {
    const target = args[1];
    if (!target) {
      console.error("Usage: folio-ui diff <component-name> [--dir .]");
      process.exit(1);
    }
    const dir = getFlagValue(args, "--dir", ".");
    const item = await fetchJson<RegistryItem>(`${normalizeSlug(target)}.json`);
    for (const file of item.files) {
      const relTarget = file.target || path.join("src", file.path);
      const localPath = path.resolve(process.cwd(), dir, relTarget);
      if (!fs.existsSync(localPath)) {
        console.log(`[missing] ${relTarget}`);
        continue;
      }
      const localContent = fs.readFileSync(localPath, "utf8");
      if (localContent === file.content) {
        console.log(`[up-to-date] ${relTarget}`);
      } else {
        console.log(`[modified] ${relTarget} (local differs from registry)`);
      }
    }
    return;
  }

  console.error(`Unknown command "${cmd}". Run 'folio-ui --help'.`);
  process.exit(1);
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
