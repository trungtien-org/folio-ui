/**
 * @registry
 * name="prompt-library"
 * type="block"
 * title="Prompt Library"
 * description="Archival index-card drawer of reusable editorial & AI prompts with category tabs, live search, and instant copy."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface PromptCardItem {
  id: string;
  code: string;
  category: string;
  title: string;
  prompt: string;
}

export interface PromptLibraryProps {
  items?: PromptCardItem[];
  onSelectPrompt?: (item: PromptCardItem) => void;
  className?: string;
}

const DEFAULT_PROMPTS: PromptCardItem[] = [
  {
    id: "p1",
    code: "PRM-01",
    category: "Editorial",
    title: "Tufte Sidenote Distiller",
    prompt: "Convert footnotes in this essay into concise Tufte margin notes (< 24 words each) preserving primary source citations.",
  },
  {
    id: "p2",
    code: "PRM-02",
    category: "Print Craft",
    title: "Risograph 2-Drum Palette",
    prompt: "Propose two soy-based Risograph spot inks with overprint contrast >= 7:1 on 140gsm warm cotton stock.",
  },
  {
    id: "p3",
    code: "PRM-03",
    category: "Bilingual",
    title: "Vietnamese Literary Copy Edit",
    prompt: "Refine Vietnamese editorial copy for calm broadsheet tone, verifying natural rhythm and unambiguous technical terms.",
  },
  {
    id: "p4",
    code: "PRM-04",
    category: "Code",
    title: "Folio Component Scaffold",
    prompt: "Scaffold a React 19 + Tailwind v4 Folio UI block using --folio-* CSS tokens, zero pixel art, and @registry JSDoc pragma.",
  },
];

export function PromptLibrary({
  items = DEFAULT_PROMPTS,
  onSelectPrompt,
  className,
}: PromptLibraryProps) {
  const { playSound } = useFolio();
  const [query, setQuery] = React.useState("");
  const [cat, setCat] = React.useState("All");
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const categories = React.useMemo(
    () => ["All", ...Array.from(new Set(items.map((i) => i.category)))],
    [items],
  );

  const filtered = items.filter((item) => {
    const matchCat = cat === "All" || item.category === cat;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.prompt.toLowerCase().includes(q) ||
      item.code.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const handleCopy = async (item: PromptCardItem) => {
    playSound("stamp-thud", 0.28);
    try {
      await navigator.clipboard.writeText(item.prompt);
    } catch {
      // ignore clipboard errors
    }
    setCopiedId(item.id);
    onSelectPrompt?.(item);
    setTimeout(() => setCopiedId((prev) => (prev === item.id ? null : prev)), 1500);
  };

  return (
    <div className={cn("folio-sheet p-5 space-y-4", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--folio-rule)] pb-3">
        <div>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            INDEX-CARD CATALOG
          </span>
          <h3 className="folio-font-display text-lg font-bold text-[var(--folio-fg)]">
            Editorial Prompt Cabinet
          </h3>
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search prompt cards..."
          className="folio-focus h-8 w-48 px-2.5 text-xs bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)]"
        />
      </div>

      <div className="flex flex-wrap gap-1.5">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => {
              playSound("ink-click", 0.18);
              setCat(c);
            }}
            className={cn(
              "folio-focus folio-font-mono text-[11px] px-2.5 py-1 border rounded-[var(--folio-radius-sm)] cursor-pointer",
              cat === c
                ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                : "bg-[var(--folio-surface)] text-[var(--folio-muted)] border-[var(--folio-rule)] hover:text-[var(--folio-fg)]",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="p-3.5 bg-[var(--folio-surface-alt)]/55 border border-[var(--folio-border)]/75 rounded-[var(--folio-radius-sm)] flex flex-col justify-between gap-3"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between folio-font-mono text-[11px]">
                <span className="text-[var(--folio-accent)] font-semibold">{item.code}</span>
                <span className="text-[var(--folio-muted)] uppercase">{item.category}</span>
              </div>
              <h4 className="folio-font-display text-sm font-bold text-[var(--folio-fg)]">
                {item.title}
              </h4>
              <p className="text-xs text-[var(--folio-muted)] leading-relaxed">{item.prompt}</p>
            </div>
            <div className="flex justify-end pt-2 border-t border-dashed border-[var(--folio-rule)]">
              <button
                type="button"
                onClick={() => handleCopy(item)}
                className="folio-focus folio-press px-2.5 py-1 folio-font-mono text-[11px] font-semibold bg-[var(--folio-surface)] text-[var(--folio-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] hover:border-[var(--folio-accent)] hover:text-[var(--folio-accent)] cursor-pointer"
              >
                {copiedId === item.id ? "✓ Copied" : "Copy Card"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
