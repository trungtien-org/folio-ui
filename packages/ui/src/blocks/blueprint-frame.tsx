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
}

export function BlueprintFrame({
  drawingNo = "DWG-042",
  title,
  scale = "1:20",
  revision = "REV. B",
  architect = "FOLIO ATELIER",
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

      {/* Coordinate Margin Header */}
      <div className="flex items-center justify-between folio-font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--folio-muted)] pb-3 mb-4 border-b border-[var(--folio-rule)]">
        <span>GRID A1 — D4</span>
        <span>{drawingNo}</span>
        <span>{revision}</span>
      </div>

      <div>{children}</div>

      {/* Engineering Title Block */}
      <div className="mt-5 pt-3 border-t-2 border-[var(--folio-border)] grid grid-cols-2 sm:grid-cols-4 gap-3 folio-font-mono text-[11px]">
        <div className="col-span-2">
          <div className="text-[11px] uppercase tracking-widest text-[var(--folio-muted)]">
            SHEET TITLE
          </div>
          <div className="font-semibold text-[var(--folio-fg)] mt-0.5">{title}</div>
        </div>
        <div>
          <div className="text-[11px] uppercase tracking-widest text-[var(--folio-muted)]">
            SCALE
          </div>
          <div className="font-semibold text-[var(--folio-fg)] mt-0.5">{scale}</div>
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
