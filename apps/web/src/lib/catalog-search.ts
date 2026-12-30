import {
  SHOWCASE_CATEGORIES,
  type ShowcaseCategory,
  type ShowcaseEntry,
} from "../showcase/types";
import type { Locale } from "../i18n/translations";

export interface CatalogBreakdown {
  total: number;
  foundation: number;
  ui: number;
  blocks: number;
  studiosTemplates: number;
}

const UI_CATEGORIES = new Set<ShowcaseCategory>(["base", "micro-craft"]);
const BLOCK_ONLY_CATEGORIES = new Set<ShowcaseCategory>([
  "print",
  "data-ops",
  "ai-dev",
  "workspace",
  "saas-delight",
]);

export function getCatalogBreakdown(items: readonly ShowcaseEntry[]): CatalogBreakdown {
  let foundation = 0;
  let ui = 0;
  let blocks = 0;
  let studiosTemplates = 0;

  for (const item of items) {
    if (item.category === "foundation") {
      foundation += 1;
    } else if (UI_CATEGORIES.has(item.category)) {
      ui += 1;
    } else if (BLOCK_ONLY_CATEGORIES.has(item.category)) {
      blocks += 1;
    } else if (item.category === "studios-templates") {
      studiosTemplates += 1;
    }
  }

  return {
    total: items.length,
    foundation,
    ui,
    blocks,
    studiosTemplates,
  };
}

function normalizeToken(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function compactToken(value: string): string {
  return normalizeToken(value).replace(/\s+/g, "");
}

const CATEGORY_MAP = new Map(SHOWCASE_CATEGORIES.map((c) => [c.id, c]));

/**
 * Deterministic catalog search ranking:
 *   1. Exact name/slug match (1000)
 *   2. Near name/slug match: prefix (820) > word boundary (760) > substring (700)
 *   3. Alias match: exact (560) > partial (500)
 *   4. Category / group match (300)
 *   5. Description match (100)
 */
export function scoreCatalogItem(
  item: ShowcaseEntry,
  rawQuery: string,
  _locale: Locale = "en",
): number {
  const qNorm = normalizeToken(rawQuery);
  if (!qNorm) return 1;
  const qCompact = compactToken(rawQuery);

  const nameCandidates = [item.slug, item.title, item.titleVi];
  const normNames = nameCandidates.map(normalizeToken);
  const compactNames = nameCandidates.map(compactToken);

  // 1. Exact name / slug match
  if (normNames.includes(qNorm) || compactNames.includes(qCompact)) {
    return 1000;
  }

  // 2. Near name / slug match (prefix > word start > substring)
  if (
    normNames.some((n) => n.startsWith(qNorm)) ||
    compactNames.some((n) => n.startsWith(qCompact))
  ) {
    return 820;
  }
  if (
    normNames.some((n) => n.split(" ").some((w) => w.startsWith(qNorm)))
  ) {
    return 760;
  }
  if (
    normNames.some((n) => n.includes(qNorm)) ||
    compactNames.some((n) => n.includes(qCompact))
  ) {
    return 700;
  }

  // 3. Alias match
  if (item.aliases && item.aliases.length > 0) {
    const aliasNorms = item.aliases.map(normalizeToken);
    const aliasCompacts = item.aliases.map(compactToken);
    if (aliasNorms.includes(qNorm) || aliasCompacts.includes(qCompact)) {
      return 560;
    }
    if (
      aliasNorms.some((a) => a.includes(qNorm)) ||
      aliasCompacts.some((a) => a.includes(qCompact))
    ) {
      return 500;
    }
  }

  // 4. Category / group match
  const cat = CATEGORY_MAP.get(item.category);
  const groupFields = [item.category, cat?.en ?? "", cat?.vi ?? ""].map(normalizeToken);
  if (groupFields.some((g) => g.includes(qNorm))) {
    return 300;
  }

  // 5. Description match
  const descFields = [item.description, item.descriptionVi].map(normalizeToken);
  if (descFields.some((d) => d.includes(qNorm))) {
    return 100;
  }

  return 0;
}

export function rankCatalogItems(
  items: readonly ShowcaseEntry[],
  query: string,
  locale: Locale = "en",
): ShowcaseEntry[] {
  const trimmed = query.trim();
  if (!trimmed) return [...items];

  const scored = items
    .map((item, idx) => ({
      item,
      idx,
      score: scoreCatalogItem(item, trimmed, locale),
    }))
    .filter((entry) => entry.score > 0);

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.idx - b.idx;
  });

  return scored.map((entry) => entry.item);
}
