/**
 * @registry
 * name="countdown"
 * type="ui"
 * title="Countdown"
 * description="Tear-off press calendar countdown displaying days, hours, minutes, and seconds with horizontal fold hairline."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface CountdownProps extends React.HTMLAttributes<HTMLDivElement> {
  targetDate?: Date | string | number;
  initialSeconds?: number;
  compact?: boolean;
  labels?: {
    days?: string;
    hours?: string;
    minutes?: string;
    seconds?: string;
  };
  onComplete?: () => void;
}

function splitSeconds(total: number) {
  const clamped = Math.max(0, Math.floor(total));
  const days = Math.floor(clamped / 86400);
  const hours = Math.floor((clamped % 86400) / 3600);
  const minutes = Math.floor((clamped % 3600) / 60);
  const seconds = clamped % 60;
  return { days, hours, minutes, seconds };
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

export function Countdown({
  targetDate,
  initialSeconds = 2 * 86400 + 6 * 3600 + 24 * 60 + 48,
  compact = false,
  labels,
  onComplete,
  className,
  ...props
}: CountdownProps) {
  const computeRemaining = React.useCallback(() => {
    if (targetDate !== undefined) {
      const targetMs =
        targetDate instanceof Date
          ? targetDate.getTime()
          : typeof targetDate === "number"
            ? targetDate
            : Date.parse(targetDate);
      return Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
    }
    return Math.max(0, Math.floor(initialSeconds));
  }, [targetDate, initialSeconds]);

  const [remaining, setRemaining] = React.useState<number>(() => computeRemaining());
  const completedRef = React.useRef(false);

  React.useEffect(() => {
    setRemaining(computeRemaining());
    completedRef.current = false;
  }, [computeRemaining]);

  React.useEffect(() => {
    const id = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          if (!completedRef.current) {
            completedRef.current = true;
            onComplete?.();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [onComplete]);

  const { days, hours, minutes, seconds } = splitSeconds(remaining);
  const units = [
    { key: "d", value: pad2(days), label: labels?.days ?? "DAYS" },
    { key: "h", value: pad2(hours), label: labels?.hours ?? "HRS" },
    { key: "m", value: pad2(minutes), label: labels?.minutes ?? "MIN" },
    { key: "s", value: pad2(seconds), label: labels?.seconds ?? "SEC" },
  ];

  if (compact) {
    return (
      <div
        role="timer"
        aria-live="off"
        className={cn(
          "inline-flex items-center gap-1 folio-font-mono text-xs tabular-nums font-semibold",
          className,
        )}
        {...props}
      >
        {units.map((u, idx) => (
          <React.Fragment key={u.key}>
            <span className="px-1.5 py-0.5 rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface-alt)] border border-[var(--folio-border)] text-[var(--folio-fg)]">
              {u.value}
              <span className="text-[11px] text-[var(--folio-muted)] ml-0.5">{u.key}</span>
            </span>
            {idx < units.length - 1 && <span className="text-[var(--folio-muted)]">:</span>}
          </React.Fragment>
        ))}
      </div>
    );
  }

  return (
    <div
      role="timer"
      aria-live="off"
      className={cn("inline-flex flex-wrap items-center gap-2.5", className)}
      {...props}
    >
      {units.map((u) => (
        <div
          key={u.key}
          className="folio-sheet relative flex flex-col items-center justify-center min-w-[64px] px-3 py-2.5 overflow-hidden"
        >
          {/* Tear-off top binding holes */}
          <span
            aria-hidden="true"
            className="absolute top-1.5 left-2 h-1.5 w-1.5 rounded-full border border-[var(--folio-border)] bg-[var(--folio-bg)]"
          />
          <span
            aria-hidden="true"
            className="absolute top-1.5 right-2 h-1.5 w-1.5 rounded-full border border-[var(--folio-border)] bg-[var(--folio-bg)]"
          />
          {/* Horizontal calendar fold hairline */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 border-t border-dashed border-[var(--folio-rule)]"
          />
          <span className="relative z-10 folio-font-display text-2xl sm:text-3xl font-bold tabular-nums leading-none text-[var(--folio-fg)] mt-1">
            {u.value}
          </span>
          <span className="relative z-10 folio-font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--folio-muted)] mt-1.5">
            {u.label}
          </span>
        </div>
      ))}
    </div>
  );
}
