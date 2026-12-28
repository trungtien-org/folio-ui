/**
 * @registry
 * name="animated-number"
 * type="ui"
 * title="Animated Number"
 * description="Smooth interpolated tabular editorial numeral for issue numbers, print runs, and KPI metrics."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface AnimatedNumberProps extends React.HTMLAttributes<HTMLSpanElement> {
  value: number;
  durationMs?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  locale?: string;
}

export function AnimatedNumber({
  value,
  durationMs = 650,
  decimals = 0,
  prefix = "",
  suffix = "",
  locale = "en-US",
  className,
  ...props
}: AnimatedNumberProps) {
  const { reducedMotion } = useFolio();
  const [display, setDisplay] = React.useState(value);
  const prevRef = React.useRef(value);

  React.useEffect(() => {
    if (reducedMotion || durationMs <= 0) {
      prevRef.current = value;
      setDisplay(value);
      return;
    }

    const from = prevRef.current;
    const delta = value - from;
    if (delta === 0) return;

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(from + delta * eased);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        prevRef.current = value;
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, durationMs, reducedMotion]);

  const formatted = React.useMemo(() => {
    try {
      return new Intl.NumberFormat(locale, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }).format(display);
    } catch {
      return display.toFixed(decimals);
    }
  }, [display, decimals, locale]);

  return (
    <span
      className={cn("folio-font-mono tabular-nums tracking-tight", className)}
      {...props}
    >
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
