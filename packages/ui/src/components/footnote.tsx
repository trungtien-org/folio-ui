/**
 * @registry
 * name="footnote"
 * type="ui"
 * title="Footnote"
 * description="Accessible editorial footnote reference markers with inline disclosure preview and bidirectional endnote list."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface FootnoteEntry {
  id: string;
  number: number;
  text: React.ReactNode;
  source?: string;
}

export interface FootnoteRefProps {
  id: string;
  number: number;
  preview?: React.ReactNode;
  label?: string;
  className?: string;
}

export function FootnoteRef({
  id,
  number,
  preview,
  label,
  className,
}: FootnoteRefProps) {
  const [open, setOpen] = React.useState(false);
  const previewId = React.useId();

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (!preview) {
    return (
      <sup className={cn("ml-0.5", className)}>
        <a
          id={`fnref-${id}`}
          href={`#fn-${id}`}
          aria-label={label ?? `Footnote ${number}`}
          className="folio-focus folio-font-mono folio-num inline-flex items-center leading-none text-[11px] font-semibold text-[var(--folio-accent)] hover:underline no-underline px-0.5 py-0.5"
        >
          [{number}]
        </a>
      </sup>
    );
  }

  return (
    <span className={cn("relative inline", className)}>
      <sup className="ml-0.5">
        <button
          id={`fnref-${id}`}
          type="button"
          aria-expanded={open}
          aria-controls={previewId}
          aria-label={label ?? `Footnote ${number}`}
          onClick={() => setOpen((v) => !v)}
          className="folio-focus folio-font-mono folio-num inline-flex items-center leading-none text-[11px] font-semibold text-[var(--folio-accent)] hover:underline bg-transparent border-0 px-0.5 py-0.5 cursor-pointer"
        >
          [{number}]
        </button>
      </sup>

      {open && (
        <span
          id={previewId}
          role="note"
          className="block my-2 px-3 py-2 border-l-2 border-[var(--folio-accent)] bg-[var(--folio-surface-alt)]/80 text-xs folio-font-sans leading-relaxed text-[var(--folio-fg)]"
        >
          <span className="folio-font-mono folio-num font-semibold text-[var(--folio-accent)] mr-1.5">
            {number}.
          </span>
          <span>{preview}</span>{" "}
          <a
            href={`#fn-${id}`}
            onClick={() => setOpen(false)}
            className="folio-focus folio-font-mono text-[11px] text-[var(--folio-accent)] hover:underline ml-1"
          >
            ↓
          </a>
        </span>
      )}
    </span>
  );
}

export interface FootnoteListProps extends React.HTMLAttributes<HTMLElement> {
  title?: string;
  entries: readonly FootnoteEntry[];
  backLabel?: string;
}

export function FootnoteList({
  title = "Footnotes",
  entries,
  backLabel = "Back to text",
  className,
  ...props
}: FootnoteListProps) {
  return (
    <section
      aria-label={title}
      className={cn(
        "pt-4 border-t border-[var(--folio-rule)] space-y-2.5",
        className,
      )}
      {...props}
    >
      <h3 className="folio-font-mono text-[11px] uppercase tracking-[0.14em] font-semibold text-[var(--folio-muted)]">
        {title}
      </h3>
      <ol className="space-y-2 text-xs leading-relaxed text-[var(--folio-muted)] list-none pl-0 m-0">
        {entries.map((entry) => (
          <li
            key={entry.id}
            id={`fn-${entry.id}`}
            className="flex items-baseline gap-2.5 scroll-mt-24"
          >
            <span className="folio-font-mono folio-num font-semibold text-[var(--folio-accent)] shrink-0">
              {entry.number}.
            </span>
            <div className="min-w-0 flex-1">
              <span className="text-[var(--folio-fg)]">{entry.text}</span>
              {entry.source && (
                <span className="italic text-[var(--folio-muted)]"> — {entry.source}</span>
              )}{" "}
              <a
                href={`#fnref-${entry.id}`}
                aria-label={`${backLabel} ${entry.number}`}
                className="folio-focus folio-font-mono text-[11px] text-[var(--folio-accent)] hover:underline no-underline ml-1"
              >
                ↩
              </a>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
