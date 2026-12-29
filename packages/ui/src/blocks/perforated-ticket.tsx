/**
 * @registry
 * name="perforated-ticket"
 * type="block"
 * title="Perforated Ticket"
 * description="Tactile event or press admission ticket with semicircular punch notches and interactive tear-off stub."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface PerforatedTicketProps {
  edition?: string;
  title: string;
  subtitle?: string;
  date?: string;
  seat?: string;
  serial?: string;
  price?: string;
  tearLabel?: string;
  reattachLabel?: string;
  torn?: boolean;
  onTearChange?: (torn: boolean) => void;
  className?: string;
}

export function PerforatedTicket({
  edition = "FOLIO PRESS · ADMIT ONE",
  title,
  subtitle,
  date = "OCT 28 · 19:30",
  seat = "ROW B · SEAT 04",
  serial = "NO. 0419",
  price = "$18",
  tearLabel = "Tear stub",
  reattachLabel = "Re-attach",
  torn: controlledTorn,
  onTearChange,
  className,
}: PerforatedTicketProps) {
  const { playSound } = useFolio();
  const [internalTorn, setInternalTorn] = React.useState(false);
  const isTorn = controlledTorn ?? internalTorn;

  const toggleTear = () => {
    const next = !isTorn;
    playSound(next ? "paper-tear" : "page-turn", 0.42);
    if (controlledTorn === undefined) setInternalTorn(next);
    onTearChange?.(next);
  };

  return (
    <div className={cn("inline-flex flex-col sm:flex-row items-stretch max-w-full", className)}>
      {/* Main Ticket Body */}
      <div className="folio-sheet relative flex-1 min-w-[240px] p-5 sm:pr-7 flex flex-col justify-between gap-4 border-r sm:border-r-0">
        <div className="flex items-center justify-between gap-3">
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            {edition}
          </span>
          <span className="folio-font-mono text-[11px] text-[var(--folio-muted)]">{serial}</span>
        </div>

        <div>
          <h4 className="folio-font-display text-xl font-bold leading-snug text-[var(--folio-fg)]">
            {title}
          </h4>
          {subtitle && (
            <p className="text-xs text-[var(--folio-muted)] mt-1 leading-relaxed">{subtitle}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--folio-rule)] folio-font-mono text-[11px] text-[var(--folio-fg)]">
          <span>{date}</span>
          <span className="text-[var(--folio-muted)]">{seat}</span>
        </div>
      </div>

      {/* Perforated Seam + Stub */}
      <div
        className={cn(
          "folio-sheet relative sm:w-40 p-4 flex flex-row sm:flex-col items-center justify-between gap-3 border-t-2 sm:border-t border-t-dashed sm:border-l-2 sm:border-l-dashed transition-[transform,box-shadow,border-color,background-color,color] duration-300 origin-top-left",
          isTorn && "sm:translate-x-4 sm:rotate-[5deg] translate-y-2 opacity-90",
        )}
      >
        {/* Semicircular punch notches */}
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full bg-[var(--folio-bg)] border border-[var(--folio-border)]"
        />
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -left-2.5 -bottom-2.5 h-5 w-5 rounded-full bg-[var(--folio-bg)] border border-[var(--folio-border)]"
        />

        <div className="text-left sm:text-center">
          <div className="folio-font-mono text-[11px] uppercase tracking-widest text-[var(--folio-muted)]">
            STUB
          </div>
          <div className="folio-font-display text-2xl font-bold text-[var(--folio-accent)]">
            {price}
          </div>
          <div className="folio-font-mono text-[11px] text-[var(--folio-muted)]">{serial}</div>
        </div>

        <button
          type="button"
          onClick={toggleTear}
          aria-pressed={isTorn}
          className="folio-focus folio-press folio-font-mono text-[11px] uppercase tracking-wider px-2.5 py-1.5 border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] hover:bg-[var(--folio-accent)] hover:text-[var(--folio-accent-fg)] cursor-pointer whitespace-nowrap"
        >
          {isTorn ? reattachLabel : `✂ ${tearLabel}`}
        </button>
      </div>
    </div>
  );
}
