/**
 * @registry
 * name="textarea"
 * type="ui"
 * title="Textarea"
 * description="Multi-line editorial manuscript or ruled notebook textarea."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  ruled?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ruled = false, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "folio-focus w-full min-h-[104px] px-3 py-2 text-base sm:text-sm leading-7 text-[var(--folio-fg)] bg-[var(--folio-surface)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] placeholder:text-[var(--folio-muted)]/75 focus:border-[var(--folio-accent)] disabled:opacity-50",
        ruled &&
          "bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_27px,var(--folio-rule)_27px,var(--folio-rule)_28px)] bg-local",
        className,
      )}
      {...props}
    />
  ),
);
Textarea.displayName = "Textarea";
