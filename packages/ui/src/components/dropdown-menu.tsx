/**
 * @registry
 * name="dropdown-menu"
 * type="ui"
 * title="Dropdown Menu"
 * description="Accessible Base UI press-index dropdown menu with keyboard navigation."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Menu as BaseMenu } from "@base-ui/react/menu";
import { cn } from "../lib/cn";

export const DropdownMenu = BaseMenu.Root;
export const DropdownMenuTrigger = BaseMenu.Trigger;

export function DropdownMenuContent({
  className,
  sideOffset = 6,
  children,
  ...props
}: Omit<React.ComponentPropsWithoutRef<typeof BaseMenu.Popup>, "className"> & {
  className?: string;
  sideOffset?: number;
}) {
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner sideOffset={sideOffset} className="z-50">
        <BaseMenu.Popup
          className={cn(
            "folio-sheet-elevated min-w-[190px] p-1.5 text-sm outline-none focus-visible:outline-2 focus-visible:outline-[var(--folio-accent)]",
            className,
          )}
          {...props}
        >
          {children}
        </BaseMenu.Popup>
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

export function DropdownMenuItem({
  className,
  ...props
}: Omit<React.ComponentPropsWithoutRef<typeof BaseMenu.Item>, "className"> & {
  className?: string;
}) {
  return (
    <BaseMenu.Item
      className={cn(
        "flex items-center justify-between gap-2 px-2.5 py-2 text-sm text-[var(--folio-fg)] rounded-[var(--folio-radius-sm)] cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-[var(--folio-accent)] data-[highlighted]:bg-[var(--folio-surface-alt)] data-[highlighted]:text-[var(--folio-accent)]",
        className,
      )}
      {...props}
    />
  );
}

export function DropdownMenuSeparator({ className }: { className?: string }) {
  return <BaseMenu.Separator className={cn("my-1 h-px bg-[var(--folio-rule)]", className)} />;
}
