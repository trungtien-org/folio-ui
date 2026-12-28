/**
 * @registry
 * name="uptime-heatmap"
 * type="block"
 * title="Uptime Heatmap"
 * description="90-day Risograph halftone dot-screen activity & press uptime heatmap with interactive day inspection and intensity legend."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface HeatmapDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
  note?: string;
}

export interface UptimeHeatmapProps {
  title?: string;
  subtitle?: string;
  days?: HeatmapDay[];
  className?: string;
}

function generateDefault90Days(): HeatmapDay[] {
  const out: HeatmapDay[] = [];
  const base = new Date(2026, 9, 1);
  for (let i = 0; i < 90; i++) {
    const d = new Date(base.getTime() + i * 86400000);
    // Deterministic press cadence pattern
    const seed = (i * 17 + (i % 7) * 11 + 5) % 19;
    const level: 0 | 1 | 2 | 3 | 4 =
      seed === 0 ? 0 : seed < 5 ? 1 : seed < 11 ? 2 : seed < 16 ? 3 : 4;
    const count = level === 0 ? 0 : level * 3 + (i % 3);
    out.push({
      date: d.toISOString().slice(0, 10),
      count,
      level,
      note: level === 0 ? "Press maintenance" : `${count} proof sheets printed`,
    });
  }
  return out;
}

const LEVEL_STYLES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-[var(--folio-surface-alt)] border-[var(--folio-rule)] opacity-55",
  1: "bg-[var(--folio-accent)]/25 border-[var(--folio-accent)]/40",
  2: "bg-[var(--folio-accent)]/50 border-[var(--folio-accent)]/60",
  3: "bg-[var(--folio-accent)]/78 border-[var(--folio-border)]/70",
  4: "bg-[var(--folio-accent)] border-[var(--folio-border)]",
};

export function UptimeHeatmap({
  title = "90-Day Press Cadence & Ink Log",
  subtitle = "Risograph halftone intensity grid · hover or tap any cell",
  days,
  className,
}: UptimeHeatmapProps) {
  const items = React.useMemo(() => days ?? generateDefault90Days(), [days]);
  const [hovered, setHovered] = React.useState<HeatmapDay | null>(items[items.length - 1] ?? null);

  const activeDays = items.filter((d) => d.count > 0).length;
  const totalSheets = items.reduce((sum, d) => sum + d.count, 0);
  const uptimePct = items.length ? ((activeDays / items.length) * 100).toFixed(1) : "100.0";

  return (
    <div className={cn("folio-sheet p-5 space-y-4", className)}>
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--folio-rule)] pb-3">
        <div>
          <span className="folio-font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            HALFTONE CADENCE · 90 DAYS
          </span>
          <h3 className="folio-font-display text-lg font-bold text-[var(--folio-fg)]">
            {title}
          </h3>
          <p className="text-xs text-[var(--folio-muted)]">{subtitle}</p>
        </div>
        <div className="flex items-center gap-4 folio-font-mono text-xs">
          <div>
            <div className="text-[10px] text-[var(--folio-muted)]">UPTIME</div>
            <div className="font-bold text-[var(--folio-success)]">{uptimePct}%</div>
          </div>
          <div>
            <div className="text-[10px] text-[var(--folio-muted)]">PROOFS</div>
            <div className="font-bold text-[var(--folio-fg)]">{totalSheets}</div>
          </div>
        </div>
      </div>

      {/* 15 x 6 Riso Dot Matrix Grid */}
      <div className="overflow-x-auto pb-1">
        <div className="grid grid-cols-[repeat(15,minmax(14px,1fr))] sm:grid-cols-[repeat(18,minmax(16px,1fr))] gap-1.5 min-w-[280px]">
          {items.map((day) => {
            const isSelected = hovered?.date === day.date;
            return (
              <button
                key={day.date}
                type="button"
                onMouseEnter={() => setHovered(day)}
                onFocus={() => setHovered(day)}
                onClick={() => setHovered(day)}
                aria-label={`${day.date}: ${day.note ?? `${day.count} entries`}`}
                className={cn(
                  "folio-focus aspect-square rounded-full border transition-transform cursor-pointer",
                  LEVEL_STYLES[day.level],
                  isSelected && "scale-125 ring-2 ring-[var(--folio-border)]",
                )}
              />
            );
          })}
        </div>
      </div>

      {/* Readout & Ink Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--folio-rule)] folio-font-mono text-[11px]">
        <div className="text-[var(--folio-fg)]">
          {hovered ? (
            <>
              <span className="font-semibold">{hovered.date}</span>
              <span className="text-[var(--folio-muted)]"> — {hovered.note ?? `${hovered.count} events`}</span>
            </>
          ) : (
            <span className="text-[var(--folio-muted)]">Select a dot to inspect press log</span>
          )}
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-[var(--folio-muted)]">
          <span>Light</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span
              key={lvl}
              className={cn("h-3 w-3 rounded-full border inline-block", LEVEL_STYLES[lvl])}
            />
          ))}
          <span>Dense</span>
        </div>
      </div>
    </div>
  );
}
