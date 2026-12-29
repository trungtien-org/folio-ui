/**
 * @registry
 * name="folder-deck"
 * type="block"
 * title="Folder Deck"
 * description="Stacked Manila archival dossier folders with staggered clickable index tabs, file counts, and open sheet contents."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface FolderDossier {
  id: string;
  tab: string;
  code: string;
  title: string;
  count: number;
  summary: string;
  files: string[];
}

export interface FolderDeckProps {
  folders?: FolderDossier[];
  className?: string;
}

const DEFAULT_FOLDERS: FolderDossier[] = [
  {
    id: "f1",
    tab: "01 · PRESS",
    code: "DOS-2026-A",
    title: "Risograph Ink & Paper Proofs",
    count: 4,
    summary: "Soy-ink separation plates, drum registration logs, and cotton GSM swatches.",
    files: ["drum-pink-15deg.pdf", "drum-blue-75deg.pdf", "cotton-140gsm-spec.md", "press-signoff.json"],
  },
  {
    id: "f2",
    tab: "02 · TYPE",
    code: "DOS-2026-B",
    title: "Bilingual Editorial Type Specimen",
    count: 3,
    summary: "Vietnamese diacritic clearance tests and optical sizing sheets for Fraunces & Source Serif 4.",
    files: ["diacritics-audit-vi.pdf", "tufte-measure-65ch.md", "font-stack-tokens.css"],
  },
  {
    id: "f3",
    tab: "03 · ARCHIVE",
    code: "DOS-2026-C",
    title: "Issue #14 Distribution Manifest",
    count: 3,
    summary: "Independent bookstore shipments, numbered edition ledger, and subscriber receipts.",
    files: ["saigon-bookshops.csv", "tokyo-dispatch.csv", "colophon-license.txt"],
  },
];

export function FolderDeck({
  folders = DEFAULT_FOLDERS,
  className,
}: FolderDeckProps) {
  const { playSound } = useFolio();
  const [activeId, setActiveId] = React.useState(folders[0]?.id ?? "");
  const active = folders.find((f) => f.id === activeId) ?? folders[0];

  return (
    <div className={cn("space-y-0", className)}>
      {/* Staggered Manila Folder Tabs */}
      <div className="flex items-end gap-1.5 pl-2 overflow-x-auto" role="tablist" aria-label="Archival folders">
        {folders.map((folder) => {
          const isActive = folder.id === active?.id;
          return (
            <button
              key={folder.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                playSound("page-turn", 0.28);
                setActiveId(folder.id);
              }}
              className={cn(
                "folio-focus px-3.5 py-2 folio-font-mono text-[11px] uppercase tracking-[0.1em] border border-b-0 rounded-t-[var(--folio-radius)] transition-[transform,box-shadow,border-color,background-color,color] shrink-0 cursor-pointer",
                isActive
                  ? "bg-[var(--folio-surface)] text-[var(--folio-fg)] border-[var(--folio-border)] font-bold -mb-px pb-2.5 z-10"
                  : "bg-[var(--folio-surface-alt)] text-[var(--folio-muted)] border-[var(--folio-rule)] hover:text-[var(--folio-fg)]",
              )}
            >
              {folder.tab}
            </button>
          );
        })}
      </div>

      {/* Active Manila Folder Body */}
      {active && (
        <div
          role="tabpanel"
          className="folio-sheet relative p-5 space-y-4 rounded-tl-none"
        >
          <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--folio-rule)] pb-3">
            <div>
              <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
                {active.code} · {active.count} ENCLOSURES
              </span>
              <h3 className="folio-font-display text-lg font-bold text-[var(--folio-fg)]">
                {active.title}
              </h3>
            </div>
            <span className="folio-font-mono text-[11px] px-2 py-0.5 border border-[var(--folio-border)] rounded-[2px] bg-[var(--folio-surface-alt)]">
              MANILA FOLIO
            </span>
          </div>

          <p className="text-xs sm:text-sm text-[var(--folio-muted)] leading-relaxed">
            {active.summary}
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {active.files.map((file) => (
              <li
                key={file}
                className="flex items-center gap-2 px-3 py-2 folio-inset folio-font-mono text-xs text-[var(--folio-fg)]"
              >
                <span className="text-[var(--folio-accent)]">▤</span>
                <span className="truncate">{file}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
