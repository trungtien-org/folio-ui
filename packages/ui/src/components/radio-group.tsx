/**
 * @registry
 * name="radio-group"
 * type="ui"
 * title="Radio Group"
 * description="Accessible Base UI radio group styled like archival catalog checkboxes."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface RadioGroupProps
  extends Omit<React.ComponentPropsWithoutRef<typeof BaseRadioGroup>, "className"> {
  className?: string;
}

export function RadioGroup({ className, onValueChange, ...props }: RadioGroupProps) {
  const { playSound } = useFolio();
  return (
    <BaseRadioGroup
      onValueChange={(val, details) => {
        playSound("pencil-tick");
        onValueChange?.(val, details);
      }}
      className={cn("flex flex-col gap-2.5", className)}
      {...props}
    />
  );
}

export interface RadioItemProps
  extends Omit<React.ComponentPropsWithoutRef<typeof BaseRadio.Root>, "className"> {
  label: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}

export function RadioItem({ label, description, className, ...props }: RadioItemProps) {
  return (
    <label
      className={cn(
        "inline-flex items-start gap-2.5 cursor-pointer select-none text-sm text-[var(--folio-fg)]",
        className,
      )}
    >
      <BaseRadio.Root
        className="folio-focus mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[var(--folio-border)] bg-[var(--folio-surface)] data-[checked]:border-[var(--folio-accent)]"
        {...props}
      >
        <BaseRadio.Indicator className="h-2 w-2 rounded-full bg-[var(--folio-accent)]" />
      </BaseRadio.Root>
      <span className="flex flex-col">
        <span className="font-medium leading-tight">{label}</span>
        {description && (
          <span className="text-xs text-[var(--folio-muted)] mt-0.5">{description}</span>
        )}
      </span>
    </label>
  );
}
