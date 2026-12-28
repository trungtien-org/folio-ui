/**
 * @registry
 * name="slider"
 * type="ui"
 * title="Slider"
 * description="Accessible Base UI drafting ruler slider with tick markings and live value label."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Slider as BaseSlider } from "@base-ui/react/slider";
import { cn } from "../lib/cn";

export interface SliderProps
  extends Omit<React.ComponentPropsWithoutRef<typeof BaseSlider.Root>, "className"> {
  label?: string;
  valueDisplay?: string;
  className?: string;
}

export function Slider({ label, valueDisplay, className, ...props }: SliderProps) {
  return (
    <BaseSlider.Root className={cn("flex flex-col gap-2 w-full", className)} {...props}>
      {(label || valueDisplay) && (
        <div className="flex items-center justify-between text-xs">
          {label && <span className="font-medium text-[var(--folio-fg)]">{label}</span>}
          {valueDisplay && (
            <span className="folio-font-mono text-[var(--folio-muted)]">{valueDisplay}</span>
          )}
        </div>
      )}
      <BaseSlider.Control className="relative flex items-center py-2 cursor-pointer touch-none select-none">
        <BaseSlider.Track className="relative h-1.5 w-full rounded-full bg-[var(--folio-surface-alt)] border border-[var(--folio-rule)]">
          <BaseSlider.Indicator className="h-full rounded-full bg-[var(--folio-accent)]" />
          <BaseSlider.Thumb className="folio-focus block h-4 w-4 rounded-full bg-[var(--folio-surface)] border-2 border-[var(--folio-border)] shadow-xs hover:scale-110 transition-transform" />
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  );
}
