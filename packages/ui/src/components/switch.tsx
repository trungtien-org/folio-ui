/**
 * @registry
 * name="switch"
 * type="ui"
 * title="Switch"
 * description="Accessible Base UI mechanical press switch with paper-tab thumb."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface SwitchProps
  extends Omit<React.ComponentPropsWithoutRef<typeof BaseSwitch.Root>, "className"> {
  label?: React.ReactNode;
  className?: string;
}

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  ({ className, label, onCheckedChange, ...props }, ref) => {
    const { playSound } = useFolio();

    const handleChange: typeof onCheckedChange = (checked, details) => {
      playSound("ink-click");
      onCheckedChange?.(checked, details);
    };

    const control = (
      <BaseSwitch.Root
        ref={ref}
        onCheckedChange={handleChange}
        className={cn(
          "folio-focus relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border border-[var(--folio-border)] bg-[var(--folio-surface-alt)] p-0.5 transition-colors cursor-pointer data-[checked]:bg-[var(--folio-accent)] disabled:opacity-50",
          className,
        )}
        {...props}
      >
        <BaseSwitch.Thumb className="block h-4 w-4 rounded-full bg-[var(--folio-surface)] border border-[var(--folio-border)] shadow-xs transition-transform translate-x-0 data-[checked]:translate-x-5" />
      </BaseSwitch.Root>
    );

    if (!label) return control;

    return (
      <label className="inline-flex items-center gap-2.5 text-sm text-[var(--folio-fg)] cursor-pointer select-none">
        {control}
        <span>{label}</span>
      </label>
    );
  },
);
Switch.displayName = "Switch";
