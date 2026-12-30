/**
 * @registry
 * name="issue-cover"
 * type="block"
 * title="Issue Cover"
 * description="Print magazine and journal cover frame with masthead nameplate, issue metadata, artwork plate, and featured cover lines."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface IssueCoverProps extends React.HTMLAttributes<HTMLElement> {
  publication: string;
  issueNumber: string;
  date?: string;
  title: string;
  subtitle?: string;
  coverLines?: readonly string[];
  price?: string;
  issn?: string;
  artwork?: React.ReactNode;
  action?: React.ReactNode;
}

export function IssueCover({
  publication,
  issueNumber,
  date,
  title,
  subtitle,
  coverLines = [],
  price,
  issn,
  artwork,
  action,
  className,
  ...props
}: IssueCoverProps) {
  return (
    <article
      className={cn(
        "folio-sheet flex flex-col justify-between p-5 sm:p-6 min-w-0 space-y-4",
        className,
      )}
      {...props}
    >
      {/* Masthead Strip */}
      <div className="space-y-2 border-b-2 border-[var(--folio-border)] pb-3">
        <div className="flex items-center justify-between gap-2 folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-muted)]">
          <span className="font-semibold text-[var(--folio-accent)] folio-num">
            {issueNumber}
          </span>
          {date && <span className="folio-num">{date}</span>}
        </div>
        <div className="folio-font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--folio-fg)] leading-none">
          {publication}
        </div>
      </div>

      {/* Cover Visual Plate */}
      {artwork ? (
        <div className="border border-[var(--folio-rule)] rounded-[var(--folio-radius-inner)] overflow-hidden bg-[var(--folio-surface-alt)]">
          {artwork}
        </div>
      ) : (
        <div className="folio-well p-5 flex items-end justify-between min-h-[120px] relative overflow-hidden">
          <span
            aria-hidden="true"
            className="folio-font-display text-6xl font-bold leading-none text-[var(--folio-accent)]/20 select-none folio-num"
          >
            {issueNumber}
          </span>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--folio-muted)]">
            PRINT EDITION
          </span>
        </div>
      )}

      {/* Cover Title & Lines */}
      <div className="space-y-2.5 flex-1">
        <h3 className="folio-font-display text-xl sm:text-2xl font-bold leading-tight text-[var(--folio-fg)]">
          {title}
        </h3>
        {subtitle && (
          <p className="folio-font-serif text-sm leading-relaxed text-[var(--folio-muted)]">
            {subtitle}
          </p>
        )}
        {coverLines.length > 0 && (
          <ul className="pt-2 border-t border-[var(--folio-rule)] space-y-1 text-xs text-[var(--folio-fg)] list-none pl-0 m-0">
            {coverLines.map((line) => (
              <li key={line} className="flex items-baseline gap-2">
                <span aria-hidden="true" className="text-[var(--folio-accent)] folio-font-mono">
                  —
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Colophon Footer */}
      {(price || issn || action) && (
        <div className="pt-3 border-t border-[var(--folio-rule)] flex flex-wrap items-center justify-between gap-2 folio-font-mono text-[11px] text-[var(--folio-muted)]">
          <div className="flex items-center gap-3 folio-num">
            {price && <span className="font-semibold text-[var(--folio-fg)]">{price}</span>}
            {issn && <span>{issn}</span>}
          </div>
          {action}
        </div>
      )}
    </article>
  );
}
