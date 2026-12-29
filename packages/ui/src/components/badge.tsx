/**
 * @registry
 * name="badge"
 * type="ui"
 * title="Badge"
 * description="Editorial press stamp, catalog tag, and ink-spot badge across 5 materials."
 * dependencies="class-variance-authority"
 */
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

export const badgeVariants = cva(
  "folio-badge inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] leading-none px-2.5 py-1 border rounded-[var(--folio-radius-sm)] select-none whitespace-nowrap",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border-[var(--folio-border)]",
        accent:
          "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)]",
        outline:
          "bg-transparent text-[var(--folio-fg)] border-[var(--folio-border)]",
        ink2:
          "bg-[var(--folio-accent-2)] text-[var(--folio-accent-2-fg,#ffffff)] border-[var(--folio-border)]",
        success:
          "bg-[var(--folio-success)]/15 text-[var(--folio-success)] border-[var(--folio-success)]/50",
        warning:
          "bg-[var(--folio-warning)]/15 text-[var(--folio-warning)] border-[var(--folio-warning)]/50",
        danger:
          "bg-[var(--folio-danger)]/15 text-[var(--folio-danger)] border-[var(--folio-danger)]/50",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span
      data-badge-variant={variant ?? "default"}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}
