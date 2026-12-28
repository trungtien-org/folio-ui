/**
 * @registry
 * name="input-group"
 * type="ui"
 * title="Input Group"
 * description="Stationery input wrapper with prefix/suffix addons for currency, GSM paper weights, ISSN codes, or inline actions."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface InputGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "prefix"> {
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}

export function InputGroup({
  prefix,
  suffix,
  children,
  className,
  ...props
}: InputGroupProps) {
  return (
    <div
      className={cn(
        "flex w-full items-stretch border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] overflow-hidden focus-within:ring-2 focus-within:ring-[var(--folio-accent)] focus-within:ring-offset-1",
        className,
      )}
      {...props}
    >
      {prefix !== undefined && (
        <span className="inline-flex items-center px-3 bg-[var(--folio-surface-alt)] border-r border-[var(--folio-rule)] folio-font-mono text-xs text-[var(--folio-muted)] select-none shrink-0">
          {prefix}
        </span>
      )}
      <div className="flex-1 min-w-0 [&_input]:border-0 [&_input]:rounded-none [&_input]:shadow-none [&_input]:focus-visible:outline-none">
        {children}
      </div>
      {suffix !== undefined && (
        <span className="inline-flex items-center px-3 bg-[var(--folio-surface-alt)] border-l border-[var(--folio-rule)] folio-font-mono text-xs text-[var(--folio-muted)] select-none shrink-0">
          {suffix}
        </span>
      )}
    </div>
  );
}

export function InputAddon({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 bg-[var(--folio-surface-alt)] folio-font-mono text-xs text-[var(--folio-muted)] select-none",
        className,
      )}
      {...props}
    />
  );
}
