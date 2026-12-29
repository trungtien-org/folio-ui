import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export interface SkillEntry {
  name: string;
  slug: string;
  title: string;
  titleVi: string;
  summary: string;
  summaryVi: string;
  category: string;
  kind: "executable" | "playbook";
  featured: boolean;
  updated: string;
  path: string;
  script: string | null;
  scriptCommand: string | null;
  installCommand: string;
  tags: string[];
}

export interface SkillCatalog {
  version: string;
  updated: string;
  repo: string;
  total: number;
  counts: { executable: number; playbook: number };
  categories: { id: string; label: string; labelVi: string }[];
  skills: SkillEntry[];
}

export const DEFAULT_BASE_URL = (
  process.env.FOLIO_BASE_URL ||
  "https://trungtien-org.github.io/folio-ui"
).replace(/\/+$/, "");

export const DEFAULT_REGISTRY_URL = (
  process.env.FOLIO_REGISTRY_URL ||
  `${DEFAULT_BASE_URL}/r`
).replace(/\/+$/, "");

export const DEFAULT_SKILLS_URL = (
  process.env.FOLIO_SKILLS_URL ||
  `${DEFAULT_BASE_URL}/skills`
).replace(/\/+$/, "");

function getModuleDir(): string {
  try {
    return path.dirname(fileURLToPath(import.meta.url));
  } catch {
    return process.cwd();
  }
}

/**
 * Finds bundled dist/assets directory shipped inside @trungtien-org/folio-ui-cli.
 * Works regardless of current working directory (e.g. /tmp).
 */
export function findBundledAssetsDir(): string | null {
  const modDir = getModuleDir();
  const candidates = [
    path.resolve(modDir, "assets"),
    path.resolve(modDir, "../assets"),
    path.resolve(modDir, "../dist/assets"),
    path.resolve(modDir, "../../dist/assets"),
  ];
  for (const dir of candidates) {
    if (
      fs.existsSync(path.join(dir, "r", "registry.json")) ||
      fs.existsSync(path.join(dir, "skills", "catalog.json"))
    ) {
      return dir;
    }
  }
  return null;
}

