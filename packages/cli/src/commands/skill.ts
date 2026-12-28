import fs from "node:fs";
import path from "node:path";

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

export function findRepoRoot(startDir = process.cwd()): string | null {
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
  const root = findRepoRoot();
  if (!root) return null;
  const raw = fs.readFileSync(path.join(root, "skills", "catalog.json"), "utf8");
  return JSON.parse(raw) as SkillCatalog;
}

export function loadSkillContent(slugOrName: string): { entry: SkillEntry; content: string } | null {
  const root = findRepoRoot();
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

export function runSkillCommand(args: string[]): void {
  const sub = args[0] || "list";
  const catalog = loadSkillCatalog();

  if (sub === "list") {
    if (!catalog) {
      console.error("Could not find local skills/catalog.json.");
      process.exit(1);
    }
    console.log(`Folio UI Modular AI Skills (${catalog.total} skills)\n`);
    for (const skill of catalog.skills) {
      const badge = skill.kind === "executable" ? "[script]" : "[guide] ";
      console.log(`  ${badge} ${skill.slug.padEnd(24)} ${skill.title}`);
    }
    console.log(`\nInstall one: npx @folio-ui/cli skill add <slug>`);
    console.log(`Install all: npx @folio-ui/cli skill add all`);
    return;
  }

  if (sub === "info") {
    const target = args[1];
    if (!target) {
      console.error("Usage: folio-ui skill info <slug>");
      process.exit(1);
    }
    const loaded = loadSkillContent(target);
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
    const root = findRepoRoot()!;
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
      const srcDir = path.dirname(path.join(root, skill.path));
      const destDir = path.join(destBase, skill.name);
      fs.mkdirSync(destDir, { recursive: true });
      fs.cpSync(srcDir, destDir, { recursive: true });
      console.log(`✓ Installed ${skill.name} -> ${path.relative(process.cwd(), destDir)}`);
    }
    return;
  }

  console.error(`Unknown skill subcommand "${sub}". Use: list | info | add`);
  process.exit(1);
}
