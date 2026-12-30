/**
 * @registry
 * name="sparkline"
 * type="ui"
 * title="Ink Sparkline"
 * description="Zero-dependency SVG ink sparkline with line/area/step variants and keyboard + pointer scrub readout."
 * registryDependencies="folio-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface InkSparklinePoint {
  label: string;
  value: number;
}

export interface InkSparklineProps {
  data: readonly (number | InkSparklinePoint)[];
  width?: number;
  height?: number;
  variant?: "line" | "area" | "step";
  tone?: "accent" | "ink2" | "success" | "danger";
  unit?: string;
  label?: string;
  showEndpoints?: boolean;
  interactive?: boolean;
  formatValue?: (value: number) => string;
  className?: string;
}

const TONE_COLOR: Record<NonNullable<InkSparklineProps["tone"]>, string> = {
  accent: "var(--folio-accent)",
  ink2: "var(--folio-accent-2)",
  success: "var(--folio-success)",
  danger: "var(--folio-danger)",
};

export function InkSparkline({
  data,
  width = 240,
  height = 56,
  variant = "area",
  tone = "ink2",
  unit = "",
  label = "Trend sparkline",
  showEndpoints = true,
  interactive = true,
  formatValue,
  className,
}: InkSparklineProps) {
  const gradId = React.useId().replace(/:/g, "");
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  const points: InkSparklinePoint[] = React.useMemo(
    () =>
      data.map((d, idx) =>
        typeof d === "number" ? { label: `#${idx + 1}`, value: d } : d,
      ),
    [data],
  );

  const format = React.useCallback(
    (v: number) => (formatValue ? formatValue(v) : `${v}${unit ? ` ${unit}` : ""}`),
    [formatValue, unit],
  );

  if (points.length === 0) {
    return (
      <div className={cn("folio-sparkline text-xs text-[var(--folio-muted)]", className)}>
        —
      </div>
    );
  }

  const values = points.map((p) => p.value);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const span = maxVal - minVal || 1;
  const padX = 8;
  const padY = 8;
  const innerW = Math.max(1, width - padX * 2);
  const innerH = Math.max(1, height - padY * 2);

  const coords = points.map((pt, idx) => {
    const x =
      points.length === 1
        ? width / 2
        : padX + (idx / (points.length - 1)) * innerW;
    const y = padY + innerH - ((pt.value - minVal) / span) * innerH;
    return { ...pt, x, y };
  });

  const buildPath = () => {
    if (coords.length === 1) return `M ${coords[0].x} ${coords[0].y}`;
    if (variant === "step") {
      return coords
        .map((c, idx) =>
          idx === 0
            ? `M ${c.x} ${c.y}`
            : `H ${c.x} V ${c.y}`,
        )
        .join(" ");
    }
    return coords
      .map((c, idx) => `${idx === 0 ? "M" : "L"} ${c.x} ${c.y}`)
      .join(" ");
  };

  const linePath = buildPath();
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${height - padY} L ${coords[0].x} ${height - padY} Z`;
  const strokeColor = TONE_COLOR[tone];

  const latest = coords[coords.length - 1];
  const focused = activeIndex !== null ? coords[activeIndex] ?? latest : latest;

  const firstVal = coords[0].value;
  const deltaPct = firstVal === 0 ? 0 : (latest.value - firstVal) / Math.abs(firstVal);
  const deltaFormatted = new Intl.NumberFormat("en-US", {
    style: "percent",
    maximumFractionDigits: 0,
    signDisplay: "always",
  }).format(deltaPct);

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!interactive || coords.length === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
    const idx = Math.round(relX * (coords.length - 1));
    setActiveIndex(idx);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const cur = activeIndex ?? coords.length - 1;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIndex(Math.min(coords.length - 1, cur + 1));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIndex(Math.max(0, cur - 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveIndex(coords.length - 1);
    }
  };

  return (
    <div
      className={cn("folio-sparkline w-full min-w-0 space-y-1", className)}
      tabIndex={interactive ? 0 : undefined}
      role={interactive ? "group" : undefined}
      aria-label={interactive ? `${label} (latest ${format(latest.value)}, range ${format(minVal)}–${format(maxVal)})` : undefined}
      onKeyDown={handleKeyDown}
      onBlur={() => setActiveIndex(null)}
    >
      {/* Fixed-height readout bar — zero layout shift on scrub */}
      <div className="flex items-baseline justify-between gap-2 min-h-[1.25rem] text-xs">
        <span className="folio-font-mono uppercase tracking-wider text-[11px] text-[var(--folio-muted)] truncate">
          {activeIndex !== null ? focused.label : label}
        </span>
        <span className="inline-flex items-baseline gap-2 shrink-0">
          <span className="folio-num folio-font-mono font-semibold text-[var(--folio-fg)]">
            {format(focused.value)}
          </span>
          {activeIndex === null && (
            <span
              className={cn(
                "folio-num folio-font-mono text-[11px]",
                deltaPct >= 0 ? "text-[var(--folio-success)]" : "text-[var(--folio-danger)]",
              )}
            >
              {deltaFormatted}
            </span>
          )}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        role="img"
        aria-label={`${label}: min ${format(minVal)}, max ${format(maxVal)}, latest ${format(latest.value)}`}
        className="w-full h-14 overflow-visible block cursor-crosshair"
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setActiveIndex(null)}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={strokeColor} stopOpacity="0.28" />
            <stop offset="100%" stopColor={strokeColor} stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Reference baseline */}
        <line
          x1={padX}
          y1={height - padY}
          x2={width - padX}
          y2={height - padY}
          stroke="var(--folio-rule)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />

        {variant === "area" && (
          <path d={areaPath} fill={`url(#${gradId})`} stroke="none" />
        )}

        <path
          d={linePath}
          fill="none"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {activeIndex !== null && (
          <line
            x1={focused.x}
            y1={padY}
            x2={focused.x}
            y2={height - padY}
            stroke="var(--folio-border)"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
        )}

        {(showEndpoints || activeIndex !== null) && (
          <>
            {showEndpoints && (
              <circle
                cx={coords[0].x}
                cy={coords[0].y}
                r="2.5"
                fill="var(--folio-surface)"
                stroke={strokeColor}
                strokeWidth="1.5"
              />
            )}
            <circle
              cx={focused.x}
              cy={focused.y}
              r={activeIndex !== null ? 4 : 3}
              fill={strokeColor}
              stroke="var(--folio-surface)"
              strokeWidth="1.5"
            />
          </>
        )}
      </svg>

      <span role="status" aria-live="polite" className="sr-only">
        {activeIndex !== null ? `${focused.label}: ${format(focused.value)}` : ""}
      </span>
    </div>
  );
}
