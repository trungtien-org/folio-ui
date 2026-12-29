/**
 * @registry
 * name="timeline"
 * type="block"
 * title="Timeline"
 * description="Archival publication chronicle & edition timeline with hairline vertical spine, edition markers, and expandable colophon notes."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface TimelineEntry {
  id: string;
  date: string;
  edition?: string;
  title: string;
  summary: string;
  detail?: string;
  status?: "published" | "in-press" | "archived";
}

export interface TimelineProps {
  title?: string;
  entries?: TimelineEntry[];
  className?: string;
}

const DEFAULT_ENTRIES: TimelineEntry[] = [
  {
    id: "t1",
    date: "28 DEC 2026",
    edition: "VOL. II · NO. 14",
    title: "Folio UI v2.0 Full Press Parity",
    summary: "Expanded to 105 tactile print primitives, editorial blocks, and 100% live catalog coverage.",
    detail: "Added DataTable, EditorialChart, KanbanBoard, FocusTimer, FolderDeck, and 18 new Base UI controls.",
    status: "published",
  },
  {
    id: "t2",
    date: "19 DEC 2026",
    edition: "VOL. I · NO. 13",
    title: "Vietnamese Serif Diacritic Audit",
    summary: "Validated Source Serif 4 + Fraunces + Be Vietnam Pro across 10 paper palettes.",
    detail: "Verified WCAG AAA (>13:1) contrast on Risograph, Broadsheet, Notebook, Blueprint, and Zine.",
    status: "published",
  },
  {
    id: "t3",
    date: "04 JAN 2027",
    edition: "VOL. II · NO. 15",
    title: "Cyanotype Monograph Print Run",
    summary: "Limited architectural blueprint supplement scheduled for spring distribution.",
    status: "in-press",
  },
];

export function Timeline({
  title = "Publication Chronicle",
  entries = DEFAULT_ENTRIES,
  className,
}: TimelineProps) {
  const { playSound } = useFolio();
  const [expanded, setExpanded] = React.useState<string | null>(entries[0]?.id ?? null);

  return (
    <div className={cn("folio-sheet p-5 space-y-4", className)}>
      <div className="border-b border-[var(--folio-rule)] pb-2.5 flex items-center justify-between">
        <div>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            ARCHIVE CHRONICLE
          </span>
          <h3 className="folio-font-display text-lg font-bold text-[var(--folio-fg)]">{title}</h3>
        </div>
        <span className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
          {entries.length} editions
        </span>
      </div>

      <ol className="relative border-l border-[var(--folio-border)] ml-2.5 space-y-5 pl-6">
        {entries.map((entry) => {
          const isOpen = expanded === entry.id;
          return (
            <li key={entry.id} className="relative">
              {/* Spine ink marker */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-[var(--folio-border)]",
                  entry.status === "in-press"
                    ? "bg-[var(--folio-accent)]"
                    : "bg-[var(--folio-surface)]",
                )}
              />

              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 folio-font-mono text-[11px] text-[var(--folio-muted)]">
                  <time className="font-semibold text-[var(--folio-fg)]">{entry.date}</time>
                  {entry.edition && <span>· {entry.edition}</span>}
                  {entry.status && (
                    <span className="uppercase px-1.5 py-0.5 rounded-[2px] border border-[var(--folio-rule)] bg-[var(--folio-surface-alt)] text-[var(--folio-accent)]">
                      {entry.status}
                    </span>
                  )}
                </div>

                <h4 className="folio-font-display text-base font-bold text-[var(--folio-fg)]">
                  {entry.title}
                </h4>
                <p className="text-xs sm:text-sm text-[var(--folio-muted)] leading-relaxed">
                  {entry.summary}
                </p>

                {entry.detail && (
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        playSound("page-turn", 0.2);
                        setExpanded(isOpen ? null : entry.id);
                      }}
                      className="folio-focus folio-font-mono text-[11px] text-[var(--folio-accent)] hover:underline cursor-pointer"
                    >
                      {isOpen ? "− Hide colophon note" : "+ Read colophon note"}
                    </button>
                    {isOpen && (
                      <div className="mt-2 p-2.5 folio-inset text-xs text-[var(--folio-fg)] leading-relaxed">
                        {entry.detail}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
