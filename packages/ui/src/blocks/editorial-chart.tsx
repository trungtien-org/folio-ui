/**
 * @registry
 * name="editorial-chart"
 * type="block"
 * title="Editorial Chart"
 * description="New York Times / The Economist / Tufte-inspired SVG chart supporting bar, line, and sparkline views with direct ink labels."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface EditorialChartPoint {
  label: string;
  value: number;
  secondary?: number;
}

export interface EditorialChartProps {
  title?: string;
  subtitle?: string;
  source?: string;
  unit?: string;
  data?: EditorialChartPoint[];
  defaultVariant?: "bar" | "line" | "sparkline";
  className?: string;
}

const DEFAULT_DATA: EditorialChartPoint[] = [
  { label: "Jul", value: 42, secondary: 28 },
  { label: "Aug", value: 58, secondary: 36 },
  { label: "Sep", value: 51, secondary: 40 },
  { label: "Oct", value: 74, secondary: 49 },
  { label: "Nov", value: 86, secondary: 55 },
  { label: "Dec", value: 98, secondary: 64 },
];

export function EditorialChart({
  title = "Print Circulation & Digital Readers",
  subtitle = "Monthly subscribers in thousands · direct Tufte labeling",
  source = "Source: Meridian Audit Bureau, Q4 2026",
  unit = "k",
  data = DEFAULT_DATA,
  defaultVariant = "bar",
  className,
}: EditorialChartProps) {
  const { playSound } = useFolio();
  const [variant, setVariant] = React.useState<"bar" | "line" | "sparkline">(defaultVariant);
  const [activeIdx, setActiveIdx] = React.useState<number>(data.length - 1);

  const maxVal = Math.max(
    1,
    ...data.map((d) => Math.max(d.value, d.secondary ?? 0)),
  );
  const active = data[activeIdx] ?? data[0];

  const width = 460;
  const height = 180;
  const padX = 28;
  const padY = 24;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const linePath = data
    .map((pt, i) => {
      const x = padX + (data.length > 1 ? (i / (data.length - 1)) * innerW : innerW / 2);
      const y = padY + innerH - (pt.value / maxVal) * innerH;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  const secondaryPath = data
    .map((pt, i) => {
      const x = padX + (data.length > 1 ? (i / (data.length - 1)) * innerW : innerW / 2);
      const y = padY + innerH - ((pt.secondary ?? 0) / maxVal) * innerH;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <div className={cn("folio-sheet p-5 space-y-4", className)}>
      {/* Economist-style top red/accent rule */}
      <div className="border-t-2 border-[var(--folio-accent)] pt-3 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="folio-font-display text-lg font-bold text-[var(--folio-fg)] leading-tight">
            {title}
          </h3>
          <p className="text-xs text-[var(--folio-muted)] mt-0.5">{subtitle}</p>
        </div>

        <div className="inline-flex border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] overflow-hidden">
          {(["bar", "line", "sparkline"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => {
                playSound("ink-click", 0.2);
                setVariant(mode);
              }}
              className={cn(
                "folio-focus px-2.5 py-1 folio-font-mono text-[11px] uppercase cursor-pointer",
                variant === mode
                  ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] font-semibold"
                  : "bg-[var(--folio-surface)] text-[var(--folio-muted)] hover:text-[var(--folio-fg)]",
              )}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Chart Canvas */}
      {variant === "sparkline" ? (
        <div className="folio-inset p-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="folio-font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--folio-muted)]">
              LATEST · {active?.label}
            </div>
            <div className="folio-font-display text-3xl font-bold tabular-nums text-[var(--folio-fg)]">
              {active?.value}
              {unit}
            </div>
          </div>
          <svg viewBox={`0 0 ${width} 90`} className="w-full max-w-[280px] h-16 overflow-visible">
            <path
              d={data
                .map((pt, i) => {
                  const x = 10 + (data.length > 1 ? (i / (data.length - 1)) * (width - 20) : 0);
                  const y = 78 - (pt.value / maxVal) * 64;
                  return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
                })
                .join(" ")}
              fill="none"
              stroke="var(--folio-accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ) : (
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-48 overflow-visible" role="img" aria-label={title}>
          {/* Subtle hairline reference rules */}
          {[0.25, 0.5, 0.75, 1].map((frac) => {
            const y = padY + innerH * (1 - frac);
            return (
              <g key={frac}>
                <line
                  x1={padX}
                  x2={width - padX}
                  y1={y}
                  y2={y}
                  stroke="var(--folio-rule)"
                  strokeDasharray="2 3"
                />
                <text
                  x={padX - 6}
                  y={y + 3}
                  textAnchor="end"
                  className="fill-[var(--folio-muted)] text-[11px] folio-font-mono"
                >
                  {Math.round(maxVal * frac)}
                </text>
              </g>
            );
          })}

          {variant === "bar" ? (
            data.map((pt, i) => {
              const slotW = innerW / data.length;
              const barW = Math.min(34, slotW * 0.52);
              const x = padX + i * slotW + (slotW - barW) / 2;
              const h = (pt.value / maxVal) * innerH;
              const y = padY + innerH - h;
              const isSelected = i === activeIdx;
              return (
                <g
                  key={pt.label}
                  onMouseEnter={() => setActiveIdx(i)}
                  onClick={() => setActiveIdx(i)}
                  className="cursor-pointer"
                >
                  <rect
                    x={x}
                    y={y}
                    width={barW}
                    height={h}
                    rx={2}
                    fill={isSelected ? "var(--folio-accent)" : "var(--folio-accent-2)"}
                    opacity={isSelected ? 0.95 : 0.72}
                  />
                  <text
                    x={x + barW / 2}
                    y={y - 5}
                    textAnchor="middle"
                    className="fill-[var(--folio-fg)] text-[11px] font-semibold folio-font-mono"
                  >
                    {pt.value}
                    {unit}
                  </text>
                  <text
                    x={x + barW / 2}
                    y={height - 4}
                    textAnchor="middle"
                    className="fill-[var(--folio-muted)] text-[11px] folio-font-mono"
                  >
                    {pt.label}
                  </text>
                </g>
              );
            })
          ) : (
            <>
              <path
                d={secondaryPath}
                fill="none"
                stroke="var(--folio-accent-2)"
                strokeWidth="2"
                strokeDasharray="4 3"
              />
              <path
                d={linePath}
                fill="none"
                stroke="var(--folio-accent)"
                strokeWidth="2.5"
              />
              {data.map((pt, i) => {
                const x = padX + (data.length > 1 ? (i / (data.length - 1)) * innerW : innerW / 2);
                const y = padY + innerH - (pt.value / maxVal) * innerH;
                const isSelected = i === activeIdx;
                return (
                  <g
                    key={pt.label}
                    onMouseEnter={() => setActiveIdx(i)}
                    onClick={() => setActiveIdx(i)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={x}
                      cy={y}
                      r={isSelected ? 5 : 3.5}
                      fill="var(--folio-surface)"
                      stroke="var(--folio-accent)"
                      strokeWidth="2"
                    />
                    <text
                      x={x}
                      y={height - 4}
                      textAnchor="middle"
                      className="fill-[var(--folio-muted)] text-[11px] folio-font-mono"
                    >
                      {pt.label}
                    </text>
                  </g>
                );
              })}
            </>
          )}
        </svg>
      )}

      {/* Colophon Source Line */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--folio-rule)] folio-font-mono text-[11px] text-[var(--folio-muted)]">
        <span>{source}</span>
        {active && (
          <span className="text-[var(--folio-fg)] font-semibold">
            {active.label}: {active.value}
            {unit}
            {active.secondary !== undefined ? ` (Print: ${active.secondary}${unit})` : ""}
          </span>
        )}
      </div>
    </div>
  );
}
