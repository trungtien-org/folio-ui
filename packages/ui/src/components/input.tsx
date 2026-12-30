/**
 * @registry
 * name="input"
 * type="ui"
 * title="Input"
 * description="Paper-form text input with standard recessed or stationery ruled-line style."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: "sheet" | "ruled";
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant = "sheet", type = "text", ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          "folio-input folio-focus w-full text-base sm:text-sm text-[var(--folio-fg)] placeholder:text-[var(--folio-muted)]/75 transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
          variant === "sheet"
            ? "h-10 px-3 bg-[var(--folio-surface)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] focus:border-[var(--folio-accent)]"
            : "h-10 px-1 bg-transparent border-0 border-b border-[var(--folio-border)] rounded-none focus:border-[var(--folio-accent)]",
          className,
        )}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";
