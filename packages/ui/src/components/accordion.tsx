/**
 * @registry
 * name="accordion"
 * type="ui"
 * title="Accordion"
 * description="Accessible Base UI ruled editorial accordion for colophons, FAQs, and footnotes."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { cn } from "../lib/cn";

export function Accordion({
  className,
  ...props
}: Omit<React.ComponentPropsWithoutRef<typeof BaseAccordion.Root>, "className"> & {
  className?: string;
}) {
  return (
    <BaseAccordion.Root
      className={cn("w-full border-t border-[var(--folio-border)]", className)}
      {...props}
    />
  );
}

export function AccordionItem({
  className,
  ...props
}: Omit<React.ComponentPropsWithoutRef<typeof BaseAccordion.Item>, "className"> & {
  className?: string;
}) {
  return (
    <BaseAccordion.Item
      className={cn("border-b border-[var(--folio-rule)]", className)}
      {...props}
    />
  );
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: Omit<React.ComponentPropsWithoutRef<typeof BaseAccordion.Trigger>, "className"> & {
  className?: string;
}) {
  return (
    <BaseAccordion.Header>
      <BaseAccordion.Trigger
        className={cn(
          "folio-focus group flex w-full items-center justify-between py-3.5 text-left font-medium text-sm text-[var(--folio-fg)] cursor-pointer hover:text-[var(--folio-accent)] transition-colors",
          className,
        )}
        {...props}
      >
        <span>{children}</span>
        <span
          aria-hidden="true"
          className="folio-font-mono text-base leading-none text-[var(--folio-muted)] transition-transform group-data-[panel-open]:rotate-45"
        >
          +
        </span>
      </BaseAccordion.Trigger>
    </BaseAccordion.Header>
  );
}

export function AccordionContent({
  className,
  children,
  ...props
}: Omit<React.ComponentPropsWithoutRef<typeof BaseAccordion.Panel>, "className"> & {
  className?: string;
}) {
  return (
    <BaseAccordion.Panel
      className={cn("pb-4 text-sm leading-relaxed text-[var(--folio-muted)]", className)}
      {...props}
    >
      {children}
    </BaseAccordion.Panel>
  );
}
