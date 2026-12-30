/**
 * @registry
 * name="print-preview"
 * type="block"
 * title="Print Preview"
 * description="Interactive press proof and print-sheet previewer with paper stock format selector, crop marks, bleed guides, grayscale proof toggle, and print trigger."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export type PrintPaperSize = "A4" | "A5" | "Letter" | "Broadsheet";

export interface PrintPreviewProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  defaultPaperSize?: PrintPaperSize;
  defaultCropMarks?: boolean;
  defaultBleedGuide?: boolean;
  defaultGrayscale?: boolean;
  bleedMm?: number;
  printLabel?: string;
  onPrint?: () => void;
  children: React.ReactNode;
}

const PAPER_DIMS: Record<PrintPaperSize, { mm: string; maxWidth: string }> = {
  A5: { mm: "148 × 210 mm", maxWidth: "max-w-md" },
  A4: { mm: "210 × 297 mm", maxWidth: "max-w-xl" },
  Letter: { mm: "216 × 279 mm", maxWidth: "max-w-xl" },
  Broadsheet: { mm: "375 × 597 mm", maxWidth: "max-w-3xl" },
};

export function PrintPreview({
  title = "Press Proof",
  defaultPaperSize = "A4",
  defaultCropMarks = true,
  defaultBleedGuide = false,
  defaultGrayscale = false,
  bleedMm = 3,
  printLabel = "Print proof",
  onPrint,
  children,
  className,
  ...props
}: PrintPreviewProps) {
  const [paperSize, setPaperSize] = React.useState<PrintPaperSize>(defaultPaperSize);
  const [cropMarks, setCropMarks] = React.useState(defaultCropMarks);
  const [bleedGuide, setBleedGuide] = React.useState(defaultBleedGuide);
  const [grayscale, setGrayscale] = React.useState(defaultGrayscale);

  const handlePrint = () => {
    if (onPrint) {
      onPrint();
      return;
    }
    if (typeof window !== "undefined" && typeof window.print === "function") {
      window.print();
    }
  };

  return (
    <div
      className={cn(
        "border border-[var(--folio-rule)] rounded-[var(--folio-radius)] bg-[var(--folio-surface-alt)]/55 overflow-hidden min-w-0",
        className,
      )}
      {...props}
    >
      {/* Toolbar */}
      <div className="px-4 py-2.5 border-b border-[var(--folio-rule)] bg-[var(--folio-surface)] flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="folio-font-mono text-xs font-semibold text-[var(--folio-fg)]">
            {title}
          </span>
          <span className="folio-font-mono folio-num text-[11px] text-[var(--folio-muted)]">
            {PAPER_DIMS[paperSize].mm} · {bleedMm}mm bleed
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(["A5", "A4", "Letter", "Broadsheet"] as const).map((sz) => (
            <button
              key={sz}
              type="button"
              aria-pressed={paperSize === sz}
              onClick={() => setPaperSize(sz)}
              className={cn(
                "folio-focus folio-font-mono text-[11px] px-2 py-1 border rounded-[var(--folio-radius-inner)] cursor-pointer transition-colors",
                paperSize === sz
                  ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                  : "bg-[var(--folio-surface)] text-[var(--folio-muted)] border-[var(--folio-rule)] hover:text-[var(--folio-fg)]",
              )}
            >
              {sz}
            </button>
          ))}

          <button
            type="button"
            aria-pressed={cropMarks}
            onClick={() => setCropMarks((v) => !v)}
            className={cn(
              "folio-focus folio-font-mono text-[11px] px-2 py-1 border rounded-[var(--folio-radius-inner)] cursor-pointer",
              cropMarks
                ? "bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border-[var(--folio-border)] font-semibold"
                : "bg-[var(--folio-surface)] text-[var(--folio-muted)] border-[var(--folio-rule)]",
            )}
          >
            ⊕ Crop
          </button>

          <button
            type="button"
            aria-pressed={bleedGuide}
            onClick={() => setBleedGuide((v) => !v)}
            className={cn(
              "folio-focus folio-font-mono text-[11px] px-2 py-1 border rounded-[var(--folio-radius-inner)] cursor-pointer",
              bleedGuide
                ? "bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border-[var(--folio-border)] font-semibold"
                : "bg-[var(--folio-surface)] text-[var(--folio-muted)] border-[var(--folio-rule)]",
            )}
          >
            Bleed
          </button>

          <button
            type="button"
            aria-pressed={grayscale}
            onClick={() => setGrayscale((v) => !v)}
            className={cn(
              "folio-focus folio-font-mono text-[11px] px-2 py-1 border rounded-[var(--folio-radius-inner)] cursor-pointer",
              grayscale
                ? "bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border-[var(--folio-border)] font-semibold"
                : "bg-[var(--folio-surface)] text-[var(--folio-muted)] border-[var(--folio-rule)]",
            )}
          >
            B&amp;W
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="folio-focus folio-font-mono text-[11px] px-2.5 py-1 border border-[var(--folio-border)] rounded-[var(--folio-radius-inner)] bg-[var(--folio-fg)] text-[var(--folio-surface)] font-semibold cursor-pointer"
          >
            {printLabel}
          </button>
        </div>
      </div>

      {/* Proof Stage */}
      <div className="p-4 sm:p-6 flex justify-center">
        <div
          className={cn(
            "relative w-full transition-[max-width] duration-200",
            PAPER_DIMS[paperSize].maxWidth,
            cropMarks && "p-4 sm:p-5",
          )}
        >
          {cropMarks && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <span className="absolute top-0 left-4 h-3 w-px bg-[var(--folio-muted)]" />
              <span className="absolute top-4 left-0 w-3 h-px bg-[var(--folio-muted)]" />
              <span className="absolute top-0 right-4 h-3 w-px bg-[var(--folio-muted)]" />
              <span className="absolute top-4 right-0 w-3 h-px bg-[var(--folio-muted)]" />
              <span className="absolute bottom-0 left-4 h-3 w-px bg-[var(--folio-muted)]" />
              <span className="absolute bottom-4 left-0 w-3 h-px bg-[var(--folio-muted)]" />
              <span className="absolute bottom-0 right-4 h-3 w-px bg-[var(--folio-muted)]" />
              <span className="absolute bottom-4 right-0 w-3 h-px bg-[var(--folio-muted)]" />
            </div>
          )}

          <div
            className={cn(
              "relative bg-[var(--folio-surface)] border border-[var(--folio-border)] p-5 sm:p-6 min-w-0",
              grayscale && "grayscale",
            )}
          >
            {bleedGuide && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 border border-dashed border-[var(--folio-accent)]/60"
              />
            )}
            <div className="relative z-10">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
