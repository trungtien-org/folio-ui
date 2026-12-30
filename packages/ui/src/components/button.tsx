/**
 * @registry
 * name="button"
 * type="ui"
 * title="Button"
 * description="Tactile paper-press button with primary, outline, ghost, editorial, ink, and destructive variants."
 * dependencies="class-variance-authority"
 */
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export const buttonVariants = cva(
  "folio-btn folio-focus inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium cursor-pointer disabled:pointer-events-none disabled:opacity-50 select-none text-sm leading-none transition-[transform,box-shadow,border-color,background-color,color]",
  {
    variants: {
      variant: {
        primary:
          "folio-press bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius)] shadow-[var(--folio-shadow)] hover:brightness-105",
        secondary:
          "folio-press bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius)] shadow-[var(--folio-shadow)] hover:bg-[var(--folio-surface)]",
        outline:
          "folio-press bg-[var(--folio-surface)] text-[var(--folio-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius)] hover:bg-[var(--folio-surface-alt)]",
        ghost:
          "bg-transparent text-[var(--folio-fg)] rounded-[var(--folio-radius)] hover:bg-[var(--folio-surface-alt)]",
        editorial:
          "bg-transparent text-[var(--folio-fg)] border-b border-[var(--folio-border)] rounded-none px-1 pb-1 hover:text-[var(--folio-accent)] hover:border-[var(--folio-accent)]",
        destructive:
          "folio-press bg-[var(--folio-danger)] text-[var(--folio-accent-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius)] shadow-[var(--folio-shadow)] hover:brightness-110",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4 text-sm",
        lg: "h-11 px-6 text-base",
        icon: "h-9 w-9 p-0 folio-touch-target",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  silent?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, silent = false, onClick, type = "button", ...props }, ref) => {
    const { playSound } = useFolio();

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (!silent) playSound("ink-click");
      onClick?.(e);
    };

    return (
      <button
        ref={ref}
        type={type}
        data-variant={variant ?? "primary"}
        className={cn(buttonVariants({ variant, size }), className)}
        onClick={handleClick}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
