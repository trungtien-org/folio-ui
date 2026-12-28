/**
 * @registry
 * name="margin-note"
 * type="block"
 * title="Margin Note (Tufte Sidenote)"
 * description="Edward Tufte-inspired sidenote anchored in the desktop margin with graceful inline disclosure on mobile."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface MarginNoteProps {
  number?: string | number;
  label?: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Place inside a paragraph within a layout that reserves right margin space
 * on xl+ screens (e.g. `xl:pr-72 relative`), or standalone with `MarginNoteLayout`.
 */
export function MarginNote({ number, label = "Note", children, className }: MarginNoteProps) {
  const [openMobile, setOpenMobile] = React.useState(false);
  const { playSound } = useFolio();
  const id = React.useId();

  return (
    <span className={cn("inline", className)}>
      <button
        type="button"
        aria-expanded={openMobile}
        aria-controls={id}
        onClick={() => {
          playSound("pencil-tick", 0.2);
          setOpenMobile((v) => !v);
        }}
        className="folio-focus inline-flex items-center justify-center align-super text-[11px] folio-font-mono font-semibold text-[var(--folio-accent)] hover:underline px-0.5 cursor-pointer"
        title={label}
      >
        {number !== undefined ? `[${number}]` : "⊕"}
      </button>

      {/* Desktop true margin sidenote + mobile collapsible block */}
      <span
        id={id}
        role="note"
        className={cn(
          "folio-font-sans text-xs leading-relaxed text-[var(--folio-muted)] border-l-2 border-[var(--folio-accent)]/60 pl-3 py-0.5",
          "xl:float-right xl:clear-right xl:-mr-64 xl:w-56 xl:block xl:my-0.5 xl:bg-transparent",
          openMobile
            ? "block my-2.5 bg-[var(--folio-surface-alt)]/70 pr-3 py-2 rounded-r-[var(--folio-radius-sm)]"
            : "hidden",
        )}
      >
        {number !== undefined && (
          <strong className="folio-font-mono text-[var(--folio-accent)] mr-1.5">
            {number}.
          </strong>
        )}
        {children}
      </span>
    </span>
  );
}

export function MarginNoteContainer({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("relative xl:pr-68", className)}>{children}</div>;
}
