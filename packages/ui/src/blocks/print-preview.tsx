/**
 * @registry
 * name="print-preview"
 * type="block"
 * title="Print Preview"
 * description="Isolated browser print-proof previewer with true paper aspect ratios (A5/A4/Letter/Broadsheet), outer bleed vs. inner safe-area guides in mm, trim crop marks, grayscale check, and scoped @page printing."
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
  /** Outer bleed beyond trim edge in millimeters (e.g. 0, 3, 6). */
  bleedMm?: number;
  /** Inner safe-area margin inside trim edge in millimeters (default 8mm). */
  safeAreaMm?: number;
  printLabel?: string;
  browserNote?: string;
  /** Custom print handler. When omitted, isolates and prints only this proof sheet via scoped @page rules. */
  onPrint?: () => void;
  children: React.ReactNode;
}

interface PaperSpec {
  widthMm: number;
  heightMm: number;
  previewMaxPx: number;
}

const PAPER_SPECS: Record<PrintPaperSize, PaperSpec> = {
  A5: { widthMm: 148, heightMm: 210, previewMaxPx: 320 },
  A4: { widthMm: 210, heightMm: 297, previewMaxPx: 390 },
  Letter: { widthMm: 216, heightMm: 279, previewMaxPx: 400 },
  Broadsheet: { widthMm: 375, heightMm: 597, previewMaxPx: 460 },
};

const BLEED_PRESETS = [0, 3, 6] as const;

const PORTAL_ATTR = "data-folio-print-portal";
const STYLE_ATTR = "data-folio-print-style";

function cleanupExistingPrintPortal() {
  if (typeof document === "undefined") return;
  document.querySelectorAll(`[${PORTAL_ATTR}="true"]`).forEach((el) => el.remove());
  document.querySelectorAll(`[${STYLE_ATTR}="true"]`).forEach((el) => el.remove());
}

