/**
 * @registry
 * name="tabs"
 * type="ui"
 * title="Tabs"
 * description="Accessible Base UI editorial index-folder tabs with crisp ink underline."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export function Tabs({
  className,
  onValueChange,
  ...props
}: Omit<React.ComponentPropsWithoutRef<typeof BaseTabs.Root>, "className"> & {
  className?: string;
}) {
  const { playSound } = useFolio();
  return (
    <BaseTabs.Root
      onValueChange={(value, details) => {
        playSound("page-turn", 0.2);
        onValueChange?.(value, details);
      }}
      className={cn("w-full", className)}
      {...props}
    />
  );
}

export function TabsList({
  className,
  ...props
}: Omit<React.ComponentPropsWithoutRef<typeof BaseTabs.List>, "className"> & {
  className?: string;
}) {
  return (
    <BaseTabs.List
      className={cn(
        "inline-flex flex-wrap items-center gap-1 border-b border-[var(--folio-border)] w-full",
        className,
      )}
      {...props}
    />
  );
}

export function TabsTrigger({
  className,
  ...props
}: Omit<React.ComponentPropsWithoutRef<typeof BaseTabs.Tab>, "className"> & {
  className?: string;
}) {
  return (
    <BaseTabs.Tab
      className={cn(
        "folio-focus px-3.5 py-2 text-xs font-mono uppercase tracking-[0.06em] text-[var(--folio-muted)] border-b-2 border-transparent -mb-px cursor-pointer transition-colors hover:text-[var(--folio-fg)] data-[selected]:text-[var(--folio-fg)] data-[selected]:border-[var(--folio-accent)] data-[selected]:font-semibold",
        className,
      )}
      {...props}
    />
  );
}

export function TabsContent({
  className,
  ...props
}: Omit<React.ComponentPropsWithoutRef<typeof BaseTabs.Panel>, "className"> & {
  className?: string;
}) {
  return <BaseTabs.Panel className={cn("pt-4 outline-none focus-visible:outline-2 focus-visible:outline-[var(--folio-accent)]", className)} {...props} />;
}
