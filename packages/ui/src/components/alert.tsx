/**
 * @registry
 * name="alert"
 * type="ui"
 * title="Alert"
 * description="Editorial notice callout and press errata banner with semantic ink accents."
 * dependencies="class-variance-authority"
 */
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

const alertVariants = cva(
  "folio-sheet p-4 border-l-4 text-sm leading-relaxed",
  {
    variants: {
      tone: {
        info: "border-l-[var(--folio-info)]",
        success: "border-l-[var(--folio-success)]",
        warning: "border-l-[var(--folio-warning)]",
        danger: "border-l-[var(--folio-danger)]",
      },
    },
    defaultVariants: {
      tone: "info",
    },
  },
);

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {
  title?: string;
}

export function Alert({ tone, title, className, children, ...props }: AlertProps) {
  return (
    <div role="alert" className={cn(alertVariants({ tone }), className)} {...props}>
      {title && (
        <div className="folio-font-display font-semibold text-base text-[var(--folio-fg)] mb-1">
          {title}
        </div>
      )}
      <div className="text-[var(--folio-muted)]">{children}</div>
    </div>
  );
}
