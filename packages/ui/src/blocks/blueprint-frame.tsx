/**
 * @registry
 * name="blueprint-frame"
 * type="block"
 * title="Blueprint Frame & Title Block"
 * description="Architectural cyanotype drafting frame with corner crop marks and engineering title block."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface BlueprintFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  drawingNo?: string;
  title: string;
  scale?: string;
  revision?: string;
  architect?: string;
  dimensions?: string;
  datumLabel?: string;
  showReticle?: boolean;
}

export function BlueprintFrame({
  drawingNo = "DWG-042",
  title,
  scale = "1:20",
  revision = "REV. B",
  architect = "FOLIO ATELIER",
  dimensions = "GRID 16/80PX",
  datumLabel = "DATUM A1—D4",
  showReticle = true,
  className,
  children,
  ...props
}: BlueprintFrameProps) {
  return (
    <div
      className={cn(
        "folio-frame folio-sheet relative p-4 sm:p-6 border-2 border-[var(--folio-border)]",
        className,
      )}
      {...props}
    >
      {/* Technical Crop Corners */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 left-1.5 h-3 w-3 border-t-2 border-l-2 border-[var(--folio-accent)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 right-1.5 h-3 w-3 border-t-2 border-r-2 border-[var(--folio-accent)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 left-1.5 h-3 w-3 border-b-2 border-l-2 border-[var(--folio-accent)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 right-1.5 h-3 w-3 border-b-2 border-r-2 border-[var(--folio-accent)]"
      />

      {/* Inner Dotted Coordinate Frame + Midpoint Reticle Ticks */}
      {showReticle && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 border border-dashed border-[var(--folio-rule)]"
        />
      )}

      {/* Coordinate Margin Header with Axis Witness Ticks */}
      <div className="relative flex flex-wrap items-center justify-between gap-2 folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-muted)] pb-2.5 mb-4 border-b border-[var(--folio-rule)]">
        <span className="inline-flex items-center gap-1.5">
          {showReticle && (
            <span aria-hidden="true" className="text-[var(--folio-accent)] font-bold">
              ⊕
            </span>
          )}
          <span>{datumLabel}</span>
        </span>
        <span className="hidden sm:inline-flex items-center gap-3 text-[var(--folio-muted)]/85">
          <span>A</span>
          <span>·</span>
          <span>B</span>
          <span>·</span>
          <span>C</span>
          <span>·</span>
          <span>D</span>
        </span>
        <span className="tabular-nums">
          {drawingNo} · {revision}
        </span>
      </div>

      <div className="relative">{children}</div>

      {/* Engineering Title Block */}
      <div className="relative mt-5 pt-3 border-t-2 border-[var(--folio-border)] grid grid-cols-2 sm:grid-cols-4 gap-3 folio-font-mono text-[11px]">
        <div className="col-span-2">
          <div className="text-[11px] uppercase tracking-widest text-[var(--folio-muted)]">
            SHEET TITLE
          </div>
          <div className="font-semibold text-[var(--folio-fg)] mt-0.5">{title}</div>
        </div>
        <div>
          <div className="text-[11px] uppercase tracking-widest text-[var(--folio-muted)]">
            SCALE / SPEC
          </div>
          <div className="font-semibold text-[var(--folio-fg)] mt-0.5 tabular-nums">
            {scale} · {dimensions}
          </div>
        </div>
        <div>
          <div className="text-[11px] uppercase tracking-widest text-[var(--folio-muted)]">
            DRAWN BY
          </div>
          <div className="font-semibold text-[var(--folio-fg)] mt-0.5">{architect}</div>
        </div>
      </div>
    </div>
  );
}