export function findLocalSkillsRoot(startDir = process.cwd()): string | null {
  const bundled = findBundledAssetsDir();
  if (bundled && fs.existsSync(path.join(bundled, "skills", "catalog.json"))) {
    return bundled;
  }

  let dir = path.resolve(startDir);
  for (let i = 0; i < 6; i++) {
    if (fs.existsSync(path.join(dir, "skills", "catalog.json"))) {
      return dir;
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return null;
}

export function findLocalRegistryDir(startDir = process.cwd()): string | null {
  const bundled = findBundledAssetsDir();
  if (bundled && fs.existsSync(path.join(bundled, "r", "registry.json"))) {
    return path.join(bundled, "r");
  }

  let dir = path.resolve(startDir);
  for (let i = 0; i < 6; i++) {
    const candidate = path.join(dir, "apps", "web", "public", "r");
    if (fs.existsSync(path.join(candidate, "registry.json"))) {
      return candidate;
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return null;
}

export function loadSkillCatalog(): SkillCatalog | null {
  const root = findLocalSkillsRoot();
  if (!root) return null;
  const raw = fs.readFileSync(path.join(root, "skills", "catalog.json"), "utf8");
  return JSON.parse(raw) as SkillCatalog;
}

export async function loadSkillCatalogAsync(): Promise<SkillCatalog | null> {
  const local = loadSkillCatalog();
  if (local) return local;
  try {
    const res = await fetch(`${DEFAULT_SKILLS_URL}/catalog.json`);
    if (!res.ok) return null;
    return (await res.json()) as SkillCatalog;
  } catch {
    return null;
  }
}

export function loadSkillContent(
  slugOrName: string,
): { entry: SkillEntry; content: string } | null {
  const root = findLocalSkillsRoot();
  const catalog = loadSkillCatalog();
  if (!root || !catalog) return null;

  const entry = catalog.skills.find(
    (s) => s.slug === slugOrName || s.name === slugOrName,
  );
  if (!entry) return null;

  const fullPath = path.join(root, entry.path);
  if (!fs.existsSync(fullPath)) return null;
  return { entry, content: fs.readFileSync(fullPath, "utf8") };
}

export async function loadSkillContentAsync(
  slugOrName: string,
): Promise<{ entry: SkillEntry; content: string } | null> {
  const local = loadSkillContent(slugOrName);
  if (local) return local;

  const catalog = await loadSkillCatalogAsync();
  if (!catalog) return null;
  const entry = catalog.skills.find(
    (s) => s.slug === slugOrName || s.name === slugOrName,
  );
  if (!entry) return null;

  const relUrlPath = entry.path.replace(/^skills\//, "");
  try {
    const res = await fetch(`${DEFAULT_SKILLS_URL}/${relUrlPath}`);
    if (!res.ok) return null;
    return { entry, content: await res.text() };
  } catch {
    return null;
  }
}

export async function runSkillCommand(args: string[]): Promise<void> {
  const sub = args[0] || "list";
  const catalog = await loadSkillCatalogAsync();

  if (sub === "list") {
    if (!catalog) {
      console.error(
        `Could not load skills catalog locally or from ${DEFAULT_SKILLS_URL}/catalog.json.`,
      );
      process.exit(1);
    }
    console.log(`Folio UI Modular AI Skills (${catalog.total} skills)\n`);
    for (const skill of catalog.skills) {
      const badge = skill.kind === "executable" ? "[script]" : "[guide] ";
      console.log(`  ${badge} ${skill.slug.padEnd(24)} ${skill.title}`);
    }
    console.log(`\nInstall one: folio-ui skill add <slug>`);
    console.log(`Install all: folio-ui skill add all`);
    return;
  }

  if (sub === "info") {
    const target = args[1];
    if (!target) {
      console.error("Usage: folio-ui skill info <slug>");
      process.exit(1);
    }
    const loaded = await loadSkillContentAsync(target);
    if (!loaded) {
      console.error(`Skill "${target}" not found.`);
      process.exit(1);
    }
    console.log(loaded.content);
    return;
  }

  if (sub === "add") {
    const target = args[1];
    if (!target || !catalog) {
      console.error("Usage: folio-ui skill add <slug|all> [--dir .agents/skills]");
      process.exit(1);
    }
    const root = findLocalSkillsRoot();
    const dirIdx = args.indexOf("--dir");
    const destBase =
      dirIdx >= 0 && args[dirIdx + 1]
        ? path.resolve(process.cwd(), args[dirIdx + 1])
        : path.resolve(process.cwd(), ".agents", "skills");

    const toInstall =
      target === "all"
        ? catalog.skills
        : catalog.skills.filter((s) => s.slug === target || s.name === target);

    if (toInstall.length === 0) {
      console.error(`Skill "${target}" not found. Run 'folio-ui skill list'.`);
      process.exit(1);
    }

    for (const skill of toInstall) {
      const destDir = path.join(destBase, skill.name);
      fs.mkdirSync(destDir, { recursive: true });
      if (root && fs.existsSync(path.join(root, skill.path))) {
        const srcDir = path.dirname(path.join(root, skill.path));
        fs.cpSync(srcDir, destDir, { recursive: true });
      } else {
        const loaded = await loadSkillContentAsync(skill.slug);
        if (!loaded) {
          console.error(`Failed to fetch skill "${skill.slug}".`);
          process.exit(1);
        }
        fs.writeFileSync(path.join(destDir, "SKILL.md"), loaded.content, "utf8");
      }
      console.log(`✓ Installed ${skill.name} -> ${path.relative(process.cwd(), destDir)}`);
    }
    return;
  }

  console.error(`Unknown skill subcommand "${sub}". Use: list | info | add`);
  process.exit(1);
}
