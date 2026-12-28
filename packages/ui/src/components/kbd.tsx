/**
 * @registry
 * name="kbd"
 * type="ui"
 * title="Kbd"
 * description="Mechanical typewriter keycap badge for keyboard shortcuts."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export function Kbd({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <kbd
      className={cn(
        "folio-font-mono inline-flex items-center justify-center min-w-[1.5rem] h-6 px-1.5 text-[11px] font-medium text-[var(--folio-fg)] bg-[var(--folio-surface)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] shadow-[0_2px_0_var(--folio-border)]",
        className,
      )}
      {...props}
    />
  );
}
