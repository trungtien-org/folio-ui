/**
 * @registry
 * name="risograph-duotone-canvas"
 * type="block"
 * title="Risograph Duotone Canvas"
 * description="Real HTML5 Canvas 2-to-3 soy ink halftone separation engine with registration offset and PNG export."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import {
  renderRisographHalftone,
  RISO_INKS,
  type RisoLayerMode,
  type RisoMotif,
} from "../lib/halftone";

export interface RisographDuotoneCanvasProps {
  width?: number;
  height?: number;
  paperColor?: string;
  inkA?: string;
  inkB?: string;
  inkC?: string;
  dotSpacing?: number;
  angleA?: number;
  angleB?: number;
  offsetX?: number;
  offsetY?: number;
  contrast?: number;
  motif?: RisoMotif;
  layerMode?: RisoLayerMode;
  showRegistrationMarks?: boolean;
  sourceImage?: HTMLImageElement | null;
  caption?: string;
  showExport?: boolean;
  frameless?: boolean;
  className?: string;
}

export function RisographDuotoneCanvas({
  width = 460,
  height = 340,
  paperColor = "#FAF5EA",
  inkA = RISO_INKS[0].hex,
  inkB = RISO_INKS[1].hex,
  inkC,
  dotSpacing = 7,
  angleA = 15,
  angleB = 75,
  offsetX = 3,
  offsetY = 2,
  contrast = 1.15,
  motif = "botanical",
  layerMode = "overprint",
  showRegistrationMarks = true,
  sourceImage = null,
  caption,
  showExport = false,
  frameless = false,
  className,
}: RisographDuotoneCanvasProps) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    renderRisographHalftone(canvas, {
      width,
      height,
      paperColor,
      inkA,
      inkB,
      inkC,
      dotSpacing,
      angleA,
      angleB,
      offsetX,
      offsetY,
      contrast,
      motif,
      layerMode,
      showRegistrationMarks,
      sourceImage,
    });
  }, [
    width,
    height,
    paperColor,
    inkA,
    inkB,
    inkC,
    dotSpacing,
    angleA,
    angleB,
    offsetX,
    offsetY,
    contrast,
    motif,
    layerMode,
    showRegistrationMarks,
    sourceImage,
  ]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `folio-riso-${motif}-${layerMode}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <figure className={cn(frameless ? "folio-well overflow-hidden inline-flex flex-col" : "folio-sheet overflow-hidden inline-flex flex-col", className)}>
      <div className="relative bg-[var(--folio-surface-alt)] p-2">
        <canvas
          ref={canvasRef}
          width={width}
          height={height}
          className="block w-full h-auto border border-[var(--folio-rule)]"
          aria-label={caption ?? `Risograph halftone print (${motif}, ${layerMode})`}
        />
      </div>
      {(caption || showExport) && (
        <figcaption className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-t border-[var(--folio-rule)] bg-[var(--folio-surface)]">
          <div className="flex flex-wrap items-center gap-2 folio-font-mono text-[11px] text-[var(--folio-muted)] min-w-0">
            <span className="inline-flex items-center shrink-0" aria-hidden="true">
              <span
                className="inline-block h-3 w-3 rounded-full border border-[var(--folio-border)]/40"
                style={{ backgroundColor: inkA }}
              />
              <span
                className="inline-block h-3 w-3 -ml-1 rounded-full border border-[var(--folio-border)]/40 mix-blend-multiply"
                style={{ backgroundColor: inkB }}
              />
              {inkC && (
                <span
                  className="inline-block h-3 w-3 -ml-1 rounded-full border border-[var(--folio-border)]/40 mix-blend-multiply"
                  style={{ backgroundColor: inkC }}
                />
              )}
            </span>
            <span className="folio-num truncate">
              {caption ?? `RISO ${dotSpacing}px · REG (${offsetX}, ${offsetY})`}
            </span>
          </div>
          {showExport && (
            <button
              type="button"
              onClick={handleDownload}
              className="folio-focus folio-touch-target folio-font-mono text-[11px] uppercase tracking-wider px-2 py-1 border border-[var(--folio-border)] rounded-[var(--folio-radius-inner)] bg-[var(--folio-surface)] text-[var(--folio-fg)] hover:bg-[var(--folio-accent)] hover:text-[var(--folio-accent-fg)] cursor-pointer shrink-0"
            >
              Export PNG
            </button>
          )}
        </figcaption>
      )}
    </figure>
  );
}
