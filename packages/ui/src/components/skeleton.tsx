/**
 * @registry
 * name="skeleton"
 * type="ui"
 * title="Skeleton"
 * description="Quiet uncoated-paper loading placeholder block."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface-alt)] border border-[var(--folio-rule)]",
        className,
      )}
      {...props}
    />
  );
}
