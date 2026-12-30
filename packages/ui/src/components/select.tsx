/**
 * @registry
 * name="select"
 * type="ui"
 * title="Select"
 * description="Accessible Base UI editorial dropdown select with crisp ink items."
 * dependencies="@base-ui/react"
 */
import { Select as BaseSelect } from "@base-ui/react/select";
import { cn } from "../lib/cn";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  options: readonly SelectOption[];
  placeholder?: string;
  className?: string;
  "aria-label"?: string;
}

export function Select({
  value,
  defaultValue,
  onValueChange,
  options,
  placeholder = "Select…",
  className,
  "aria-label": ariaLabel,
}: SelectProps) {
  return (
    <BaseSelect.Root
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => {
        if (next != null) onValueChange?.(String(next));
      }}
    >
      <BaseSelect.Trigger
        aria-label={ariaLabel}
        className={cn(
          "folio-focus inline-flex h-10 w-full items-center justify-between gap-2 px-3 text-base sm:text-sm bg-[var(--folio-surface)] text-[var(--folio-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] cursor-pointer hover:bg-[var(--folio-surface-alt)]",
          className,
        )}
      >
        <BaseSelect.Value placeholder={placeholder} />
        <BaseSelect.Icon className="text-[var(--folio-muted)] text-xs">▾</BaseSelect.Icon>
      </BaseSelect.Trigger>
      <BaseSelect.Portal>
        <BaseSelect.Positioner sideOffset={6} className="z-50">
          <BaseSelect.Popup className="folio-sheet-elevated min-w-[180px] p-1 outline-none focus-visible:outline-2 focus-visible:outline-[var(--folio-accent)]">
            {options.map((opt) => (
              <BaseSelect.Item
                key={opt.value}
                value={opt.value}
                className="flex items-center justify-between gap-2 px-2.5 py-2 text-sm text-[var(--folio-fg)] rounded-[var(--folio-radius-sm)] cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-[var(--folio-accent)] data-[highlighted]:bg-[var(--folio-surface-alt)] data-[selected]:font-semibold data-[selected]:text-[var(--folio-accent)]"
              >
                <BaseSelect.ItemText>{opt.label}</BaseSelect.ItemText>
                <BaseSelect.ItemIndicator>✓</BaseSelect.ItemIndicator>
              </BaseSelect.Item>
            ))}
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
}