export function PrintPreview({
  title = "Press Proof",
  defaultPaperSize = "A4",
  defaultCropMarks = true,
  defaultBleedGuide = true,
  defaultGrayscale = false,
  bleedMm = 3,
  safeAreaMm = 8,
  printLabel = "Print proof",
  browserNote = "Browser CSS @page proof (RGB / grayscale). Set Margins: None & enable Background graphics in the print dialog; not CMYK or PDF/X-4 separation.",
  onPrint,
  children,
  className,
  ...props
}: PrintPreviewProps) {
  const [paperSize, setPaperSize] = React.useState<PrintPaperSize>(defaultPaperSize);
  const [cropMarks, setCropMarks] = React.useState(defaultCropMarks);
  const [bleedGuide, setBleedGuide] = React.useState(defaultBleedGuide);
  const [grayscale, setGrayscale] = React.useState(defaultGrayscale);
  const [activeBleedMm, setActiveBleedMm] = React.useState<number>(Math.max(0, bleedMm));

  const contentRef = React.useRef<HTMLDivElement | null>(null);
  const cleanupRef = React.useRef<(() => void) | null>(null);

  React.useEffect(() => {
    setActiveBleedMm(Math.max(0, bleedMm));
  }, [bleedMm]);

  React.useEffect(() => {
    return () => {
      cleanupRef.current?.();
      cleanupRef.current = null;
    };
  }, []);

  const spec = PAPER_SPECS[paperSize];
  const safeMm = Math.max(0, safeAreaMm);
  const totalWidthMm = spec.widthMm + activeBleedMm * 2;
  const totalHeightMm = spec.heightMm + activeBleedMm * 2;

  // Proportional percentages for accurate screen geometry
  const bleedXPct = totalWidthMm > 0 ? (activeBleedMm / totalWidthMm) * 100 : 0;
  const bleedYPct = totalHeightMm > 0 ? (activeBleedMm / totalHeightMm) * 100 : 0;
  const safeXPct = spec.widthMm > 0 ? (safeMm / spec.widthMm) * 100 : 0;
  const safeYPct = spec.heightMm > 0 ? (safeMm / spec.heightMm) * 100 : 0;

  const printIsolated = React.useCallback(() => {
    if (typeof window === "undefined" || typeof document === "undefined") return;
    const sourceNode = contentRef.current;
    if (!sourceNode) return;

    cleanupRef.current?.();
    cleanupExistingPrintPortal();

    const themeHost =
      sourceNode.closest<HTMLElement>("[data-folio-theme]") ?? document.documentElement;

    const portal = document.createElement("div");
    portal.setAttribute(PORTAL_ATTR, "true");
    portal.setAttribute("data-folio-print-paper", paperSize);
    portal.setAttribute("data-folio-print-bleed-mm", String(activeBleedMm));
    portal.setAttribute("data-folio-print-grayscale", grayscale ? "true" : "false");

    for (const attr of [
      "data-folio-theme",
      "data-folio-mode",
      "data-folio-grain",
      "data-folio-bleed",
      "data-folio-reduced-motion",
    ]) {
      const val = themeHost.getAttribute(attr);
      if (val !== null) portal.setAttribute(attr, val);
    }

    const sheet = document.createElement("div");
    sheet.className = "folio-print-portal-sheet";

    const trimBox = document.createElement("div");
    trimBox.className = "folio-print-portal-trim";

    const safeBox = document.createElement("div");
    safeBox.className = "folio-print-portal-safe";

    const cloned = sourceNode.cloneNode(true) as HTMLElement;
    cloned.removeAttribute("id");
    safeBox.appendChild(cloned);
    trimBox.appendChild(safeBox);

    if (bleedGuide) {
      const safeOverlay = document.createElement("div");
      safeOverlay.className = "folio-print-portal-safe-guide";
      safeOverlay.setAttribute("aria-hidden", "true");
      trimBox.appendChild(safeOverlay);
    }

    sheet.appendChild(trimBox);

    if (cropMarks) {
      const marks = document.createElement("div");
      marks.className = "folio-print-portal-crops";
      marks.setAttribute("aria-hidden", "true");
      marks.innerHTML = [
        `<span class="cm cm-tl-v"></span><span class="cm cm-tl-h"></span>`,
        `<span class="cm cm-tr-v"></span><span class="cm cm-tr-h"></span>`,
        `<span class="cm cm-bl-v"></span><span class="cm cm-bl-h"></span>`,
        `<span class="cm cm-br-v"></span><span class="cm cm-br-h"></span>`,
      ].join("");
      sheet.appendChild(marks);
    }

    portal.appendChild(sheet);

    const styleEl = document.createElement("style");
    styleEl.setAttribute(STYLE_ATTR, "true");
    styleEl.textContent = `
@page {
  size: ${totalWidthMm}mm ${totalHeightMm}mm;
  margin: 0;
}
@media screen {
  [${PORTAL_ATTR}="true"] {
    display: none !important;
  }
}
@media print {
  html, body {
    margin: 0 !important;
    padding: 0 !important;
    width: ${totalWidthMm}mm !important;
    height: ${totalHeightMm}mm !important;
    min-height: 0 !important;
    overflow: hidden !important;
    background: var(--folio-surface, #ffffff) !important;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  body > *:not([${PORTAL_ATTR}="true"]) {
    display: none !important;
  }
  [${PORTAL_ATTR}="true"] {
    display: block !important;
    position: fixed !important;
    inset: 0 !important;
    width: ${totalWidthMm}mm !important;
    height: ${totalHeightMm}mm !important;
    overflow: hidden !important;
    break-inside: avoid !important;
    page-break-inside: avoid !important;
    break-after: avoid !important;
    page-break-after: avoid !important;
    background-color: var(--folio-surface, #ffffff) !important;
    color: var(--folio-fg, #14100c) !important;
    ${grayscale ? "filter: grayscale(1) !important;" : ""}
  }
  [${PORTAL_ATTR}="true"] .folio-print-portal-sheet {
    position: relative !important;
    box-sizing: border-box !important;
    width: ${totalWidthMm}mm !important;
    height: ${totalHeightMm}mm !important;
    padding: ${activeBleedMm}mm !important;
    background-color: var(--folio-surface, #ffffff) !important;
    ${
      bleedGuide && activeBleedMm > 0
        ? "outline: 0.3mm dashed var(--folio-accent, #c41874) !important; outline-offset: -0.3mm !important;"
        : ""
    }
  }
  [${PORTAL_ATTR}="true"] .folio-print-portal-trim {
    position: relative !important;
    box-sizing: border-box !important;
    width: ${spec.widthMm}mm !important;
    height: ${spec.heightMm}mm !important;
    padding: ${safeMm}mm !important;
    overflow: hidden !important;
    ${
      bleedGuide
        ? "border: 0.25mm solid var(--folio-border, #3255a4) !important;"
        : ""
    }
  }
  [${PORTAL_ATTR}="true"] .folio-print-portal-safe {
    position: relative !important;
    box-sizing: border-box !important;
    z-index: 2 !important;
    width: 100% !important;
    height: 100% !important;
    padding: 2mm !important;
    overflow: hidden !important;
  }
  [${PORTAL_ATTR}="true"] .folio-print-portal-safe-guide {
    position: absolute !important;
    inset: ${safeMm}mm !important;
    border: 0.25mm dashed var(--folio-accent-2, #3255a4) !important;
    pointer-events: none !important;
    z-index: 3 !important;
  }
  [${PORTAL_ATTR}="true"] .folio-print-portal-crops {
    position: absolute !important;
    inset: 0 !important;
    pointer-events: none !important;
    z-index: 5 !important;
  }
  [${PORTAL_ATTR}="true"] .cm {
    position: absolute !important;
    background: var(--folio-fg, #14100c) !important;
  }
  [${PORTAL_ATTR}="true"] .cm-tl-v { left: ${activeBleedMm}mm; top: 0; width: 0.25mm; height: ${Math.max(3, activeBleedMm)}mm; }
  [${PORTAL_ATTR}="true"] .cm-tl-h { top: ${activeBleedMm}mm; left: 0; height: 0.25mm; width: ${Math.max(3, activeBleedMm)}mm; }
  [${PORTAL_ATTR}="true"] .cm-tr-v { right: ${activeBleedMm}mm; top: 0; width: 0.25mm; height: ${Math.max(3, activeBleedMm)}mm; }
  [${PORTAL_ATTR}="true"] .cm-tr-h { top: ${activeBleedMm}mm; right: 0; height: 0.25mm; width: ${Math.max(3, activeBleedMm)}mm; }
  [${PORTAL_ATTR}="true"] .cm-bl-v { left: ${activeBleedMm}mm; bottom: 0; width: 0.25mm; height: ${Math.max(3, activeBleedMm)}mm; }
  [${PORTAL_ATTR}="true"] .cm-bl-h { bottom: ${activeBleedMm}mm; left: 0; height: 0.25mm; width: ${Math.max(3, activeBleedMm)}mm; }
  [${PORTAL_ATTR}="true"] .cm-br-v { right: ${activeBleedMm}mm; bottom: 0; width: 0.25mm; height: ${Math.max(3, activeBleedMm)}mm; }
  [${PORTAL_ATTR}="true"] .cm-br-h { bottom: ${activeBleedMm}mm; right: 0; height: 0.25mm; width: ${Math.max(3, activeBleedMm)}mm; }
}
`;

    document.head.appendChild(styleEl);
    document.body.appendChild(portal);

    let cleaned = false;
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      window.removeEventListener("afterprint", cleanup);
      portal.remove();
      styleEl.remove();
      if (cleanupRef.current === cleanup) {
        cleanupRef.current = null;
      }
    };

    cleanupRef.current = cleanup;
    window.addEventListener("afterprint", cleanup, { once: true });

    try {
      if (typeof window.print === "function") {
        window.print();
      }
    } catch {
      cleanup();
    }
  }, [paperSize, activeBleedMm, safeMm, totalWidthMm, totalHeightMm, spec.widthMm, spec.heightMm, cropMarks, bleedGuide, grayscale]);

  const handlePrint = () => {
    if (onPrint) {
      onPrint();
      return;
    }
    printIsolated();
  };

  return (
    <div
      data-folio-print-preview="true"
      data-paper-size={paperSize}
      data-width-mm={spec.widthMm}
      data-height-mm={spec.heightMm}
      data-bleed-mm={activeBleedMm}
      data-safe-mm={safeMm}
      data-crop-marks={cropMarks ? "true" : "false"}
      data-bleed-guide={bleedGuide ? "true" : "false"}
      data-grayscale={grayscale ? "true" : "false"}
      className={cn(
        "border border-[var(--folio-rule)] rounded-[var(--folio-radius)] bg-[var(--folio-surface-alt)]/55 overflow-hidden min-w-0",
        className,
      )}
      {...props}
    >
      {/* Prepress Control Bar (never printed in isolated proof) */}
      <div className="px-4 py-2.5 border-b border-[var(--folio-rule)] bg-[var(--folio-surface)] flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="folio-font-mono text-xs font-semibold text-[var(--folio-fg)]">
            {title}
          </span>
          <span className="folio-font-mono folio-num text-[11px] text-[var(--folio-muted)]">
            {spec.widthMm} × {spec.heightMm} mm · +{activeBleedMm}mm bleed · {safeMm}mm safe
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <div role="group" aria-label="Paper format" className="inline-flex items-center gap-1">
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
          </div>

          <div role="group" aria-label="Bleed millimeters" className="inline-flex items-center gap-1">
            {BLEED_PRESETS.map((mm) => (
              <button
                key={mm}
                type="button"
                aria-pressed={activeBleedMm === mm}
                onClick={() => setActiveBleedMm(mm)}
                className={cn(
                  "folio-focus folio-font-mono folio-num text-[11px] px-2 py-1 border rounded-[var(--folio-radius-inner)] cursor-pointer transition-colors",
                  activeBleedMm === mm
                    ? "bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border-[var(--folio-border)] font-semibold"
                    : "bg-[var(--folio-surface)] text-[var(--folio-muted)] border-[var(--folio-rule)] hover:text-[var(--folio-fg)]",
                )}
              >
                {mm}mm
              </button>
            ))}
          </div>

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
            Guides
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

      {/* True-Ratio Proof Stage: Bleed (outer) -> Trim (crop target) -> Safe Area (inner) */}
      <div className="p-4 sm:p-6 flex flex-col items-center gap-3">
        <div
          className={cn(
            "relative w-full transition-[max-width] duration-200",
            cropMarks && "p-4",
          )}
          style={{ maxWidth: `${spec.previewMaxPx + (cropMarks ? 32 : 0)}px` }}
        >
          {/* Outer Bleed Sheet (exact totalW / totalH aspect ratio) */}
          <div
            data-folio-bleed-sheet="true"
            className={cn(
              "relative w-full bg-[var(--folio-surface)] shadow-sm",
              grayscale && "grayscale",
            )}
            style={{
              aspectRatio: `${totalWidthMm} / ${totalHeightMm}`,
              outline:
                bleedGuide && activeBleedMm > 0
                  ? "1px dashed var(--folio-accent)"
                  : "1px solid var(--folio-rule)",
              backgroundImage:
                bleedGuide && activeBleedMm > 0
                  ? "repeating-linear-gradient(-45deg, color-mix(in srgb, var(--folio-accent) 14%, transparent) 0 4px, transparent 4px 8px)"
                  : undefined,
            }}
          >
            {/* Crop Marks aligned strictly to the TRIM box corners */}
            {cropMarks && (
              <div
                aria-hidden="true"
                data-folio-crop-marks="true"
                className="pointer-events-none absolute inset-0"
              >
                {/* Top-Left Trim Corner */}
                <span
                  className="absolute w-px h-3 bg-[var(--folio-fg)]"
                  style={{ left: `${bleedXPct.toFixed(3)}%`, top: "-13px" }}
                />
                <span
                  className="absolute h-px w-3 bg-[var(--folio-fg)]"
                  style={{ top: `${bleedYPct.toFixed(3)}%`, left: "-13px" }}
                />
                {/* Top-Right Trim Corner */}
                <span
                  className="absolute w-px h-3 bg-[var(--folio-fg)]"
                  style={{ right: `${bleedXPct.toFixed(3)}%`, top: "-13px" }}
                />
                <span
                  className="absolute h-px w-3 bg-[var(--folio-fg)]"
                  style={{ top: `${bleedYPct.toFixed(3)}%`, right: "-13px" }}
                />
                {/* Bottom-Left Trim Corner */}
                <span
                  className="absolute w-px h-3 bg-[var(--folio-fg)]"
                  style={{ left: `${bleedXPct.toFixed(3)}%`, bottom: "-13px" }}
                />
                <span
                  className="absolute h-px w-3 bg-[var(--folio-fg)]"
                  style={{ bottom: `${bleedYPct.toFixed(3)}%`, left: "-13px" }}
                />
                {/* Bottom-Right Trim Corner */}
                <span
                  className="absolute w-px h-3 bg-[var(--folio-fg)]"
                  style={{ right: `${bleedXPct.toFixed(3)}%`, bottom: "-13px" }}
                />
                <span
                  className="absolute h-px w-3 bg-[var(--folio-fg)]"
                  style={{ bottom: `${bleedYPct.toFixed(3)}%`, right: "-13px" }}
                />
              </div>
            )}

            {/* Trim Box (exact paper widthMm × heightMm positioned symmetrically inside outer bleed) */}
            <div
              data-folio-trim-box="true"
              className="absolute bg-[var(--folio-surface)] overflow-hidden"
              style={{
                top: `${bleedYPct.toFixed(3)}%`,
                bottom: `${bleedYPct.toFixed(3)}%`,
                left: `${bleedXPct.toFixed(3)}%`,
                right: `${bleedXPct.toFixed(3)}%`,
                border: bleedGuide
                  ? "1px solid var(--folio-border)"
                  : "1px solid var(--folio-rule)",
              }}
            >
              {/* Safe Area Container (strictly INSIDE trim box by exact safeAreaMm) */}
              <div
                data-folio-safe-guide="true"
                className={cn(
                  "absolute overflow-hidden p-2.5",
                  bleedGuide && safeMm > 0 && "border border-dashed border-[var(--folio-accent-2)]/70",
                )}
                style={{
                  top: `${safeYPct.toFixed(3)}%`,
                  bottom: `${safeYPct.toFixed(3)}%`,
                  left: `${safeXPct.toFixed(3)}%`,
                  right: `${safeXPct.toFixed(3)}%`,
                }}
              >
                {/* Proof Content inside safe area */}
                <div ref={contentRef} data-folio-proof-content="true" className="relative z-10 h-full overflow-hidden">
                  {children}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Honest Prepress Legend & Browser Scope Note */}
        <div className="w-full max-w-2xl flex flex-col items-center gap-1.5 text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 folio-font-mono folio-num text-[11px] text-[var(--folio-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="inline-block w-3 h-0 border-t border-dashed border-[var(--folio-accent)]"
              />
              Bleed ({activeBleedMm}mm outside trim)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="inline-block w-3 h-0 border-t border-solid border-[var(--folio-border)]"
              />
              Trim ({spec.widthMm}×{spec.heightMm}mm)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="inline-block w-3 h-0 border-t border-dashed border-[var(--folio-accent-2)]"
              />
              Safe ({safeMm}mm inside trim)
            </span>
          </div>
          {browserNote && (
            <p className="text-[11px] text-[var(--folio-muted)] leading-snug max-w-xl m-0">
              {browserNote}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
