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

function jumpAndFocus(targetId: string) {
  if (typeof document === "undefined") return;
  const el = document.getElementById(targetId);
  if (el) {
    const reduceMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (typeof el.scrollIntoView === "function") {
      el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    }
    el.focus({ preventScroll: true });
  }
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
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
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
          onClick={(e) => {
            e.preventDefault();
            window.requestAnimationFrame(() => jumpAndFocus(`fn-${id}`));
          }}
          className="folio-focus folio-font-mono folio-num inline-flex items-center leading-none text-[11px] font-semibold text-[var(--folio-accent)] hover:underline no-underline px-0.5 py-0.5 scroll-mt-28"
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
          ref={triggerRef}
          id={`fnref-${id}`}
          type="button"
          aria-expanded={open}
          aria-controls={previewId}
          aria-label={label ?? `Footnote ${number}`}
          onClick={() => setOpen((v) => !v)}
          className="folio-focus folio-font-mono folio-num inline-flex items-center leading-none text-[11px] font-semibold text-[var(--folio-accent)] hover:underline bg-transparent border-0 px-0.5 py-0.5 cursor-pointer scroll-mt-28"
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
            aria-label={`Jump to footnote ${number}`}
            onClick={(e) => {
              e.preventDefault();
              setOpen(false);
              window.requestAnimationFrame(() => jumpAndFocus(`fn-${id}`));
            }}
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
            tabIndex={-1}
            className="folio-focus flex items-baseline gap-2.5 scroll-mt-28 rounded-[var(--folio-radius-inner)]"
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
                onClick={(e) => {
                  e.preventDefault();
                  window.requestAnimationFrame(() => jumpAndFocus(`fnref-${entry.id}`));
                }}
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
