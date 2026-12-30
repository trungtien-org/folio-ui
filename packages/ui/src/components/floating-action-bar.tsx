/**
 * @registry
 * name="floating-action-bar"
 * type="ui"
 * title="Floating Action Bar"
 * description="Contextual bulk-selection toolbar with flex centering, safe-area padding, Escape dismissal, and asymmetric open/close motion."
 * registryDependencies="folio-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface FloatingActionItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  variant?: "default" | "accent" | "danger";
  disabled?: boolean;
  onSelect: () => void;
}

export interface FloatingActionBarProps {
  open: boolean;
  count: number;
  countLabel?: (count: number) => string;
  actions: readonly FloatingActionItem[];
  onClear: () => void;
  clearLabel?: string;
  position?: "fixed" | "sticky" | "inline";
  ariaLabel?: string;
  className?: string;
}

export function FloatingActionBar({
  open,
  count,
  countLabel = (n) => `${n} selected`,
  actions,
  onClear,
  clearLabel = "Clear selection",
  position = "fixed",
  ariaLabel = "Selection actions",
  className,
}: FloatingActionBarProps) {
  const { playSound } = useFolio();

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        playSound("page-turn", 0.14);
        onClear();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClear, playSound]);

  const wrapperClass =
    position === "fixed"
      ? "fixed inset-x-0 bottom-0 z-40 pointer-events-none flex justify-center px-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))]"
      : position === "sticky"
        ? "sticky bottom-4 z-30 pointer-events-none flex justify-center px-2"
        : "flex justify-center w-full";

  return (
    <div className={wrapperClass}>
      <div
        role="toolbar"
        aria-label={ariaLabel}
        aria-hidden={!open}
        data-open={open ? "true" : "false"}
        className={cn(
          "folio-action-bar pointer-events-auto inline-flex flex-wrap sm:flex-nowrap items-center gap-2 max-w-full px-3 py-2",
          className,
        )}
      >
        <span
          role="status"
          aria-live="polite"
          className="folio-num folio-font-mono text-xs font-semibold px-2 py-1 rounded-[var(--folio-radius-inner)] bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] whitespace-nowrap"
        >
          {countLabel(count)}
        </span>

        <div className="flex flex-wrap items-center gap-1.5">
          {actions.map((action) => (
            <button
              key={action.id}
              type="button"
              disabled={action.disabled || !open}
              onClick={() => {
                playSound("ink-click", 0.18);
                action.onSelect();
              }}
              className={cn(
                "folio-press folio-focus folio-touch-target inline-flex items-center gap-1.5 min-h-8 px-2.5 text-xs font-semibold rounded-[var(--folio-radius-inner)] border cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap",
                action.variant === "accent"
                  ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)]"
                  : action.variant === "danger"
                    ? "bg-[var(--folio-danger)] text-[var(--folio-accent-fg)] border-[var(--folio-border)]"
                    : "bg-[var(--folio-surface)] text-[var(--folio-fg)] border-[var(--folio-border)] hover:bg-[var(--folio-surface-alt)]",
              )}
            >
              {action.icon && (
                <span aria-hidden="true" className="inline-flex shrink-0">
                  {action.icon}
                </span>
              )}
              <span>{action.label}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          disabled={!open}
          onClick={() => {
            playSound("page-turn", 0.14);
            onClear();
          }}
          aria-label={clearLabel}
          className="folio-focus folio-touch-target inline-flex h-8 w-8 items-center justify-center rounded-[var(--folio-radius-inner)] border border-[var(--folio-rule)] bg-transparent text-xs opacity-80 hover:opacity-100 cursor-pointer shrink-0"
        >
          <span aria-hidden="true">✕</span>
        </button>
      </div>
    </div>
  );
}
