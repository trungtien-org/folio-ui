/**
 * @registry
 * name="editorial-404"
 * type="block"
 * title="Editorial 404"
 * description="Interactive 'Missing Folio Page' 404 specimen with torn-sheet styling, archive drawer flip, and interactive missing-page rubber stamp."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface Editorial404Props {
  folioCode?: string;
  headline?: string;
  message?: string;
  clues?: readonly string[];
  stampLabel?: string;
  stampedLabel?: string;
  flipLabel?: string;
  returnLabel?: string;
  onReturnHome?: () => void;
  className?: string;
}

const ARCHIVE_CLUES = [
  "Checked Bindery Drawer B-12: only loose Risograph test sheets found.",
  "Checked Microfilm Cabinet #04: page 404 was torn out before binding.",
  "Checked Librarian Ledger: try returning to the Press Front masthead.",
];

export function Editorial404({
  folioCode = "FOLIO NO. 404 · MISSING LEAF",
  headline = "This page was detached from the archive.",
  message = "The requested leaf could not be located in the press ledger. Stamp an errata slip or return to the front edition.",
  clues = ARCHIVE_CLUES,
  stampLabel = "Stamp Errata Slip",
  stampedLabel = "ERRATA FILED · ARCHIVE DESK NOTIFIED",
  flipLabel = "Flip Archive Drawer ↻",
  returnLabel = "Return to Front Page →",
  onReturnHome,
  className,
}: Editorial404Props) {
  const { playSound } = useFolio();
  const [stamped, setStamped] = React.useState(false);
  const [clueIdx, setClueIdx] = React.useState(0);

  return (
    <div
      className={cn(
        "folio-sheet relative p-6 sm:p-8 overflow-hidden border-dashed border-2 text-center space-y-5",
        className,
      )}
    >
      {/* Dog-ear folded corner illusion */}
      <span
        aria-hidden="true"
        className="absolute top-0 right-0 h-10 w-10 border-b border-l border-[var(--folio-border)] bg-[var(--folio-surface-alt)]"
      />

      <div className="space-y-2 max-w-lg mx-auto">
        <span className="folio-font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--folio-accent)] font-bold">
          {folioCode}
        </span>

        <div className="folio-font-display text-6xl sm:text-7xl font-bold tracking-tight text-[var(--folio-fg)] leading-none">
          404
        </div>

        <h3 className="folio-font-display text-xl sm:text-2xl font-bold text-[var(--folio-fg)]">
          {headline}
        </h3>
        <p className="folio-font-serif text-sm text-[var(--folio-muted)] leading-relaxed">
          {message}
        </p>
      </div>

      {stamped && (
        <div className="flex justify-center">
          <span className="folio-animate-stamp folio-font-mono text-xs font-bold uppercase tracking-[0.18em] px-3 py-1 border-2 border-dashed border-[var(--folio-danger)] text-[var(--folio-danger)] rounded-[2px]">
            {stampedLabel}
          </span>
        </div>
      )}

      <div className="folio-inset max-w-md mx-auto px-3.5 py-2.5 folio-font-mono text-[11px] text-[var(--folio-muted)]">
        {clues[clueIdx % clues.length]}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={() => {
            playSound("stamp-thud", 0.45);
            setStamped(true);
          }}
          className="folio-focus folio-press px-4 py-2 text-xs font-semibold bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] cursor-pointer"
        >
          {stampLabel}
        </button>

        <button
          type="button"
          onClick={() => {
            playSound("page-turn", 0.25);
            setClueIdx((i) => (i + 1) % clues.length);
          }}
          className="folio-focus folio-press px-4 py-2 text-xs font-medium bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] cursor-pointer"
        >
          {flipLabel}
        </button>

        {onReturnHome && (
          <button
            type="button"
            onClick={onReturnHome}
            className="folio-focus px-4 py-2 text-xs folio-font-mono underline underline-offset-4 text-[var(--folio-fg)] hover:text-[var(--folio-accent)] cursor-pointer"
          >
            {returnLabel}
          </button>
        )}
      </div>
    </div>
  );
}
