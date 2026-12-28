/**
 * @registry
 * name="checkbox"
 * type="ui"
 * title="Checkbox"
 * description="Accessible Base UI checkbox with crisp hand-checked ink stroke."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface CheckboxProps
  extends Omit<React.ComponentPropsWithoutRef<typeof BaseCheckbox.Root>, "className"> {
  label?: React.ReactNode;
  className?: string;
}

export const Checkbox = React.forwardRef<HTMLButtonElement, CheckboxProps>(
  ({ className, label, onCheckedChange, ...props }, ref) => {
    const { playSound } = useFolio();

    const handleChange: typeof onCheckedChange = (checked, details) => {
      playSound("pencil-tick");
      onCheckedChange?.(checked, details);
    };

    const box = (
      <BaseCheckbox.Root
        ref={ref}
        onCheckedChange={handleChange}
        className={cn(
          "folio-focus inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[var(--folio-radius-sm)] border border-[var(--folio-border)] bg-[var(--folio-surface)] text-[var(--folio-accent-fg)] transition-colors cursor-pointer data-[checked]:bg-[var(--folio-accent)] data-[checked]:border-[var(--folio-border)] disabled:opacity-50",
          className,
        )}
        {...props}
      >
        <BaseCheckbox.Indicator className="flex items-center justify-center">
          <svg
            width="13"
            height="13"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 8.5 6.5 12 13 4.5" />
          </svg>
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
    );

    if (!label) return box;

    return (
      <label className="inline-flex items-center gap-2.5 text-sm text-[var(--folio-fg)] cursor-pointer select-none">
        {box}
        <span>{label}</span>
      </label>
    );
  },
);
Checkbox.displayName = "Checkbox";
