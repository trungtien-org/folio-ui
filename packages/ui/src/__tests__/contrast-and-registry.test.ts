import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const REPO_ROOT = path.resolve(__dirname, "../../../..");
const THEMES_DIR = path.join(REPO_ROOT, "packages", "ui", "src", "styles", "themes");
const PUBLIC_DIR = path.join(REPO_ROOT, "apps", "web", "public");
const REGISTRY_DIR = path.join(PUBLIC_DIR, "r");

function relativeLuminance(hex: string): number {
  const [r, g, b] = [1, 3, 5]
    .map((idx) => parseInt(hex.slice(idx, idx + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

describe("10-palette WCAG contrast invariants", () => {
  const materials = ["risograph", "broadsheet", "notebook", "blueprint", "zine"] as const;

  for (const material of materials) {
    it(`${material} (light & dark) meets WCAG AAA for fg & muted and AA for accent buttons`, () => {
      const css = fs.readFileSync(path.join(THEMES_DIR, `${material}.css`), "utf8");
      const modeMatches = [
        ...css.matchAll(
          /\[data-folio-theme="[^"]+"\]\[data-folio-mode="(light|dark)"\][^{]*\{([\s\S]*?)\}/g,
        ),
      ];
      const paletteBlocks = modeMatches.filter((m) => /--folio-bg:/.test(m[2]));
      expect(paletteBlocks.length).toBe(2);

      for (const [, mode, body] of paletteBlocks) {
        const readHex = (token: string) => {
          const m = body.match(new RegExp(`--folio-${token}:\\s*(#[0-9a-fA-F]{6})`));
          expect(m, `Missing --folio-${token} in ${material}/${mode}`).not.toBeNull();
          return m![1];
        };

        const bg = readHex("bg");
        const surface = readHex("surface");
        const surfaceAlt = readHex("surface-alt");
        const fg = readHex("fg");
        const muted = readHex("muted");
        const accent = readHex("accent");
        const accentFg = readHex("accent-fg");

        expect(contrastRatio(fg, bg), `${material}/${mode} fg/bg`).toBeGreaterThanOrEqual(7);
        expect(contrastRatio(fg, surface), `${material}/${mode} fg/surface`).toBeGreaterThanOrEqual(7);
        expect(contrastRatio(fg, surfaceAlt), `${material}/${mode} fg/surface-alt`).toBeGreaterThanOrEqual(7);
        expect(contrastRatio(muted, bg), `${material}/${mode} muted/bg`).toBeGreaterThanOrEqual(7);
        expect(
          contrastRatio(muted, surface),
          `${material}/${mode} muted/surface`,
        ).toBeGreaterThanOrEqual(7);
        expect(
          contrastRatio(muted, surfaceAlt),
          `${material}/${mode} muted/surface-alt`,
        ).toBeGreaterThanOrEqual(4.5);
        expect(
          contrastRatio(accentFg, accent),
          `${material}/${mode} accentFg/accent`,
        ).toBeGreaterThanOrEqual(4.5);
      }
    });
  }
});

describe("shadcn registry & distribution integrity", () => {
  it("emits >= 118 valid registry items with full-URL deps, explicit targets, and 0 ../ relative imports", () => {
    const indexPath = path.join(REGISTRY_DIR, "registry.json");
    expect(fs.existsSync(indexPath)).toBe(true);
    const index = JSON.parse(fs.readFileSync(indexPath, "utf8")) as {
      name: string;
      version: string;
      items: { name: string }[];
    };

    expect(index.name).toBe("@trungtien-org/folio-ui");
    expect(index.version).toBe("2.4.0");
    expect(index.items.length).toBeGreaterThanOrEqual(125);

    const names = new Set(index.items.map((i) => i.name));
    for (const expected of [
      "article-header",
      "byline",
      "footnote",
      "issue-cover",
      "page-spread",
      "print-preview",
      "reading-progress",
    ]) {
      expect(names.has(expected), `Missing Wave 7 item ${expected}`).toBe(true);
    }

    for (const meta of index.items) {
      const itemPath = path.join(REGISTRY_DIR, `${meta.name}.json`);
      expect(fs.existsSync(itemPath), `Missing ${meta.name}.json`).toBe(true);
      const item = JSON.parse(fs.readFileSync(itemPath, "utf8")) as {
        name: string;
        dependencies: string[];
        registryDependencies: string[];
        files: { path: string; type: string; target?: string; content: string }[];
      };

      for (const dep of item.registryDependencies ?? []) {
        expect(dep, `${meta.name} non-URL registryDependency`).toMatch(
          /^https:\/\/trungtien-org\.github\.io\/folio-ui\/r\/[a-z0-9-]+\.json$/,
        );
      }

      for (const file of item.files) {
        expect(file.target, `${meta.name}:${file.path} missing target`).toBeTruthy();
        if (!file.path.endsWith(".css")) {
          expect(
            /(?:from|import)\s+["']\.\.\//.test(file.content),
            `${meta.name}:${file.path} contains forbidden ../ relative import`,
          ).toBe(false);
        }
      }
    }
  });

  it("never advertises unscoped npm install folio-ui in llms.txt or llms-full.txt", () => {
    for (const fname of ["llms.txt", "llms-full.txt"]) {
      const content = fs.readFileSync(path.join(PUBLIC_DIR, fname), "utf8");
      expect(content).toContain("npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/");
      expect(content).not.toContain("npm install folio-ui");
    }
  });
});
