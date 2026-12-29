/**
 * @registry
 * name="focus-timer"
 * type="block"
 * title="Focus Timer"
 * description="Editorial writing & typesetting Pomodoro timer with Focus/Break presets, live countdown, and session logbook."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export type FocusMode = "focus" | "short" | "long";

export interface FocusTimerProps {
  defaultMinutes?: Partial<Record<FocusMode, number>>;
  className?: string;
}

const MODE_DEFAULTS: Record<FocusMode, { label: string; minutes: number }> = {
  focus: { label: "Writing Desk", minutes: 25 },
  short: { label: "Tea Break", minutes: 5 },
  long: { label: "Press Rest", minutes: 15 },
};

export function FocusTimer({ defaultMinutes, className }: FocusTimerProps) {
  const { playSound } = useFolio();
  const [mode, setMode] = React.useState<FocusMode>("focus");
  const totalSec = (defaultMinutes?.[mode] ?? MODE_DEFAULTS[mode].minutes) * 60;
  const [secondsLeft, setSecondsLeft] = React.useState(totalSec);
  const [running, setRunning] = React.useState(false);
  const [sessions, setSessions] = React.useState<string[]>([
    "09:00 · Drafted Editorial Manifesto (25m)",
  ]);

  React.useEffect(() => {
    setSecondsLeft((defaultMinutes?.[mode] ?? MODE_DEFAULTS[mode].minutes) * 60);
    setRunning(false);
  }, [mode, defaultMinutes]);

  React.useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          playSound("stamp-thud", 0.45);
          const now = new Date();
          const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
          setSessions((s) => [
            `${hhmm} · Completed ${MODE_DEFAULTS[mode].label} (${Math.round(totalSec / 60)}m)`,
            ...s.slice(0, 4),
          ]);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, mode, totalSec, playSound]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const pct = totalSec > 0 ? Math.round(((totalSec - secondsLeft) / totalSec) * 100) : 0;

  return (
    <div className={cn("folio-sheet p-5 space-y-4", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--folio-rule)] pb-3">
        <div>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            DESK CHRONOMETER
          </span>
          <h3 className="folio-font-display text-lg font-bold text-[var(--folio-fg)]">
            Editorial Focus Timer
          </h3>
        </div>
        <div className="flex gap-1">
          {(["focus", "short", "long"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                playSound("page-turn", 0.2);
                setMode(m);
              }}
              className={cn(
                "folio-focus folio-font-mono text-[11px] px-2.5 py-1 border rounded-[var(--folio-radius-sm)] cursor-pointer",
                mode === m
                  ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                  : "bg-[var(--folio-surface-alt)] text-[var(--folio-muted)] border-[var(--folio-rule)]",
              )}
            >
              {MODE_DEFAULTS[m].label}
            </button>
          ))}
        </div>
      </div>

      {/* Large Serif Clock Readout */}
      <div className="folio-inset p-5 text-center space-y-3">
        <div className="folio-font-display text-5xl font-bold tabular-nums tracking-tight text-[var(--folio-fg)]">
          {mins}:{secs}
        </div>
        <div className="h-1.5 w-full max-w-xs mx-auto rounded-full bg-[var(--folio-surface)] border border-[var(--folio-rule)] overflow-hidden">
          <div className="h-full bg-[var(--folio-accent)] transition-[transform,box-shadow,border-color,background-color,color]" style={{ width: `${pct}%` }} />
        </div>
        <div className="flex items-center justify-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              playSound("ink-click", 0.3);
              setRunning((r) => !r);
            }}
            className="folio-focus folio-press px-4 py-1.5 text-xs font-semibold bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] cursor-pointer"
          >
            {running ? "Pause" : "Start Session"}
          </button>
          <button
            type="button"
            onClick={() => {
              playSound("paper-tear", 0.2);
              setRunning(false);
              setSecondsLeft(totalSec);
            }}
            className="folio-focus folio-press px-3 py-1.5 text-xs font-medium bg-[var(--folio-surface)] text-[var(--folio-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Session Logbook */}
      <div className="space-y-1.5">
        <div className="folio-font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--folio-muted)]">
          Session Logbook
        </div>
        <ul className="space-y-1 folio-font-mono text-[11px] text-[var(--folio-fg)]">
          {sessions.map((entry, idx) => (
            <li key={`${entry}-${idx}`} className="flex items-center gap-2">
              <span className="text-[var(--folio-success)]">✓</span>
              <span className="truncate">{entry}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
