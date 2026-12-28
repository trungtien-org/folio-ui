/**
 * @registry
 * name="hold-button"
 * type="ui"
 * title="Hold Button"
 * description="Press-and-hold confirmation button with rising soy-ink fill progress and rubber-stamp audio thud on completion."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface HoldButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  durationMs?: number;
  onComplete?: () => void;
  holdingLabel?: React.ReactNode;
  completedLabel?: React.ReactNode;
  tone?: "accent" | "danger" | "ink2";
  resetAfterMs?: number;
}

export function HoldButton({
  children,
  durationMs = 1100,
  onComplete,
  holdingLabel = "Holding ink...",
  completedLabel = "IMPRINTED",
  tone = "accent",
  resetAfterMs = 1800,
  disabled,
  className,
  ...props
}: HoldButtonProps) {
  const { playSound } = useFolio();
  const [progress, setProgress] = React.useState(0);
  const [holding, setHolding] = React.useState(false);
  const [completed, setCompleted] = React.useState(false);

  const rafRef = React.useRef<number | null>(null);
  const startRef = React.useRef<number>(0);
  const resetTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelHold = React.useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setHolding(false);
    setProgress(0);
  }, []);

  React.useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  const startHold = () => {
    if (disabled || completed) return;
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    setHolding(true);
    startRef.current = performance.now();
    playSound("pencil-tick", 0.25);

    const step = (now: number) => {
      const elapsed = now - startRef.current;
      const pct = Math.min(100, (elapsed / durationMs) * 100);
      setProgress(pct);

      if (pct >= 100) {
        rafRef.current = null;
        setHolding(false);
        setCompleted(true);
        playSound("stamp-thud", 0.5);
        onComplete?.();
        if (resetAfterMs > 0) {
          resetTimerRef.current = setTimeout(() => {
            setCompleted(false);
            setProgress(0);
          }, resetAfterMs);
        }
        return;
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  };

  const fillBg =
    tone === "danger"
      ? "bg-[var(--folio-danger)]"
      : tone === "ink2"
        ? "bg-[var(--folio-accent-2)]"
        : "bg-[var(--folio-accent)]";

  return (
    <button
      type="button"
      disabled={disabled}
      onPointerDown={startHold}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      onPointerCancel={cancelHold}
      onKeyDown={(e) => {
        if ((e.key === " " || e.key === "Enter") && !e.repeat) {
          e.preventDefault();
          startHold();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === " " || e.key === "Enter") {
          cancelHold();
        }
      }}
      aria-label={typeof children === "string" ? children : "Hold to confirm"}
      className={cn(
        "folio-focus relative inline-flex h-10 items-center justify-center overflow-hidden border-2 border-[var(--folio-border)] rounded-[var(--folio-radius)] bg-[var(--folio-surface)] px-4 text-sm font-semibold text-[var(--folio-fg)] shadow-[var(--folio-shadow)] cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed",
        className,
      )}
      {...props}
    >
      {/* Rising soy-ink wash bar */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-y-0 left-0 transition-none opacity-90",
          fillBg,
        )}
        style={{ width: `${completed ? 100 : progress}%` }}
      />

      <span
        className={cn(
          "relative z-10 inline-flex items-center gap-2 transition-colors",
          completed || progress > 52 ? "text-white" : "text-[var(--folio-fg)]",
        )}
      >
        {completed ? (
          <span className="folio-font-mono text-xs uppercase tracking-[0.14em] font-bold">
            ✓ {completedLabel}
          </span>
        ) : holding ? (
          <span className="folio-font-mono text-xs uppercase tracking-[0.08em]">
            {holdingLabel} {Math.round(progress)}%
          </span>
        ) : (
          children
        )}
      </span>
    </button>
  );
}
