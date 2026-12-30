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

function fallbackCopy(text: string): boolean {
  if (typeof document === "undefined" || typeof document.execCommand !== "function") {
    return false;
  }
  const el = document.createElement("textarea");
  el.value = text;
  el.setAttribute("readonly", "");
  el.style.position = "fixed";
  el.style.opacity = "0";
  document.body.appendChild(el);
  el.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  } finally {
    document.body.removeChild(el);
  }
  return ok;
}

export function PromptLibrary({
  items = DEFAULT_PROMPTS,
  onSelectPrompt,
  className,
}: PromptLibraryProps) {
  const { playSound } = useFolio();
  const [query, setQuery] = React.useState("");
  const [cat, setCat] = React.useState("All");
  const [copyFeedback, setCopyFeedback] = React.useState<{
    id: string;
    status: "copied" | "error";
  } | null>(null);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const reqIdRef = React.useRef(0);

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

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
    const reqId = ++reqIdRef.current;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    let ok = false;
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(item.prompt);
        ok = true;
      } catch {
        ok = fallbackCopy(item.prompt);
      }
    } else {
      ok = fallbackCopy(item.prompt);
    }

    if (reqIdRef.current !== reqId) return;

    if (ok) {
      playSound("stamp-thud", 0.28);
      setCopyFeedback({ id: item.id, status: "copied" });
      onSelectPrompt?.(item);
    } else {
      setCopyFeedback({ id: item.id, status: "error" });
    }
    timerRef.current = setTimeout(() => {
      if (reqIdRef.current === reqId) {
        setCopyFeedback(null);
      }
    }, 2000);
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
        {filtered.map((item) => {
          const isCopied = copyFeedback?.id === item.id && copyFeedback.status === "copied";
          const isError = copyFeedback?.id === item.id && copyFeedback.status === "error";
          return (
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
                <p className="text-xs text-[var(--folio-muted)] leading-relaxed select-all">
                  {item.prompt}
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-dashed border-[var(--folio-rule)]">
                {isError ? (
                  <span role="status" className="folio-font-mono text-[11px] text-[var(--folio-danger)]">
                    Select text to copy manually
                  </span>
                ) : (
                  <span />
                )}
                <button
                  type="button"
                  onClick={() => handleCopy(item)}
                  className={cn(
                    "folio-focus folio-press px-2.5 py-1 folio-font-mono text-[11px] font-semibold border rounded-[var(--folio-radius-sm)] cursor-pointer shrink-0",
                    isError
                      ? "bg-[var(--folio-danger)] text-white border-[var(--folio-danger)]"
                      : "bg-[var(--folio-surface)] text-[var(--folio-fg)] border-[var(--folio-border)] hover:border-[var(--folio-accent)] hover:text-[var(--folio-accent)]",
                  )}
                >
                  {isCopied ? "✓ Copied" : isError ? "Copy failed" : "Copy Card"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
