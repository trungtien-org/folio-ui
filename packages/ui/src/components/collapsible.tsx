/**
 * @registry
 * name="collapsible"
 * type="ui"
 * title="Collapsible"
 * description="Accessible Base UI expandable archival foldout section."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import { cn } from "../lib/cn";

export const Collapsible = BaseCollapsible.Root;

export function CollapsibleTrigger({
  className,
  ...props
}: Omit<React.ComponentPropsWithoutRef<typeof BaseCollapsible.Trigger>, "className"> & {
  className?: string;
}) {
  return (
    <BaseCollapsible.Trigger
      className={cn(
        "folio-focus inline-flex items-center gap-2 text-sm font-medium text-[var(--folio-fg)] hover:text-[var(--folio-accent)] cursor-pointer",
        className,
      )}
      {...props}
    />
  );
}

export function CollapsibleContent({
  className,
  ...props
}: Omit<React.ComponentPropsWithoutRef<typeof BaseCollapsible.Panel>, "className"> & {
  className?: string;
}) {
  return <BaseCollapsible.Panel className={cn("mt-2", className)} {...props} />;
}
