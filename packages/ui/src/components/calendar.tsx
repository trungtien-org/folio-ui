/**
 * @registry
 * name="calendar"
 * type="ui"
 * title="Calendar"
 * description="Tear-off archival press & Midori monthly calendar sheet with date selection and issue highlights."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface CalendarProps {
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (date: Date) => void;
  highlightedDates?: Date[];
  locale?: "en" | "vi";
  className?: string;
}

const WEEKDAYS_EN = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const WEEKDAYS_VI = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

const MONTHS_EN = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const MONTHS_VI = [
  "Tháng 1",
  "Tháng 2",
  "Tháng 3",
  "Tháng 4",
  "Tháng 5",
  "Tháng 6",
  "Tháng 7",
  "Tháng 8",
  "Tháng 9",
  "Tháng 10",
  "Tháng 11",
  "Tháng 12",
];

function sameDay(a: Date | null | undefined, b: Date): boolean {
  if (!a) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function Calendar({
  value: controlledValue,
  defaultValue = null,
  onValueChange,
  highlightedDates = [],
  locale = "en",
  className,
}: CalendarProps) {
  const { playSound } = useFolio();
  const [internalValue, setInternalValue] = React.useState<Date | null>(defaultValue);
  const selected = controlledValue !== undefined ? controlledValue : internalValue;

  const anchor = selected ?? new Date();
  const [viewYear, setViewYear] = React.useState(anchor.getFullYear());
  const [viewMonth, setViewMonth] = React.useState(anchor.getMonth());

  const today = React.useMemo(() => new Date(), []);

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const cells: (Date | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(viewYear, viewMonth, d));
  while (cells.length % 7 !== 0) cells.push(null);

  const goMonth = (delta: number) => {
    playSound("page-turn", 0.22);
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  const handleSelect = (date: Date) => {
    playSound("pencil-tick", 0.3);
    if (controlledValue === undefined) setInternalValue(date);
    onValueChange?.(date);
  };

  const weekdays = locale === "vi" ? WEEKDAYS_VI : WEEKDAYS_EN;
  const monthName = locale === "vi" ? MONTHS_VI[viewMonth] : MONTHS_EN[viewMonth];

  return (
    <div
      className={cn("folio-sheet w-full max-w-[300px] p-3.5 select-none", className)}
      role="application"
      aria-label="Calendar"
    >
      {/* Tear-off top bar */}
      <div className="flex items-center justify-between border-b border-[var(--folio-rule)] pb-2.5 mb-2.5">
        <button
          type="button"
          onClick={() => goMonth(-1)}
          aria-label="Previous month"
          className="folio-focus inline-flex h-7 w-7 items-center justify-center rounded-[var(--folio-radius-sm)] border border-[var(--folio-rule)] bg-[var(--folio-surface-alt)] text-xs hover:border-[var(--folio-border)] cursor-pointer"
        >
          ←
        </button>

        <div className="text-center">
          <div className="folio-font-display text-sm font-bold text-[var(--folio-fg)] leading-tight">
            {monthName}
          </div>
          <div className="folio-font-mono text-[10px] tracking-[0.14em] text-[var(--folio-muted)]">
            {viewYear}
          </div>
        </div>

        <button
          type="button"
          onClick={() => goMonth(1)}
          aria-label="Next month"
          className="folio-focus inline-flex h-7 w-7 items-center justify-center rounded-[var(--folio-radius-sm)] border border-[var(--folio-rule)] bg-[var(--folio-surface-alt)] text-xs hover:border-[var(--folio-border)] cursor-pointer"
        >
          →
        </button>
      </div>

      {/* Weekday header */}
      <div className="grid grid-cols-7 gap-1 mb-1">
        {weekdays.map((wd) => (
          <div
            key={wd}
            className="text-center folio-font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--folio-muted)] py-1"
          >
            {wd}
          </div>
        ))}
      </div>

      {/* Days grid */}
      <div className="grid grid-cols-7 gap-1">
        {cells.map((date, idx) => {
          if (!date) {
            return <div key={`empty-${idx}`} className="h-8" />;
          }
          const isSelected = sameDay(selected, date);
          const isToday = sameDay(today, date);
          const isHighlighted = highlightedDates.some((h) => sameDay(h, date));

          return (
            <button
              key={date.toISOString()}
              type="button"
              onClick={() => handleSelect(date)}
              aria-pressed={isSelected}
              className={cn(
                "folio-focus relative h-8 w-full rounded-[var(--folio-radius-sm)] folio-font-mono text-xs tabular-nums transition-colors cursor-pointer flex items-center justify-center",
                isSelected
                  ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] font-bold border border-[var(--folio-border)]"
                  : isToday
                    ? "border border-[var(--folio-accent)] text-[var(--folio-accent)] font-semibold bg-[var(--folio-surface-alt)]"
                    : "text-[var(--folio-fg)] hover:bg-[var(--folio-surface-alt)]",
              )}
            >
              {date.getDate()}
              {isHighlighted && !isSelected && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 h-1 w-1 rounded-full bg-[var(--folio-accent-2)]"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
