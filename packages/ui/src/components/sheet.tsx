/**
 * @registry
 * name="sheet"
 * type="ui"
 * title="Sheet"
 * description="Slide-out editorial folio drawer powered by Base UI Dialog."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { cn } from "../lib/cn";

export const Sheet = BaseDialog.Root;
export const SheetTrigger = BaseDialog.Trigger;
export const SheetClose = BaseDialog.Close;

export function SheetContent({
  side = "right",
  title,
  description,
  className,
  children,
}: {
  side?: "left" | "right";
  title?: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px]" />
      <BaseDialog.Popup
        className={cn(
          "folio-sheet-elevated fixed top-0 bottom-0 z-50 w-[min(92vw,380px)] p-6 overflow-y-auto outline-none focus-visible:outline-2 focus-visible:outline-[var(--folio-accent)] rounded-none",
          side === "right" ? "right-0 border-l" : "left-0 border-r",
          className,
        )}
      >
        <div className="flex items-start justify-between gap-4 pb-4 mb-4 border-b border-[var(--folio-rule)]">
          <div>
            {title && (
              <BaseDialog.Title className="folio-font-display text-lg font-semibold text-[var(--folio-fg)]">
                {title}
              </BaseDialog.Title>
            )}
            {description && (
              <BaseDialog.Description className="text-xs text-[var(--folio-muted)] mt-1">
                {description}
              </BaseDialog.Description>
            )}
          </div>
          <BaseDialog.Close
            aria-label="Close"
            className="folio-focus h-8 w-8 inline-flex items-center justify-center border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] text-[var(--folio-muted)] hover:text-[var(--folio-fg)] cursor-pointer"
          >
            ✕
          </BaseDialog.Close>
        </div>
        {children}
      </BaseDialog.Popup>
    </BaseDialog.Portal>
  );
}
