/**
 * @registry
 * name="popover"
 * type="ui"
 * title="Popover"
 * description="Accessible Base UI floating paper note popover."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Popover as BasePopover } from "@base-ui/react/popover";
import { cn } from "../lib/cn";

export const Popover = BasePopover.Root;
export const PopoverTrigger = BasePopover.Trigger;

export function PopoverContent({
  className,
  sideOffset = 8,
  children,
  ...props
}: Omit<React.ComponentPropsWithoutRef<typeof BasePopover.Popup>, "className"> & {
  className?: string;
  sideOffset?: number;
}) {
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner sideOffset={sideOffset} className="z-50">
        <BasePopover.Popup
          className={cn(
            "folio-sheet-elevated folio-popover-popup w-72 max-w-[calc(100vw-2rem)] p-4 text-sm text-[var(--folio-fg)] outline-none focus-visible:outline-2 focus-visible:outline-[var(--folio-accent)]",
            className,
          )}
          {...props}
        >
          {children}
        </BasePopover.Popup>
      </BasePopover.Positioner>
    </BasePopover.Portal>
  );
}
