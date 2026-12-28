/**
 * @registry
 * name="toggle-group"
 * type="ui"
 * title="Toggle Group"
 * description="Accessible Base UI press-plate segmented toggle group."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import { cn } from "../lib/cn";

export function ToggleGroup({
  className,
  ...props
}: Omit<React.ComponentPropsWithoutRef<typeof BaseToggleGroup>, "className"> & {
  className?: string;
}) {
  return (
    <BaseToggleGroup
      className={cn(
        "inline-flex items-center border border-[var(--folio-border)] rounded-[var(--folio-radius)] bg-[var(--folio-surface-alt)] p-0.5 gap-0.5",
        className,
      )}
      {...props}
    />
  );
}

export function ToggleGroupItem({
  className,
  ...props
}: Omit<React.ComponentPropsWithoutRef<typeof BaseToggle>, "className"> & {
  className?: string;
}) {
  return (
    <BaseToggle
      className={cn(
        "folio-focus px-3 py-1.5 text-xs folio-font-mono rounded-[var(--folio-radius-sm)] text-[var(--folio-muted)] cursor-pointer transition-colors hover:text-[var(--folio-fg)] data-[pressed]:bg-[var(--folio-surface)] data-[pressed]:text-[var(--folio-fg)] data-[pressed]:font-semibold data-[pressed]:shadow-xs",
        className,
      )}
      {...props}
    />
  );
}
