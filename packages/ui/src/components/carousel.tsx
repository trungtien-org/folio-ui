/**
 * @registry
 * name="carousel"
 * type="ui"
 * title="Carousel"
 * description="Editorial magazine spread and print plate carousel with folio page index (01 / 04), keyboard controls, and page-turn audio."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface CarouselSlide {
  id: string;
  caption?: string;
  kicker?: string;
  content: React.ReactNode;
}

export interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  slides: CarouselSlide[];
  loop?: boolean;
  defaultIndex?: number;
  onSlideChange?: (index: number) => void;
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

export function Carousel({
  slides,
  loop = true,
  defaultIndex = 0,
  onSlideChange,
  className,
  ...props
}: CarouselProps) {
  const { playSound } = useFolio();
  const [index, setIndex] = React.useState(
    Math.max(0, Math.min(defaultIndex, Math.max(0, slides.length - 1))),
  );

  const count = slides.length;
  const active = slides[index];

  const goTo = (next: number) => {
    if (count === 0) return;
    let resolved = next;
    if (loop) {
      resolved = ((next % count) + count) % count;
    } else {
      resolved = Math.max(0, Math.min(count - 1, next));
    }
    if (resolved !== index) {
      playSound("page-turn", 0.3);
      setIndex(resolved);
      onSlideChange?.(resolved);
    }
  };

  if (count === 0) return null;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Editorial plate carousel"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") goTo(index - 1);
        if (e.key === "ArrowRight") goTo(index + 1);
      }}
      className={cn("folio-sheet overflow-hidden focus:outline-none focus-visible:outline-2 focus-visible:outline-[var(--folio-accent)] folio-focus", className)}
      {...props}
    >
      {/* Top Folio Header Bar */}
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-[var(--folio-rule)] bg-[var(--folio-surface-alt)]">
        <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold truncate">
          {active?.kicker ?? `PLATE ${pad2(index + 1)}`}
        </span>
        <span className="folio-font-mono text-xs tabular-nums font-semibold text-[var(--folio-fg)]">
          {pad2(index + 1)} <span className="text-[var(--folio-muted)]">/ {pad2(count)}</span>
        </span>
      </div>

      {/* Slide Content Stage */}
      <div className="p-5 min-h-[150px] flex flex-col justify-center">
        {active?.content}
      </div>

      {/* Bottom Controls & Index Dots */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 border-t border-[var(--folio-rule)] bg-[var(--folio-surface-alt)]/60">
        <div className="text-xs text-[var(--folio-muted)] truncate max-w-[60%]">
          {active?.caption ?? ""}
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <div className="flex items-center gap-1.5 mr-1">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => goTo(i)}
                className={cn(
                  "folio-focus h-2 rounded-full transition-[transform,box-shadow,border-color,background-color,color] cursor-pointer",
                  i === index
                    ? "w-5 bg-[var(--folio-accent)]"
                    : "w-2 bg-[var(--folio-rule)] hover:bg-[var(--folio-muted)]",
                )}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goTo(index - 1)}
            disabled={!loop && index === 0}
            aria-label="Previous slide"
            className="folio-focus folio-press h-7 w-7 inline-flex items-center justify-center border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-xs disabled:opacity-40 cursor-pointer"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            disabled={!loop && index === count - 1}
            aria-label="Next slide"
            className="folio-focus folio-press h-7 w-7 inline-flex items-center justify-center border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-xs disabled:opacity-40 cursor-pointer"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
