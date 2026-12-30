/**
 * @registry
 * name="rating"
 * type="ui"
 * title="Editorial Rating"
 * description="Print-editorial rating control supporting half-step scores, star/seal/nib glyphs, and full roving keyboard navigation."
 * registryDependencies="folio-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface EditorialRatingProps {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  max?: number;
  allowHalf?: boolean;
  readOnly?: boolean;
  glyph?: "star" | "seal" | "nib";
  size?: "sm" | "md" | "lg";
  label?: string;
  showValue?: boolean;
  className?: string;
}

function GlyphShape({ glyph }: { glyph: "star" | "seal" | "nib" }) {
  if (glyph === "seal") {
    return (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="4" />
      </>
    );
  }
  if (glyph === "nib") {
    return (
      <>
        <path d="M12 2.5 18.5 11 15 21H9L5.5 11 12 2.5Z" />
        <path d="M12 2.5v9" />
      </>
    );
  }
  return (
    <path d="M12 2.5l2.85 5.8 6.4.93-4.63 4.51 1.09 6.37L12 17.1l-5.71 3.01 1.09-6.37-4.63-4.51 6.4-.93L12 2.5Z" />
  );
}

function RatingIcon({
  glyph,
  fillFraction,
  sizePx,
  clipId,
}: {
  glyph: "star" | "seal" | "nib";
  fillFraction: number;
  sizePx: number;
  clipId: string;
}) {
  const clamped = Math.max(0, Math.min(1, fillFraction));
  return (
    <svg
      width={sizePx}
      height={sizePx}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="block shrink-0"
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width={24 * clamped} height="24" />
        </clipPath>
      </defs>
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.38"
      >
        <GlyphShape glyph={glyph} />
      </g>
      {clamped > 0 && (
        <g
          clipPath={`url(#${clipId})`}
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <GlyphShape glyph={glyph} />
        </g>
      )}
    </svg>
  );
}

export function EditorialRating({
  value,
  defaultValue = 0,
  onValueChange,
  max = 5,
  allowHalf = false,
  readOnly = false,
  glyph = "star",
  size = "md",
  label = "Editorial rating",
  showValue = true,
  className,
}: EditorialRatingProps) {
  const { playSound } = useFolio();
  const baseId = React.useId().replace(/:/g, "");
  const isControlled = value !== undefined;
  const [internalVal, setInternalVal] = React.useState(defaultValue);
  const [hoverVal, setHoverVal] = React.useState<number | null>(null);
  const current = Math.max(0, Math.min(max, isControlled ? value : internalVal));
  const displayed = hoverVal ?? current;

  const step = allowHalf ? 0.5 : 1;
  const sizePx = size === "sm" ? 16 : size === "lg" ? 24 : 20;

  const btnRefs = React.useRef<(HTMLButtonElement | null)[]>([]);

  const updateValue = (nextRaw: number) => {
    const next = Math.max(step, Math.min(max, Math.round(nextRaw / step) * step));
    if (!isControlled) setInternalVal(next);
    onValueChange?.(next);
    playSound("pencil-tick", 0.14);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (readOnly) return;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      updateValue(current + step);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      updateValue(current - step);
    } else if (e.key === "Home") {
      e.preventDefault();
      updateValue(step);
    } else if (e.key === "End") {
      e.preventDefault();
      updateValue(max);
    }
  };

  const items = Array.from({ length: max }, (_, idx) => idx + 1);
  const activeFocusIndex = Math.max(0, Math.min(max - 1, Math.ceil(current) - 1));

  if (readOnly) {
    return (
      <div
        role="img"
        aria-label={`${label}: ${current} / ${max}`}
        className={cn("folio-rating inline-flex items-center gap-2", className)}
      >
        <div className="inline-flex items-center gap-1 text-[var(--folio-accent)]">
          {items.map((idx) => (
            <RatingIcon
              key={idx}
              glyph={glyph}
              fillFraction={displayed - (idx - 1)}
              sizePx={sizePx}
              clipId={`${baseId}-ro-${idx}`}
            />
          ))}
        </div>
        {showValue && (
          <span className="folio-num folio-font-mono text-xs text-[var(--folio-muted)]">
            {current} / {max}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn("folio-rating inline-flex items-center gap-2.5", className)}
      onMouseLeave={() => setHoverVal(null)}
    >
      <div role="radiogroup" aria-label={label} className="inline-flex items-center gap-1">
        {items.map((idx, arrayIndex) => {
          const fill = displayed - (idx - 1);
          const isChecked = Math.ceil(current) === idx && current > 0;
          return (
            <button
              key={idx}
              ref={(el) => {
                btnRefs.current[arrayIndex] = el;
              }}
              type="button"
              role="radio"
              aria-checked={isChecked}
              aria-label={`${allowHalf && current === idx - 0.5 ? idx - 0.5 : idx} / ${max}`}
              tabIndex={arrayIndex === activeFocusIndex ? 0 : -1}
              onMouseMove={(e) => {
                if (!allowHalf) {
                  setHoverVal(idx);
                  return;
                }
                const rect = e.currentTarget.getBoundingClientRect();
                const isLeftHalf = e.clientX - rect.left < rect.width / 2;
                setHoverVal(isLeftHalf ? idx - 0.5 : idx);
              }}
              onClick={(e) => {
                if (!allowHalf) {
                  updateValue(idx);
                  return;
                }
                const rect = e.currentTarget.getBoundingClientRect();
                const isPointerClick = e.detail > 0;
                if (isPointerClick) {
                  const isLeftHalf = e.clientX - rect.left < rect.width / 2;
                  updateValue(isLeftHalf ? idx - 0.5 : idx);
                } else {
                  updateValue(idx);
                }
              }}
              onKeyDown={handleKeyDown}
              className="folio-press-chip folio-focus folio-touch-target inline-flex items-center justify-center p-0.5 rounded-[var(--folio-radius-inner)] text-[var(--folio-accent)] bg-transparent border-0 cursor-pointer"
            >
              <RatingIcon
                glyph={glyph}
                fillFraction={fill}
                sizePx={sizePx}
                clipId={`${baseId}-${idx}`}
              />
            </button>
          );
        })}
      </div>
      {showValue && (
        <span className="folio-num folio-font-mono text-xs font-medium text-[var(--folio-muted)] min-w-[4.5ch]">
          {displayed} / {max}
        </span>
      )}
    </div>
  );
}
