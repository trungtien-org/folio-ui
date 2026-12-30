/**
 * @registry
 * name="editorial-grid"
 * type="block"
 * title="Editorial Grid & Masthead"
 * description="Broadsheet and magazine multi-column layout with hairline column dividers and material-adaptive dateline masthead."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface EditorialMastheadProps {
  publication: string;
  issue?: string;
  dateline?: string;
  edition?: string;
  tagline?: string;
  className?: string;
}

export function EditorialMasthead({
  publication,
  issue = "VOL. IV · NO. 12",
  dateline = "SAIGON · TOKYO · LONDON",
  edition = "PRINT & DIGITAL EDITION",
  tagline,
  className,
}: EditorialMastheadProps) {
  const { theme } = useFolio();

  return (
    <header
      className={cn(
        "folio-masthead w-full border-t-2 border-b border-[var(--folio-border)] py-4 transition-colors",
        className,
      )}
    >
      {/* Top Dateline Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[var(--folio-rule)] folio-font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--folio-muted)]">
        <span className="inline-flex items-center gap-2">
          {theme === "risograph" && (
            <span aria-hidden="true" className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--folio-accent)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--folio-accent-2)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--folio-accent-3)]" />
            </span>
          )}
          {theme === "blueprint" && (
            <span className="text-[var(--folio-accent)] font-semibold">⊕ GRID A1—D4 ·</span>
          )}
          {issue}
        </span>
        <span>{dateline}</span>
        <span className="inline-flex items-center gap-3">
          {theme === "zine" && (
            <span className="hidden sm:inline-flex folio-rubber-stamp text-[11px] text-[var(--folio-accent)] -rotate-2">
              STAMP · DIY
            </span>
          )}
          <span className="whitespace-nowrap">{edition}</span>
        </span>
      </div>

      {/* Central Publication Nameplate */}
      <div className="text-center py-2">
        <h2 className="folio-font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--folio-fg)]">
          {publication}
        </h2>
        {tagline && (
          <p className="folio-font-serif italic text-sm sm:text-base text-[var(--folio-muted)] mt-1.5">
            {tagline}
          </p>
        )}
      </div>

      {/* Bottom Material-Specific Press Footer */}
      {theme === "blueprint" ? (
        <div className="mt-3 pt-2.5 border-t border-[var(--folio-border)] grid grid-cols-3 gap-2 folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-muted)]">
          <span>DWG NO. FOL-24</span>
          <span className="text-center text-[var(--folio-accent)] font-semibold">SCALE 1:1</span>
          <span className="text-right">REV 2.4 · CYANOTYPE</span>
        </div>
      ) : theme === "zine" ? (
        <div className="mt-3 folio-perforated-line" />
      ) : theme === "notebook" ? (
        <div className="mt-3 pt-2 border-t border-dashed border-[var(--folio-rule)] flex flex-wrap items-center justify-between gap-2 folio-font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--folio-muted)]">
          <span>MIDORI MD · 24PX DOT-GRID</span>
          <span className="folio-highlight folio-num text-[var(--folio-fg)] font-semibold whitespace-nowrap">PAGE 01 / 118</span>
        </div>
      ) : (
        <div className="mt-3 h-[4px] border-t border-b border-[var(--folio-border)]" />
      )}
    </header>
  );
}

export interface EditorialGridProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: 2 | 3 | 4;
  divided?: boolean;
}

export function EditorialGrid({
  columns = 3,
  divided = true,
  className,
  ...props
}: EditorialGridProps) {
  const colClass =
    columns === 2
      ? "grid-cols-1 md:grid-cols-2"
      : columns === 4
        ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        : "grid-cols-1 lg:grid-cols-3";

  return (
    <div
      className={cn(
        "grid gap-6",
        colClass,
        divided && "lg:gap-0 lg:divide-x lg:divide-[var(--folio-rule)]",
        className,
      )}
      {...props}
    />
  );
}

export function EditorialColumn({
  span = 1,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { span?: 1 | 2 }) {
  return (
    <div
      className={cn(
        "lg:px-6 lg:first:pl-0 lg:last:pr-0",
        span === 2 && "lg:col-span-2",
        className,
      )}
      {...props}
    />
  );
}
