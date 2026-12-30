/**
 * @registry
 * name="segmented-control"
 * type="ui"
 * title="Segmented Control"
 * description="Editorial press index segmented control with GPU transform sliding indicator and roving tabindex keyboard navigation."
 * registryDependencies="folio-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface SegmentedControlOption<T extends string = string> {
  value: T;
  label: React.ReactNode;
  icon?: React.ReactNode;
  count?: number;
  disabled?: boolean;
}

export interface SegmentedControlProps<T extends string = string> {
  options: readonly SegmentedControlOption<T>[];
  value?: T;
  defaultValue?: T;
  onValueChange?: (value: T) => void;
  size?: "sm" | "md";
  fullWidth?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function SegmentedControl<T extends string = string>({
  options,
  value,
  defaultValue,
  onValueChange,
  size = "md",
  fullWidth = false,
  ariaLabel = "Options",
  className,
}: SegmentedControlProps<T>) {
  const { playSound } = useFolio();
  const isControlled = value !== undefined;
  const fallbackValue = defaultValue ?? options.find((o) => !o.disabled)?.value ?? options[0]?.value;
  const [internalValue, setInternalValue] = React.useState<T | undefined>(fallbackValue);
  const currentValue = isControlled ? value : internalValue;

  const trackRef = React.useRef<HTMLDivElement>(null);
  const buttonRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const mountedRef = React.useRef(false);
  const [indicator, setIndicator] = React.useState<{ x: number; w: number; visible: boolean }>({
    x: 0,
    w: 0,
    visible: false,
  });

  const activeIndex = Math.max(
    0,
    options.findIndex((o) => o.value === currentValue),
  );

  const measureIndicator = React.useCallback(() => {
    const track = trackRef.current;
    const btn = buttonRefs.current[activeIndex];
    if (!track || !btn) {
      setIndicator((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    const nextX = btn.offsetLeft;
    const nextW = btn.offsetWidth;
    setIndicator((prev) =>
      prev.x === nextX && prev.w === nextW && prev.visible
        ? prev
        : { x: nextX, w: nextW, visible: true },
    );
  }, [activeIndex]);

  React.useLayoutEffect(() => {
    measureIndicator();
    const raf = requestAnimationFrame(() => {
      mountedRef.current = true;
    });
    return () => cancelAnimationFrame(raf);
  }, [measureIndicator, options.length, size, fullWidth]);

  React.useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => measureIndicator());
    ro.observe(track);
    for (const btn of buttonRefs.current) {
      if (btn) ro.observe(btn);
    }
    return () => ro.disconnect();
  }, [measureIndicator, options.length]);

  const selectIndex = (idx: number, focusButton = false) => {
    const opt = options[idx];
    if (!opt || opt.disabled) return;
    if (!isControlled) setInternalValue(opt.value);
    onValueChange?.(opt.value);
    playSound("ink-click", 0.16);
    if (focusButton) {
      buttonRefs.current[idx]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const len = options.length;
    if (len === 0) return;

    const findNextEnabled = (start: number, step: 1 | -1) => {
      for (let i = 1; i <= len; i++) {
        const candidate = (start + step * i + len) % len;
        if (!options[candidate]?.disabled) return candidate;
      }
      return start;
    };

    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      selectIndex(findNextEnabled(index, 1), true);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      selectIndex(findNextEnabled(index, -1), true);
    } else if (e.key === "Home") {
      e.preventDefault();
      const first = options.findIndex((o) => !o.disabled);
      if (first >= 0) selectIndex(first, true);
    } else if (e.key === "End") {
      e.preventDefault();
      for (let i = len - 1; i >= 0; i--) {
        if (!options[i]?.disabled) {
          selectIndex(i, true);
          break;
        }
      }
    }
  };

  return (
    <div
      ref={trackRef}
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn(
        "folio-segmented gap-0.5 align-middle",
        fullWidth ? "flex w-full" : "inline-flex",
        className,
      )}
    >
      {indicator.visible && (
        <span
          aria-hidden="true"
          data-mounted={mountedRef.current ? "true" : "false"}
          className="folio-segmented-indicator"
          style={{
            width: `${indicator.w}px`,
            transform: `translateX(${indicator.x}px)`,
          }}
        />
      )}
      {options.map((opt, idx) => {
        const isActive = opt.value === currentValue;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              buttonRefs.current[idx] = el;
            }}
            type="button"
            role="radio"
            aria-checked={isActive}
            tabIndex={isActive ? 0 : -1}
            disabled={opt.disabled}
            onClick={() => selectIndex(idx)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={cn(
              "folio-segmented-btn folio-focus folio-touch-target inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer rounded-[var(--folio-radius-inner)] font-medium select-none disabled:opacity-45 disabled:cursor-not-allowed",
              size === "sm" ? "min-h-8 px-2.5 text-xs" : "min-h-9 px-3 text-xs sm:text-sm",
              fullWidth && "flex-1",
              isActive
                ? "text-[var(--folio-fg)] font-semibold"
                : "text-[var(--folio-muted)] hover:text-[var(--folio-fg)]",
            )}
          >
            {opt.icon && (
              <span aria-hidden="true" className="inline-flex shrink-0">
                {opt.icon}
              </span>
            )}
            <span>{opt.label}</span>
            {opt.count !== undefined && (
              <span className="folio-num folio-font-mono text-[11px] opacity-80">
                {opt.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
