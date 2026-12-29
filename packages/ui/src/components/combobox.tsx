/**
 * @registry
 * name="combobox"
 * type="ui"
 * title="Combobox"
 * description="Searchable archival index-card combobox with live filtering, keyboard navigation, and clearable selection."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface ComboboxOption {
  value: string;
  label: string;
  meta?: string;
}

export interface ComboboxProps {
  options: ComboboxOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  className?: string;
}

export function Combobox({
  options,
  value: controlledValue,
  defaultValue = "",
  onValueChange,
  placeholder = "Select from index...",
  searchPlaceholder = "Filter catalog...",
  emptyText = "No matching entries.",
  className,
}: ComboboxProps) {
  const { playSound } = useFolio();
  const [internal, setInternal] = React.useState(defaultValue);
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [activeIdx, setActiveIdx] = React.useState(0);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const selectedValue = controlledValue !== undefined ? controlledValue : internal;
  const selectedOption = options.find((o) => o.value === selectedValue);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (o) =>
        o.label.toLowerCase().includes(q) ||
        o.value.toLowerCase().includes(q) ||
        (o.meta ?? "").toLowerCase().includes(q),
    );
  }, [options, query]);

  React.useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  React.useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  const choose = (val: string) => {
    playSound("pencil-tick", 0.25);
    if (controlledValue === undefined) setInternal(val);
    onValueChange?.(val);
    setOpen(false);
    setQuery("");
  };

  return (
    <div ref={containerRef} className={cn("relative w-full max-w-xs", className)}>
      <button
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => {
          playSound("ink-click", 0.2);
          setOpen((v) => !v);
        }}
        className="folio-focus flex h-10 w-full items-center justify-between gap-2 px-3 text-sm bg-[var(--folio-surface)] text-[var(--folio-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] shadow-[var(--folio-shadow)] hover:bg-[var(--folio-surface-alt)] cursor-pointer"
      >
        <span className={selectedOption ? "truncate font-medium" : "truncate text-[var(--folio-muted)]"}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <span className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
          {open ? "▴" : "▾"}
        </span>
      </button>

      {open && (
        <div className="folio-sheet-elevated absolute left-0 right-0 top-full mt-1.5 z-50 overflow-hidden">
          <div className="p-2 border-b border-[var(--folio-rule)] bg-[var(--folio-surface-alt)]">
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  setOpen(false);
                } else if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setActiveIdx((i) => Math.min(filtered.length - 1, i + 1));
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setActiveIdx((i) => Math.max(0, i - 1));
                } else if (e.key === "Enter" && filtered[activeIdx]) {
                  e.preventDefault();
                  choose(filtered[activeIdx].value);
                }
              }}
              placeholder={searchPlaceholder}
              className="w-full bg-[var(--folio-surface)] text-xs px-2.5 py-1.5 border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] text-[var(--folio-fg)] placeholder:text-[var(--folio-muted)] focus:outline-none focus-visible:outline-2 focus-visible:outline-[var(--folio-accent)] focus:border-[var(--folio-accent)]"
            />
          </div>

          <ul role="listbox" className="max-h-52 overflow-y-auto py-1">
            {filtered.length === 0 ? (
              <li className="px-3 py-4 text-center text-xs text-[var(--folio-muted)] folio-font-mono">
                {emptyText}
              </li>
            ) : (
              filtered.map((opt, idx) => {
                const isSelected = opt.value === selectedValue;
                const isActive = idx === activeIdx;
                return (
                  <li key={opt.value} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => choose(opt.value)}
                      className={cn(
                        "w-full flex items-center justify-between gap-2 px-3 py-2 text-left text-xs transition-colors cursor-pointer",
                        isActive
                          ? "bg-[var(--folio-surface-alt)] text-[var(--folio-fg)]"
                          : "text-[var(--folio-fg)]",
                        isSelected && "font-semibold text-[var(--folio-accent)]",
                      )}
                    >
                      <span className="truncate">{opt.label}</span>
                      <span className="flex items-center gap-1.5 shrink-0">
                        {opt.meta && (
                          <span className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
                            {opt.meta}
                          </span>
                        )}
                        {isSelected && <span>✓</span>}
                      </span>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
