/**
 * @registry
 * name="field-notebook-entry"
 * type="block"
 * title="Field Notebook Entry"
 * description="Midori/Hobonichi-inspired dated field journal entry with stitched spine, dot-grid surface, and tags."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface FieldNotebookEntryProps {
  date: string;
  weekday?: string;
  location?: string;
  title: string;
  tags?: readonly string[];
  highlight?: string;
  children: React.ReactNode;
  className?: string;
}

export function FieldNotebookEntry({
  date,
  weekday = "MON",
  location,
  title,
  tags = [],
  highlight,
  children,
  className,
}: FieldNotebookEntryProps) {
  return (
    <article className={cn("folio-sheet relative overflow-hidden pl-6 sm:pl-8", className)}>
      {/* Stitched notebook binding gutter */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-4 sm:w-5 border-r border-dashed border-[var(--folio-border)]/55 bg-[var(--folio-surface-alt)] flex flex-col justify-around items-center py-4"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className="w-2 h-0.5 bg-[var(--folio-accent)]/70 rounded-full" />
        ))}
      </div>

      <div className="p-5 space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-[var(--folio-rule)]">
          <div className="flex items-baseline gap-2.5">
            <span className="folio-font-display text-2xl font-bold text-[var(--folio-accent)]">
              {date}
            </span>
            <span className="folio-font-mono text-[11px] uppercase tracking-widest text-[var(--folio-muted)]">
              {weekday}
            </span>
          </div>
          {location && (
            <span className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
              ⌖ {location}
            </span>
          )}
        </div>

        <h3 className="folio-font-display text-lg font-semibold text-[var(--folio-fg)]">
          {title}
        </h3>

        {highlight && (
          <p className="text-sm leading-relaxed">
            <span className="folio-highlight font-medium text-[var(--folio-fg)]">
              {highlight}
            </span>
          </p>
        )}

        <div className="folio-font-serif text-sm leading-7 text-[var(--folio-fg)]/90 space-y-2">
          {children}
        </div>

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="folio-font-mono text-[11px] uppercase tracking-wider px-2 py-0.5 rounded-[var(--folio-radius-sm)] border border-[var(--folio-rule)] bg-[var(--folio-surface-alt)] text-[var(--folio-muted)]"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
