/**
 * @registry
 * name="scroll-area"
 * type="ui"
 * title="Scroll Area"
 * description="Accessible Base UI archival scrollable viewport with slim hairline scrollbar."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
import { cn } from "../lib/cn";

export function ScrollArea({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <BaseScrollArea.Root className={cn("relative overflow-hidden", className)}>
      <BaseScrollArea.Viewport className="h-full w-full overflow-auto pr-2">
        {children}
      </BaseScrollArea.Viewport>
      <BaseScrollArea.Scrollbar
        orientation="vertical"
        className="flex w-2 touch-none select-none p-0.5"
      >
        <BaseScrollArea.Thumb className="flex-1 rounded-full bg-[var(--folio-border)]/45 hover:bg-[var(--folio-accent)]" />
      </BaseScrollArea.Scrollbar>
    </BaseScrollArea.Root>
  );
}
