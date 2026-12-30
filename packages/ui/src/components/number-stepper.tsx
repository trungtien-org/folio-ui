/**
 * @registry
 * name="number-stepper"
 * type="ui"
 * title="Edition Stepper"
 * description="Tactile print-run numeric stepper with press-and-hold acceleration, tabular numerals, direct input, and spinbutton ARIA."
 * registryDependencies="folio-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface EditionStepperProps {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  label?: string;
  size?: "sm" | "md";
  disabled?: boolean;
  allowDirectInput?: boolean;
  decrementLabel?: string;
  incrementLabel?: string;
  className?: string;
}

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

export function EditionStepper({
  value,
  defaultValue = 100,
  onValueChange,
  min = 0,
  max = 9999,
  step = 1,
  unit,
  label = "Quantity",
  size = "md",
  disabled = false,
  allowDirectInput = true,
  decrementLabel = "Decrease",
  incrementLabel = "Increase",
  className,
}: EditionStepperProps) {
  const { playSound } = useFolio();
  const isControlled = value !== undefined;
  const [internalVal, setInternalVal] = React.useState<number>(() =>
    clamp(defaultValue, min, max),
  );
  const current = clamp(isControlled ? value : internalVal, min, max);
  const [draft, setDraft] = React.useState<string>(String(current));
  const [announcement, setAnnouncement] = React.useState<string>("");

  const holdTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const holdIntervalRef = React.useRef<ReturnType<typeof setInterval> | null>(null);
  const currentRef = React.useRef(current);
  currentRef.current = current;

  React.useEffect(() => {
    setDraft(String(current));
  }, [current]);

  const stopHold = React.useCallback(() => {
    if (holdTimeoutRef.current) {
      clearTimeout(holdTimeoutRef.current);
      holdTimeoutRef.current = null;
    }
    if (holdIntervalRef.current) {
      clearInterval(holdIntervalRef.current);
      holdIntervalRef.current = null;
    }
  }, []);

  React.useEffect(() => stopHold, [stopHold]);

  const commitValue = React.useCallback(
    (nextRaw: number) => {
      const next = clamp(nextRaw, min, max);
      if (next === currentRef.current) {
        if (next === min || next === max) {
          setAnnouncement(`${label}: ${next}${unit ? ` ${unit}` : ""}`);
          stopHold();
        }
        return;
      }
      if (!isControlled) setInternalVal(next);
      onValueChange?.(next);
      setDraft(String(next));
      setAnnouncement(`${label}: ${next}${unit ? ` ${unit}` : ""}`);
      playSound("pencil-tick", 0.16);
    },
    [isControlled, label, max, min, onValueChange, playSound, stopHold, unit],
  );

  const startHold = (delta: number) => {
    if (disabled) return;
    commitValue(currentRef.current + delta);
    holdTimeoutRef.current = setTimeout(() => {
      holdIntervalRef.current = setInterval(() => {
        commitValue(currentRef.current + delta);
      }, 95);
    }, 400);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;
    if (e.key === "ArrowUp") {
      e.preventDefault();
      commitValue(current + step);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      commitValue(current - step);
    } else if (e.key === "PageUp") {
      e.preventDefault();
      commitValue(current + step * 10);
    } else if (e.key === "PageDown") {
      e.preventDefault();
      commitValue(current - step * 10);
    } else if (e.key === "Home") {
      e.preventDefault();
      commitValue(min);
    } else if (e.key === "End") {
      e.preventDefault();
      commitValue(max);
    } else if (e.key === "Enter") {
      const parsed = Number(draft.replace(/[^\d.-]/g, ""));
      if (Number.isFinite(parsed)) {
        commitValue(parsed);
      } else {
        setDraft(String(current));
      }
    }
  };

  const handleBlur = () => {
    const parsed = Number(draft.replace(/[^\d.-]/g, ""));
    if (Number.isFinite(parsed)) {
      commitValue(parsed);
    } else {
      setDraft(String(current));
    }
  };

  const btnSize = size === "sm" ? "h-9 w-9 sm:h-8 sm:w-8" : "h-10 w-10 sm:h-9 sm:w-9";

  return (
    <div
      className={cn(
        "folio-stepper inline-flex items-center divide-x divide-[var(--folio-rule)] max-w-full",
        disabled && "opacity-50",
        className,
      )}
    >
      <button
        type="button"
        aria-label={decrementLabel}
        disabled={disabled || current <= min}
        onPointerDown={(e) => {
          if (e.button !== 0 && e.pointerType === "mouse") return;
          startHold(-step);
        }}
        onPointerUp={stopHold}
        onPointerLeave={stopHold}
        onPointerCancel={stopHold}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            commitValue(current - step);
          }
        }}
        className={cn(
          "folio-press-chip folio-focus folio-touch-target inline-flex items-center justify-center shrink-0 folio-font-mono font-bold text-base bg-[var(--folio-surface-alt)]/60 text-[var(--folio-fg)] hover:bg-[var(--folio-surface-alt)] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed select-none",
          btnSize,
        )}
      >
        −
      </button>

      <div className="flex items-center gap-1 px-2 min-w-[4.5rem] justify-center">
        {allowDirectInput ? (
          <input
            type="text"
            inputMode="numeric"
            role="spinbutton"
            aria-label={label}
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuenow={current}
            disabled={disabled}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
            className={cn(
              "folio-num folio-font-mono font-semibold text-center bg-transparent text-[var(--folio-fg)] border-0 p-0 focus-visible:outline-none text-base sm:text-sm min-w-[3.5ch]",
              size === "sm" ? "w-12" : "w-14",
            )}
          />
        ) : (
          <span
            role="spinbutton"
            aria-label={label}
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuenow={current}
            className="folio-num folio-font-mono font-semibold text-sm text-[var(--folio-fg)] min-w-[4ch] text-center"
          >
            {current}
          </span>
        )}
        {unit && (
          <span className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)] whitespace-nowrap">
            {unit}
          </span>
        )}
      </div>

      <button
        type="button"
        aria-label={incrementLabel}
        disabled={disabled || current >= max}
        onPointerDown={(e) => {
          if (e.button !== 0 && e.pointerType === "mouse") return;
          startHold(step);
        }}
        onPointerUp={stopHold}
        onPointerLeave={stopHold}
        onPointerCancel={stopHold}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            commitValue(current + step);
          }
        }}
        className={cn(
          "folio-press-chip folio-focus folio-touch-target inline-flex items-center justify-center shrink-0 folio-font-mono font-bold text-base bg-[var(--folio-surface-alt)]/60 text-[var(--folio-fg)] hover:bg-[var(--folio-surface-alt)] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed select-none",
          btnSize,
        )}
      >
        +
      </button>

      <span role="status" aria-live="polite" className="sr-only">
        {announcement}
      </span>
    </div>
  );
}
