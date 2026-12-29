/**
 * @registry
 * name="project-checklist"
 * type="block"
 * title="Project Checklist"
 * description="Pre-press proofing & QA checklist with pencil strikethrough marks, completion meter, and interactive PASS rubber stamp."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface ChecklistItem {
  id: string;
  label: string;
  spec?: string;
  checked: boolean;
}

export interface ProjectChecklistProps {
  title?: string;
  code?: string;
  initialItems?: ChecklistItem[];
  className?: string;
}

const DEFAULT_ITEMS: ChecklistItem[] = [
  { id: "c1", label: "Verify WCAG AAA contrast across all 10 paper palettes", spec: "> 13:1", checked: true },
  { id: "c2", label: "Inspect Vietnamese stacked diacritics (ế, ắ, ộ, ử)", spec: "1.82 leading", checked: true },
  { id: "c3", label: "Check 180×180 tiled SVG paper grain performance", spec: "60fps scroll", checked: true },
  { id: "c4", label: "Sign off final Risograph duotone registration offset", spec: "+3px / +2px", checked: false },
];

export function ProjectChecklist({
  title = "Pre-Press Proofing Sheet",
  code = "QA-SLIP · #14",
  initialItems = DEFAULT_ITEMS,
  className,
}: ProjectChecklistProps) {
  const { playSound } = useFolio();
  const [items, setItems] = React.useState<ChecklistItem[]>(initialItems);
  const [stamped, setStamped] = React.useState(false);

  const doneCount = items.filter((i) => i.checked).length;
  const allDone = items.length > 0 && doneCount === items.length;
  const pct = items.length ? Math.round((doneCount / items.length) * 100) : 0;

  const toggle = (id: string) => {
    playSound("pencil-tick", 0.28);
    setStamped(false);
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, checked: !i.checked } : i)));
  };

  return (
    <div className={cn("folio-sheet p-5 space-y-4 relative overflow-hidden", className)}>
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--folio-rule)] pb-3">
        <div>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            {code}
          </span>
          <h3 className="folio-font-display text-lg font-bold text-[var(--folio-fg)]">{title}</h3>
        </div>

        <div className="flex items-center gap-2">
          <span className="folio-font-mono text-xs font-bold tabular-nums text-[var(--folio-fg)]">
            {doneCount}/{items.length} ({pct}%)
          </span>
          {stamped && (
            <span className="folio-animate-stamp folio-font-mono text-[11px] font-bold uppercase tracking-[0.16em] px-2 py-0.5 border-2 border-dashed border-[var(--folio-success)] text-[var(--folio-success)] rounded-[2px]">
              PASS · OK
            </span>
          )}
        </div>
      </div>

      <div className="h-1.5 w-full rounded-full bg-[var(--folio-surface-alt)] border border-[var(--folio-rule)] overflow-hidden">
        <div
          className="h-full bg-[var(--folio-success)] transition-[transform,box-shadow,border-color,background-color,color] duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      <ul className="divide-y divide-[var(--folio-rule)]">
        {items.map((item) => (
          <li key={item.id} className="py-2.5 flex items-start justify-between gap-3">
            <label className="flex items-start gap-2.5 cursor-pointer flex-1">
              <input
                type="checkbox"
                checked={item.checked}
                onChange={() => toggle(item.id)}
                className="mt-0.5 accent-[var(--folio-accent)] cursor-pointer"
              />
              <span
                className={cn(
                  "text-xs sm:text-sm leading-snug transition-colors",
                  item.checked
                    ? "line-through text-[var(--folio-muted)]"
                    : "text-[var(--folio-fg)] font-medium",
                )}
              >
                {item.label}
              </span>
            </label>
            {item.spec && (
              <span className="folio-font-mono text-[11px] text-[var(--folio-muted)] shrink-0">
                {item.spec}
              </span>
            )}
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between pt-2 border-t border-[var(--folio-rule)]">
        <span className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
          {allDone ? "All checks verified — ready to stamp" : "Complete all checks to unlock PASS stamp"}
        </span>
        <button
          type="button"
          disabled={!allDone}
          onClick={() => {
            playSound("stamp-thud", 0.5);
            setStamped(true);
          }}
          className="folio-focus folio-press px-3 py-1.5 folio-font-mono text-xs font-bold uppercase tracking-[0.08em] bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] disabled:opacity-40 cursor-pointer"
        >
          Stamp PASS
        </button>
      </div>
    </div>
  );
}
