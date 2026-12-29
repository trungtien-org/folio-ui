/**
 * @registry
 * name="stat-bar"
 * type="block"
 * title="Stat Bar"
 * description="Broadsheet editorial KPI ticker strip with hairline column dividers, tabular numerals, and delta badges."
 */
import { cn } from "../lib/cn";

export interface StatBarItem {
  id: string;
  label: string;
  value: string;
  delta?: string;
  trend?: "up" | "down" | "flat";
  note?: string;
}

export interface StatBarProps {
  items?: StatBarItem[];
  className?: string;
}

const DEFAULT_STATS: StatBarItem[] = [
  { id: "s1", label: "PRINT RUN", value: "12,400", delta: "+14.2%", trend: "up", note: "140gsm cotton" },
  { id: "s2", label: "SUBSCRIBERS", value: "8,920", delta: "+6.8%", trend: "up", note: "92% renewal" },
  { id: "s3", label: "AVG READ TIME", value: "7m 42s", delta: "+1m 10s", trend: "up", note: "65ch measure" },
  { id: "s4", label: "PRESS DEFECTS", value: "0.3%", delta: "-0.4%", trend: "down", note: "Riso drum OK" },
];

export function StatBar({ items = DEFAULT_STATS, className }: StatBarProps) {
  return (
    <div
      className={cn(
        "folio-sheet grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--folio-rule)]",
        className,
      )}
    >
      {items.map((item) => (
        <div key={item.id} className="p-4 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-muted)] font-semibold">
              {item.label}
            </span>
            {item.delta && (
              <span
                className={cn(
                  "folio-font-mono text-[11px] font-bold px-1.5 py-0.5 rounded-[2px]",
                  item.trend === "down"
                    ? "text-[var(--folio-accent-2)] bg-[var(--folio-surface-alt)]"
                    : item.trend === "flat"
                      ? "text-[var(--folio-muted)] bg-[var(--folio-surface-alt)]"
                      : "text-[var(--folio-success)] bg-[var(--folio-surface-alt)]",
                )}
              >
                {item.delta}
              </span>
            )}
          </div>
          <div className="folio-font-display text-2xl font-bold tabular-nums text-[var(--folio-fg)] leading-tight">
            {item.value}
          </div>
          {item.note && (
            <div className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
              {item.note}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
