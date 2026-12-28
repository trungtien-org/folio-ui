/**
 * @registry
 * name="editorial-grid"
 * type="block"
 * title="Editorial Grid & Masthead"
 * description="Broadsheet and magazine multi-column layout with hairline column dividers and dateline masthead."
 */
import * as React from "react";
import { cn } from "../lib/cn";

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
  return (
    <header className={cn("w-full border-t-2 border-b border-[var(--folio-border)] py-4", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[var(--folio-rule)] folio-font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--folio-muted)]">
        <span>{issue}</span>
        <span>{dateline}</span>
        <span>{edition}</span>
      </div>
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
      <div className="mt-3 h-[4px] border-t border-b border-[var(--folio-border)]" />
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
