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
  sourceImage?: HTMLImageElement | null;
  caption?: string;
  showExport?: boolean;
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
  sourceImage = null,
  caption,
  showExport = false,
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
    sourceImage,
  ]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `folio-riso-${motif}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <figure className={cn("folio-sheet overflow-hidden inline-flex flex-col", className)}>
      <div className="relative bg-[var(--folio-surface-alt)] p-2">
        <canvas
          ref={canvasRef}
          width={width}
          height={height}
          className="block w-full h-auto border border-[var(--folio-rule)]"
          aria-label={caption ?? `Risograph halftone print (${motif})`}
        />
      </div>
      {(caption || showExport) && (
        <figcaption className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 border-t border-[var(--folio-rule)] bg-[var(--folio-surface)]">
          <div className="flex items-center gap-2 folio-font-mono text-[11px] text-[var(--folio-muted)]">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full border border-black/20"
              style={{ backgroundColor: inkA }}
            />
            <span
              className="inline-block h-2.5 w-2.5 rounded-full border border-black/20"
              style={{ backgroundColor: inkB }}
            />
            {inkC && (
              <span
                className="inline-block h-2.5 w-2.5 rounded-full border border-black/20"
                style={{ backgroundColor: inkC }}
              />
            )}
            <span>{caption ?? `RISO ${dotSpacing}px · REG (${offsetX}, ${offsetY})`}</span>
          </div>
          {showExport && (
            <button
              type="button"
              onClick={handleDownload}
              className="folio-focus folio-font-mono text-[11px] uppercase tracking-wider px-2 py-1 border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] hover:bg-[var(--folio-accent)] hover:text-[var(--folio-accent-fg)] cursor-pointer"
            >
              Export PNG
            </button>
          )}
        </figcaption>
      )}
    </figure>
  );
}
