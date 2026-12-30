/**
 * @registry
 * name="drawer"
 * type="ui"
 * title="Drawer"
 * description="Tactile archival filing drawer sliding from the bottom or side with paper pull-handle and keyboard ESC dismissal."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  side?: "bottom" | "right" | "left";
  title?: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

export function Drawer({
  open,
  onOpenChange,
  side = "bottom",
  title,
  description,
  children,
  footer,
  className,
}: DrawerProps) {
  const { playSound } = useFolio();

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        playSound("page-turn", 0.2);
        onOpenChange(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange, playSound]);

  if (!open) return null;

  const panelPosition =
    side === "right"
      ? "inset-y-0 right-0 w-full max-w-md border-l"
      : side === "left"
        ? "inset-y-0 left-0 w-full max-w-md border-r"
        : "inset-x-0 bottom-0 max-h-[82vh] max-h-[82dvh] border-t rounded-t-[var(--folio-radius-lg)] pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))]";

  return (
    <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label={title ?? "Archival Drawer"}>
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close drawer"
        tabIndex={-1}
        className="fixed inset-0 w-full h-full border-0 bg-black/45 backdrop-blur-[1px] cursor-default"
        onClick={() => {
          playSound("page-turn", 0.2);
          onOpenChange(false);
        }}
      />

      {/* Filing Drawer Panel */}
      <div
        className={cn(
          "fixed z-10 flex flex-col bg-[var(--folio-surface)] text-[var(--folio-fg)] border-[var(--folio-border)] shadow-[var(--folio-shadow-elevated)]",
          panelPosition,
          className,
        )}
      >
        {side === "bottom" && (
          <div className="flex justify-center pt-2.5 pb-1">
            <span className="h-1 w-12 rounded-full bg-[var(--folio-rule)]" />
          </div>
        )}

        <div className="flex items-start justify-between gap-4 px-5 py-3.5 border-b border-[var(--folio-rule)]">
          <div>
            {title && (
              <h3 className="folio-font-display text-lg font-bold text-[var(--folio-fg)] leading-tight">
                {title}
              </h3>
            )}
            {description && (
              <p className="text-xs text-[var(--folio-muted)] mt-0.5">{description}</p>
            )}
          </div>
          <button
            type="button"
            aria-label="Close drawer"
            onClick={() => {
              playSound("page-turn", 0.2);
              onOpenChange(false);
            }}
            className="folio-focus inline-flex h-7 w-7 items-center justify-center rounded-[var(--folio-radius-sm)] border border-[var(--folio-rule)] text-xs hover:bg-[var(--folio-surface-alt)] cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">{children}</div>

        {footer && (
          <div className="px-5 py-3 border-t border-[var(--folio-rule)] bg-[var(--folio-surface-alt)] flex items-center justify-end gap-2">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
