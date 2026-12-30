/**
 * @registry
 * name="dialog"
 * type="ui"
 * title="Dialog"
 * description="Accessible Base UI printed-sheet modal dialog with archival backdrop."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { cn } from "../lib/cn";

export const Dialog = BaseDialog.Root;
export const DialogTrigger = BaseDialog.Trigger;
export const DialogClose = BaseDialog.Close;

export interface DialogContentProps
  extends Omit<React.ComponentPropsWithoutRef<typeof BaseDialog.Popup>, "className" | "title"> {
  className?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
}

export function DialogContent({
  className,
  title,
  description,
  children,
  ...props
}: DialogContentProps) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px]" />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <BaseDialog.Popup
          className={cn(
            "folio-sheet-elevated folio-dialog-popup pointer-events-auto w-[min(92vw,520px)] max-w-full p-6 outline-none focus-visible:outline-2 focus-visible:outline-[var(--folio-accent)]",
            className,
          )}
          {...props}
        >
          {(title || description) && (
            <div className="mb-4 pb-3 border-b border-[var(--folio-rule)] flex items-start justify-between gap-4">
              <div>
                {title && (
                  <BaseDialog.Title className="folio-font-display text-xl font-semibold text-[var(--folio-fg)]">
                    {title}
                  </BaseDialog.Title>
                )}
                {description && (
                  <BaseDialog.Description className="text-sm text-[var(--folio-muted)] mt-1">
                    {description}
                  </BaseDialog.Description>
                )}
              </div>
              <BaseDialog.Close
                aria-label="Close"
                className="folio-focus h-8 w-8 inline-flex items-center justify-center rounded-[var(--folio-radius-sm)] border border-[var(--folio-rule)] text-[var(--folio-muted)] hover:text-[var(--folio-fg)] cursor-pointer"
              >
                ✕
              </BaseDialog.Close>
            </div>
          )}
          {children}
        </BaseDialog.Popup>
      </div>
    </BaseDialog.Portal>
  );
}
