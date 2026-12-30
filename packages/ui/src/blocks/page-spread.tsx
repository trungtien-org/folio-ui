/**
 * @registry
 * name="page-spread"
 * type="block"
 * title="Page Spread"
 * description="Two-page open magazine and book spread with verso/recto running headers, center binding gutter, and folio page numbers."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface PageSpreadProps extends React.HTMLAttributes<HTMLDivElement> {
  versoHeader?: string;
  rectoHeader?: string;
  versoPage?: string | number;
  rectoPage?: string | number;
  verso: React.ReactNode;
  recto: React.ReactNode;
  gutter?: "hairline" | "binding";
}

export function PageSpread({
  versoHeader,
  rectoHeader,
  versoPage = "04",
  rectoPage = "05",
  verso,
  recto,
  gutter = "binding",
  className,
  ...props
}: PageSpreadProps) {
  return (
    <div
      className={cn(
        "folio-sheet overflow-hidden grid grid-cols-1 md:grid-cols-2 min-w-0",
        className,
      )}
      {...props}
    >
      {/* Left Page (Verso) */}
      <section
        aria-label={versoHeader ? `Verso: ${versoHeader}` : "Left page"}
        className={cn(
          "p-5 sm:p-7 flex flex-col justify-between gap-5 min-w-0 relative border-b md:border-b-0 md:border-r border-[var(--folio-rule)]",
          gutter === "binding" &&
            "md:bg-[linear-gradient(to_left,rgba(0,0,0,0.06)_0%,transparent_24px)]",
        )}
      >
        {versoHeader && (
          <div className="flex items-center justify-between pb-2 border-b border-[var(--folio-rule)] folio-font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--folio-muted)]">
            <span className="folio-num">{versoPage}</span>
            <span className="truncate">{versoHeader}</span>
          </div>
        )}
        <div className="flex-1 min-w-0">{verso}</div>
        <div className="pt-2 border-t border-[var(--folio-rule)] flex items-center justify-between folio-font-mono text-[11px] text-[var(--folio-muted)]">
          <span className="folio-num font-semibold">{versoPage}</span>
          <span className="uppercase tracking-[0.1em]">VERSO</span>
        </div>
      </section>

      {/* Right Page (Recto) */}
      <section
        aria-label={rectoHeader ? `Recto: ${rectoHeader}` : "Right page"}
        className={cn(
          "p-5 sm:p-7 flex flex-col justify-between gap-5 min-w-0 relative",
          gutter === "binding" &&
            "md:bg-[linear-gradient(to_right,rgba(0,0,0,0.06)_0%,transparent_24px)]",
        )}
      >
        {rectoHeader && (
          <div className="flex items-center justify-between pb-2 border-b border-[var(--folio-rule)] folio-font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--folio-muted)]">
            <span className="truncate">{rectoHeader}</span>
            <span className="folio-num">{rectoPage}</span>
          </div>
        )}
        <div className="flex-1 min-w-0">{recto}</div>
        <div className="pt-2 border-t border-[var(--folio-rule)] flex items-center justify-between folio-font-mono text-[11px] text-[var(--folio-muted)]">
          <span className="uppercase tracking-[0.1em]">RECTO</span>
          <span className="folio-num font-semibold">{rectoPage}</span>
        </div>
      </section>
    </div>
  );
}
