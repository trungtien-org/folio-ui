/**
 * @registry
 * name="date-picker"
 * type="ui"
 * title="Date Picker"
 * description="Archival publication date selector pairing a tactile ruled trigger with the tear-off Calendar sheet."
 * registryDependencies="calendar"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";
import { Calendar } from "./calendar";

export interface DatePickerProps {
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (date: Date | null) => void;
  placeholder?: string;
  locale?: "en" | "vi";
  disabled?: boolean;
  className?: string;
}

function formatDate(date: Date, locale: "en" | "vi"): string {
  try {
    return new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(date);
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

export function DatePicker({
  value: controlledValue,
  defaultValue = null,
  onValueChange,
  placeholder,
  locale = "en",
  disabled = false,
  className,
}: DatePickerProps) {
  const { playSound } = useFolio();
  const [internal, setInternal] = React.useState<Date | null>(defaultValue);
  const [open, setOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const selected = controlledValue !== undefined ? controlledValue : internal;

  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleSelect = (date: Date) => {
    if (controlledValue === undefined) setInternal(date);
    onValueChange?.(date);
    setOpen(false);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    playSound("paper-tear", 0.2);
    if (controlledValue === undefined) setInternal(null);
    onValueChange?.(null);
  };

  return (
    <div ref={containerRef} className={cn("relative inline-block w-full max-w-xs", className)}>
      <button
        type="button"
        disabled={disabled}
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => {
          playSound("ink-click", 0.2);
          setOpen((v) => !v);
        }}
        className="folio-focus flex h-10 w-full items-center justify-between gap-2 px-3 text-sm bg-[var(--folio-surface)] text-[var(--folio-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] shadow-[var(--folio-shadow)] hover:bg-[var(--folio-surface-alt)] cursor-pointer disabled:opacity-50"
      >
        <span className="inline-flex items-center gap-2 truncate">
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="shrink-0 text-[var(--folio-accent)]"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M16 3v4M8 3v4M3 10h18" />
          </svg>
          <span className={selected ? "folio-font-mono text-xs font-medium" : "text-[var(--folio-muted)] text-xs"}>
            {selected
              ? formatDate(selected, locale)
              : (placeholder ?? (locale === "vi" ? "Chọn ngày xuất bản..." : "Select publication date..."))}
          </span>
        </span>
        {selected ? (
          <span
            role="button"
            tabIndex={0}
            aria-label="Clear date"
            onClick={handleClear}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleClear(e as unknown as React.MouseEvent);
              }
            }}
            className="text-xs text-[var(--folio-muted)] hover:text-[var(--folio-danger)] px-1"
          >
            ✕
          </span>
        ) : (
          <span className="text-[10px] text-[var(--folio-muted)]">▾</span>
        )}
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-2 z-50">
          <Calendar value={selected} onValueChange={handleSelect} locale={locale} />
        </div>
      )}
    </div>
  );
}
