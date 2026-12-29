/**
 * @registry
 * name="hover-card"
 * type="ui"
 * title="Hover Card"
 * description="Accessible Base UI citation/glossary preview card on hover."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import { cn } from "../lib/cn";

export const HoverCard = BasePreviewCard.Root;
export const HoverCardTrigger = BasePreviewCard.Trigger;

export function HoverCardContent({
  className,
  sideOffset = 8,
  children,
}: {
  className?: string;
  sideOffset?: number;
  children: React.ReactNode;
}) {
  return (
    <BasePreviewCard.Portal>
      <BasePreviewCard.Positioner sideOffset={sideOffset} className="z-50">
        <BasePreviewCard.Popup
          className={cn("folio-sheet-elevated w-72 p-4 text-sm outline-none focus-visible:outline-2 focus-visible:outline-[var(--folio-accent)]", className)}
        >
          {children}
        </BasePreviewCard.Popup>
      </BasePreviewCard.Positioner>
    </BasePreviewCard.Portal>
  );
}
