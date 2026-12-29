/**
 * @registry
 * name="index-card"
 * type="block"
 * title="Index Card"
 * description="Archival library index card and tabbed IndexCardDeck with catalog rules and red header line."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface IndexCardProps extends React.HTMLAttributes<HTMLDivElement> {
  tabLabel: string;
  catalogNo?: string;
  title: string;
  ruled?: boolean;
  tabColor?: "accent" | "ink2" | "ink3";
}

export function IndexCard({
  tabLabel,
  catalogNo,
  title,
  ruled = true,
  tabColor = "accent",
  className,
  children,
  ...props
}: IndexCardProps) {
  const tabBg =
    tabColor === "ink2"
      ? "bg-[var(--folio-accent-2)] text-white"
      : tabColor === "ink3"
        ? "bg-[var(--folio-accent-3)] text-[var(--folio-accent-3-fg)]"
        : "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)]";

  return (
    <div className={cn("relative pt-6", className)} {...props}>
      <div
        className={cn(
          "absolute top-0 left-3 inline-flex items-center px-3 h-6 text-[11px] folio-font-mono font-semibold uppercase tracking-wider border border-b-0 border-[var(--folio-border)] rounded-t-[var(--folio-radius)]",
          tabBg,
        )}
      >
        {tabLabel}
      </div>
      <div className="folio-sheet overflow-hidden">
        <div className="flex items-baseline justify-between gap-3 px-4 py-2.5 border-b-2 border-[var(--folio-accent)]/65 bg-[var(--folio-surface)]">
          <h4 className="folio-font-display font-semibold text-base text-[var(--folio-fg)]">
            {title}
          </h4>
          {catalogNo && (
            <span className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
              {catalogNo}
            </span>
          )}
        </div>
        <div
          className={cn(
            "px-4 py-3.5 text-sm leading-7 text-[var(--folio-fg)]",
            ruled &&
              "bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_27px,var(--folio-rule)_27px,var(--folio-rule)_28px)]",
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export interface IndexDeckEntry {
  id: string;
  tabLabel: string;
  catalogNo?: string;
  title: string;
  content: React.ReactNode;
}

export function IndexCardDeck({
  entries,
  defaultActiveId,
  className,
}: {
  entries: readonly IndexDeckEntry[];
  defaultActiveId?: string;
  className?: string;
}) {
  const { playSound } = useFolio();
  const [activeId, setActiveId] = React.useState(defaultActiveId ?? entries[0]?.id ?? "");
  const active = entries.find((e) => e.id === activeId) ?? entries[0];

  if (!active) return null;

  return (
    <div className={cn("w-full", className)}>
      <div className="flex flex-wrap items-end gap-1 pl-2" role="tablist">
        {entries.map((entry) => {
          const selected = entry.id === active.id;
          return (
            <button
              key={entry.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => {
                playSound("page-turn", 0.25);
                setActiveId(entry.id);
              }}
              className={cn(
                "folio-focus folio-font-mono text-[11px] uppercase tracking-wider px-3 py-1.5 border border-b-0 border-[var(--folio-border)] rounded-t-[var(--folio-radius)] cursor-pointer transition-colors",
                selected
                  ? "bg-[var(--folio-surface)] text-[var(--folio-accent)] font-semibold translate-y-[1px] z-10"
                  : "bg-[var(--folio-surface-alt)] text-[var(--folio-muted)] hover:text-[var(--folio-fg)]",
              )}
            >
              {entry.tabLabel}
            </button>
          );
        })}
      </div>
      <div className="folio-sheet overflow-hidden">
        <div className="flex items-baseline justify-between gap-3 px-4 py-2.5 border-b-2 border-[var(--folio-accent)]/65">
          <h4 className="folio-font-display font-semibold text-base text-[var(--folio-fg)]">
            {active.title}
          </h4>
          {active.catalogNo && (
            <span className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
              {active.catalogNo}
            </span>
          )}
        </div>
        <div className="px-4 py-4 text-sm leading-7 text-[var(--folio-fg)] bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_27px,var(--folio-rule)_27px,var(--folio-rule)_28px)]">
          {active.content}
        </div>
      </div>
    </div>
  );
}
