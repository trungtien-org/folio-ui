/**
 * @registry
 * name="drop-cap-article"
 * type="block"
 * title="Drop Cap Article, Pull Quote & Colophon"
 * description="Long-form literary article container with ornamental drop cap, pull quotes, and book colophon."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface DropCapArticleProps extends React.HTMLAttributes<HTMLElement> {
  kicker?: string;
  headline: string;
  standfirst?: string;
  byline?: string;
  readingTime?: string;
  dropCap?: boolean;
}

export function DropCapArticle({
  kicker,
  headline,
  standfirst,
  byline,
  readingTime,
  dropCap = true,
  className,
  children,
  ...props
}: DropCapArticleProps) {
  return (
    <article className={cn("max-w-[66ch] text-[var(--folio-fg)]", className)} {...props}>
      {kicker && (
        <div className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold mb-2">
          {kicker}
        </div>
      )}
      <h2 className="folio-font-display text-2xl sm:text-4xl font-bold leading-[1.15] tracking-tight text-[var(--folio-fg)]">
        {headline}
      </h2>
      {standfirst && (
        <p className="folio-font-serif text-base sm:text-lg leading-relaxed text-[var(--folio-muted)] mt-3">
          {standfirst}
        </p>
      )}
      {(byline || readingTime) && (
        <div className="flex flex-wrap items-center gap-3 mt-4 pb-4 mb-5 border-b border-[var(--folio-rule)] folio-font-mono text-xs text-[var(--folio-muted)]">
          {byline && <span>{byline}</span>}
          {byline && readingTime && <span aria-hidden="true">·</span>}
          {readingTime && <span>{readingTime}</span>}
        </div>
      )}
      <div
        className={cn(
          "folio-font-serif text-[16px] leading-[1.82] space-y-4 [&>p:first-of-type]:mt-0",
          dropCap && "[&>p:first-of-type]:folio-drop-cap",
        )}
      >
        {children}
      </div>
    </article>
  );
}

export function PullQuote({
  quote,
  attribution,
  className,
}: {
  quote: string;
  attribution?: string;
  className?: string;
}) {
  return (
    <blockquote
      className={cn(
        "my-6 py-4 px-5 border-y-2 border-[var(--folio-border)] bg-[var(--folio-surface-alt)]/45",
        className,
      )}
    >
      <p className="folio-font-display italic text-xl sm:text-2xl leading-snug text-[var(--folio-fg)]">
        “{quote}”
      </p>
      {attribution && (
        <footer className="folio-font-mono text-xs uppercase tracking-wider text-[var(--folio-muted)] mt-2.5">
          — {attribution}
        </footer>
      )}
    </blockquote>
  );
}

export function Colophon({
  title = "Colophon",
  entries,
  className,
}: {
  title?: string;
  entries: readonly { label: string; value: string }[];
  className?: string;
}) {
  return (
    <aside
      className={cn(
        "folio-sheet p-5 text-xs space-y-3 border-t-2 border-t-[var(--folio-border)]",
        className,
      )}
    >
      <div className="folio-font-mono uppercase tracking-[0.14em] font-semibold text-[var(--folio-accent)]">
        ✦ {title}
      </div>
      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
        {entries.map((entry) => (
          <div key={entry.label} className="flex flex-col border-b border-[var(--folio-rule)] pb-1.5">
            <dt className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
              {entry.label}
            </dt>
            <dd className="text-[var(--folio-fg)] font-medium mt-0.5">{entry.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
