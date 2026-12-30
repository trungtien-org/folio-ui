/**
 * @registry
 * name="meter"
 * type="ui"
 * title="Ink Meter"
 * description="Semantic press-resource meter implementing HTML5 optimum/low/high thresholds with GPU scaleX fill and scale ticks."
 * registryDependencies="folio-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface InkMeterProps {
  value: number;
  min?: number;
  max?: number;
  low?: number;
  high?: number;
  optimum?: number;
  label: string;
  valueText?: string;
  showTicks?: boolean;
  size?: "sm" | "md";
  className?: string;
}

function resolveMeterTone(
  value: number,
  min: number,
  max: number,
  low?: number,
  high?: number,
  optimum?: number,
): string {
  if (low === undefined && high === undefined) {
    return "var(--folio-accent)";
  }
  const lo = low ?? min;
  const hi = high ?? max;
  const opt = optimum ?? (min + max) / 2;

  const optRegion = opt < lo ? "low" : opt > hi ? "high" : "mid";
  const valRegion = value < lo ? "low" : value > hi ? "high" : "mid";

  if (valRegion === optRegion) return "var(--folio-success)";
  if (valRegion === "mid" || optRegion === "mid") return "var(--folio-warning)";
  return "var(--folio-danger)";
}

export function InkMeter({
  value,
  min = 0,
  max = 100,
  low,
  high,
  optimum,
  label,
  valueText,
  showTicks = true,
  size = "md",
  className,
}: InkMeterProps) {
  const labelId = React.useId();
  const safeMax = max > min ? max : min + 1;
  const clamped = Math.min(safeMax, Math.max(min, value));
  const ratio = (clamped - min) / (safeMax - min);
  const fillColor = resolveMeterTone(clamped, min, safeMax, low, high, optimum);
  const formattedPct = new Intl.NumberFormat("en-US", {
    style: "percent",
    maximumFractionDigits: 0,
  }).format(ratio);
  const displayValue = valueText ?? formattedPct;

  return (
    <div className={cn("folio-meter w-full min-w-0 space-y-1.5", className)}>
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <span
          id={labelId}
          className="font-medium text-[var(--folio-fg)] truncate"
        >
          {label}
        </span>
        <span className="folio-num folio-font-mono text-[11px] font-semibold text-[var(--folio-muted)] shrink-0">
          {displayValue}
        </span>
      </div>

      <div
        role="meter"
        aria-labelledby={labelId}
        aria-valuenow={clamped}
        aria-valuemin={min}
        aria-valuemax={safeMax}
        aria-valuetext={displayValue}
        className={cn(
          "relative w-full overflow-hidden rounded-[var(--folio-radius-inner)] bg-[var(--folio-surface-alt)] border border-[var(--folio-rule)]",
          size === "sm" ? "h-2" : "h-3",
        )}
      >
        <div
          className="folio-meter-fill h-full w-full"
          style={{
            backgroundColor: fillColor,
            transform: `scaleX(${ratio})`,
          }}
        />
        {showTicks && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex justify-evenly">
            <span className="h-full w-px bg-[var(--folio-fg)]/20" />
            <span className="h-full w-px bg-[var(--folio-fg)]/25" />
            <span className="h-full w-px bg-[var(--folio-fg)]/20" />
          </div>
        )}
      </div>
    </div>
  );
}
