/**
 * @registry
 * name="reading-progress"
 * type="ui"
 * title="Reading Progress"
 * description="Editorial reading progress hairline and folio page counter with controlled or scroll-linked tracking."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface ReadingProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Controlled percentage 0..100. Omit to track window or targetRef scroll automatically. */
  value?: number;
  targetRef?: React.RefObject<HTMLElement | null>;
  label?: string;
  chapter?: string;
  totalPages?: number;
  variant?: "hairline" | "bar" | "folio";
  sticky?: boolean;
}

function clampPct(n: number): number {
  if (Number.isNaN(n)) return 0;
  return Math.max(0, Math.min(100, Math.round(n)));
}

export function ReadingProgress({
  value,
  targetRef,
  label = "Reading progress",
  chapter,
  totalPages,
  variant = "folio",
  sticky = false,
  className,
  ...props
}: ReadingProgressProps) {
  const [measured, setMeasured] = React.useState<number>(value !== undefined ? clampPct(value) : 0);

  React.useEffect(() => {
    if (value !== undefined) {
      setMeasured(clampPct(value));
      return;
    }
    if (typeof window === "undefined") return;

    const compute = () => {
      const el = targetRef?.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        const passed = Math.max(0, -rect.top);
        setMeasured(clampPct((passed / scrollable) * 100));
        return;
      }
      const doc = document.documentElement;
      const scrollable = Math.max(1, doc.scrollHeight - window.innerHeight);
      setMeasured(clampPct((window.scrollY / scrollable) * 100));
    };

    compute();
    window.addEventListener("scroll", compute, { passive: true });
    window.addEventListener("resize", compute, { passive: true });
    return () => {
      window.removeEventListener("scroll", compute);
      window.removeEventListener("resize", compute);
    };
  }, [value, targetRef]);

  const pct = value !== undefined ? clampPct(value) : measured;
  const currentPage =
    totalPages && totalPages > 0
      ? Math.max(1, Math.min(totalPages, Math.ceil((pct / 100) * totalPages) || 1))
      : null;

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      className={cn(
        "w-full",
        sticky && "sticky top-0 z-20 bg-[var(--folio-surface)]/95 backdrop-blur-sm py-2",
        className,
      )}
      {...props}
    >
      {variant !== "hairline" && (
        <div className="flex items-center justify-between gap-2 mb-1.5 folio-font-mono text-[11px] text-[var(--folio-muted)]">
          <span className="truncate uppercase tracking-[0.1em]">
            {chapter ?? label}
          </span>
          <span className="folio-num shrink-0 font-semibold text-[var(--folio-fg)]">
            {variant === "folio" && currentPage !== null && totalPages
              ? `p. ${String(currentPage).padStart(2, "0")} / ${String(totalPages).padStart(2, "0")} · ${pct}%`
              : `${pct}%`}
          </span>
        </div>
      )}

      <div
        className={cn(
          "w-full overflow-hidden bg-[var(--folio-surface-alt)] border border-[var(--folio-rule)]",
          variant === "hairline" ? "h-1 border-0" : "h-1.5 rounded-[var(--folio-radius-inner)]",
        )}
      >
        <div
          className="folio-meter-fill h-full w-full bg-[var(--folio-accent)]"
          style={{ transform: `scaleX(${pct / 100})` }}
        />
      </div>
    </div>
  );
}
