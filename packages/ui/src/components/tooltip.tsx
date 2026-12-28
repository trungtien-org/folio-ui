/**
 * @registry
 * name="tooltip"
 * type="ui"
 * title="Tooltip"
 * description="Accessible Base UI marginalia tooltip on hover or focus."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import { cn } from "../lib/cn";

export const TooltipProvider = BaseTooltip.Provider;
export const Tooltip = BaseTooltip.Root;
export const TooltipTrigger = BaseTooltip.Trigger;

export function TooltipContent({
  className,
  sideOffset = 6,
  children,
  ...props
}: Omit<React.ComponentPropsWithoutRef<typeof BaseTooltip.Popup>, "className"> & {
  className?: string;
  sideOffset?: number;
}) {
  return (
    <BaseTooltip.Portal>
      <BaseTooltip.Positioner sideOffset={sideOffset} className="z-50">
        <BaseTooltip.Popup
          className={cn(
            "px-2.5 py-1.5 text-xs folio-font-mono bg-[var(--folio-fg)] text-[var(--folio-bg)] rounded-[var(--folio-radius-sm)] shadow-md",
            className,
          )}
          {...props}
        >
          {children}
        </BaseTooltip.Popup>
      </BaseTooltip.Positioner>
    </BaseTooltip.Portal>
  );
}
