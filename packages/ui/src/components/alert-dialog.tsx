/**
 * @registry
 * name="alert-dialog"
 * type="ui"
 * title="Alert Dialog"
 * description="Accessible Base UI confirmation sheet for high-consequence actions."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import { cn } from "../lib/cn";

export const AlertDialog = BaseAlertDialog.Root;
export const AlertDialogTrigger = BaseAlertDialog.Trigger;
export const AlertDialogClose = BaseAlertDialog.Close;

export function AlertDialogContent({
  className,
  title,
  description,
  children,
  ...props
}: Omit<React.ComponentPropsWithoutRef<typeof BaseAlertDialog.Popup>, "className"> & {
  className?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
}) {
  return (
    <BaseAlertDialog.Portal>
      <BaseAlertDialog.Backdrop className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px]" />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <BaseAlertDialog.Popup
          className={cn(
            "folio-sheet-elevated pointer-events-auto w-[min(92vw,440px)] p-6 outline-none focus-visible:outline-2 focus-visible:outline-[var(--folio-accent)]",
            className,
          )}
          {...props}
        >
          <BaseAlertDialog.Title className="folio-font-display text-lg font-semibold text-[var(--folio-fg)]">
            {title}
          </BaseAlertDialog.Title>
          {description && (
            <BaseAlertDialog.Description className="text-sm text-[var(--folio-muted)] mt-2 leading-relaxed">
              {description}
            </BaseAlertDialog.Description>
          )}
          <div className="mt-5 flex items-center justify-end gap-2.5">{children}</div>
        </BaseAlertDialog.Popup>
      </div>
    </BaseAlertDialog.Portal>
  );
}
