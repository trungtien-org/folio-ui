/**
 * @registry
 * name="leaderboard"
 * type="block"
 * title="Leaderboard"
 * description="Ranked editorial bestseller and issue leaderboard with Roman ordinal badges, ink coverage bars, and edition metadata."
 */
import { cn } from "../lib/cn";

export interface LeaderboardEntry {
  id: string;
  title: string;
  author: string;
  edition: string;
  score: number;
  unit?: string;
}

export interface LeaderboardProps {
  title?: string;
  subtitle?: string;
  entries?: LeaderboardEntry[];
  className?: string;
}

const DEFAULT_ENTRIES: LeaderboardEntry[] = [
  { id: "l1", title: "Risograph Atlas of Saigon", author: "Minh Anh", edition: "ED. 04", score: 9420, unit: "copies" },
  { id: "l2", title: "Tufte Sidenotes for Web Prose", author: "Edward Desk", edition: "ED. 02", score: 7850, unit: "copies" },
  { id: "l3", title: "Midori Field Notebook Anthology", author: "Lan Chi", edition: "ED. 05", score: 6310, unit: "copies" },
  { id: "l4", title: "Prussian Cyanotype Spec Sheet", author: "K. Tanaka", edition: "ED. 01", score: 4980, unit: "copies" },
];

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

export function Leaderboard({
  title = "Most Collected Print Editions",
  subtitle = "Ranked by verified quarterly print & digital readership",
  entries = DEFAULT_ENTRIES,
  className,
}: LeaderboardProps) {
  const maxScore = Math.max(1, ...entries.map((e) => e.score));

  return (
    <div className={cn("folio-sheet p-5 space-y-4", className)}>
      <div className="border-b border-[var(--folio-rule)] pb-3 flex items-end justify-between gap-2">
        <div>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            PRESS RANKING
          </span>
          <h3 className="folio-font-display text-lg font-bold text-[var(--folio-fg)]">{title}</h3>
          <p className="text-xs text-[var(--folio-muted)]">{subtitle}</p>
        </div>
      </div>

      <ol className="space-y-3">
        {entries.map((item, idx) => {
          const pct = Math.round((item.score / maxScore) * 100);
          return (
            <li
              key={item.id}
              className="p-3 bg-[var(--folio-surface-alt)]/50 border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] space-y-2"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={cn(
                      "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--folio-radius-sm)] border folio-font-display text-xs font-bold",
                      idx === 0
                        ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)]"
                        : "bg-[var(--folio-surface)] text-[var(--folio-fg)] border-[var(--folio-border)]/70",
                    )}
                  >
                    {ROMAN[idx] ?? idx + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[var(--folio-fg)] truncate">
                      {item.title}
                    </div>
                    <div className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
                      {item.author} · {item.edition}
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="folio-font-mono text-xs font-bold tabular-nums text-[var(--folio-fg)]">
                    {item.score.toLocaleString("en-US")}
                  </div>
                  {item.unit && (
                    <div className="folio-font-mono text-[11px] uppercase text-[var(--folio-muted)]">
                      {item.unit}
                    </div>
                  )}
                </div>
              </div>

              <div className="h-1.5 w-full rounded-full bg-[var(--folio-surface)] border border-[var(--folio-rule)] overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-full",
                    idx === 0 ? "bg-[var(--folio-accent)]" : "bg-[var(--folio-accent-2)]",
                  )}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
