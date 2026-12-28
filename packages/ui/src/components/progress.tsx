/**
 * @registry
 * name="progress"
 * type="ui"
 * title="Progress"
 * description="Accessible Base UI press-run progress bar with halftone track texture."
 * dependencies="@base-ui/react"
 */
import { Progress as BaseProgress } from "@base-ui/react/progress";
import { cn } from "../lib/cn";

export interface ProgressProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  className?: string;
}

export function Progress({
  value,
  max = 100,
  label,
  showValue = false,
  className,
}: ProgressProps) {
  const pct = Math.max(0, Math.min(100, Math.round((value / max) * 100)));
  return (
    <BaseProgress.Root value={value} max={max} className={cn("w-full", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between text-xs mb-1.5">
          {label && <span className="font-medium text-[var(--folio-fg)]">{label}</span>}
          {showValue && (
            <span className="folio-font-mono text-[var(--folio-muted)]">{pct}%</span>
          )}
        </div>
      )}
      <BaseProgress.Track className="h-2.5 w-full overflow-hidden rounded-[var(--folio-radius-sm)] border border-[var(--folio-border)] bg-[var(--folio-surface-alt)]">
        <BaseProgress.Indicator
          className="h-full bg-[var(--folio-accent)] transition-[width] duration-300"
          style={{ width: `${pct}%` }}
        />
      </BaseProgress.Track>
    </BaseProgress.Root>
  );
}
