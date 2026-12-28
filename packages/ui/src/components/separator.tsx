/**
 * @registry
 * name="separator"
 * type="ui"
 * title="Separator"
 * description="Accessible editorial rule separator: hairline, double-press, or perforated."
 * dependencies="@base-ui/react"
 */
import { Separator as BaseSeparator } from "@base-ui/react/separator";
import { cn } from "../lib/cn";

export interface SeparatorProps {
  orientation?: "horizontal" | "vertical";
  variant?: "hairline" | "double" | "perforated";
  className?: string;
}

export function Separator({
  orientation = "horizontal",
  variant = "hairline",
  className,
}: SeparatorProps) {
  if (orientation === "vertical") {
    return (
      <BaseSeparator
        orientation="vertical"
        className={cn("inline-block w-px self-stretch bg-[var(--folio-rule)]", className)}
      />
    );
  }

  if (variant === "double") {
    return (
      <BaseSeparator
        orientation="horizontal"
        className={cn(
          "w-full h-[5px] border-t border-b border-[var(--folio-border)] my-3",
          className,
        )}
      />
    );
  }

  if (variant === "perforated") {
    return (
      <BaseSeparator
        orientation="horizontal"
        className={cn("w-full folio-perforated-line my-3", className)}
      />
    );
  }

  return (
    <BaseSeparator
      orientation="horizontal"
      className={cn("w-full h-px bg-[var(--folio-rule)] my-3", className)}
    />
  );
}
