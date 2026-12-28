/**
 * @registry
 * name="stamp-button"
 * type="block"
 * title="Stamp Button"
 * description="Tactile rubber-stamp button that thuds down with press audio and leaves a weathered ink imprint."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface StampButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  stampText?: string;
  inkColor?: "accent" | "ink2" | "success" | "danger";
  stamped?: boolean;
  onStamp?: (count: number) => void;
}

export function StampButton({
  children,
  stampText = "APPROVED",
  inkColor = "accent",
  stamped: controlledStamped,
  onStamp,
  onClick,
  className,
  ...props
}: StampButtonProps) {
  const { playSound } = useFolio();
  const [stampCount, setStampCount] = React.useState(0);
  const [angle, setAngle] = React.useState(-6);

  const isStamped = controlledStamped ?? stampCount > 0;

  const colorClass =
    inkColor === "ink2"
      ? "text-[var(--folio-accent-2)] border-[var(--folio-accent-2)]"
      : inkColor === "success"
        ? "text-[var(--folio-success)] border-[var(--folio-success)]"
        : inkColor === "danger"
          ? "text-[var(--folio-danger)] border-[var(--folio-danger)]"
          : "text-[var(--folio-accent)] border-[var(--folio-accent)]";

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    playSound("stamp-thud", 0.45);
    const next = stampCount + 1;
    setStampCount(next);
    // Deterministic slight hand-stamped tilt between -9deg and +6deg
    setAngle(((next * 7) % 15) - 9);
    onStamp?.(next);
    onClick?.(e);
  };

  return (
    <div className="relative inline-flex items-center gap-3">
      <button
        type="button"
        onClick={handleClick}
        className={cn(
          "folio-press folio-focus relative inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[var(--folio-surface)] text-[var(--folio-fg)] border-2 border-[var(--folio-border)] rounded-[var(--folio-radius)] shadow-[var(--folio-shadow)] hover:bg-[var(--folio-surface-alt)] cursor-pointer select-none",
          className,
        )}
        {...props}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path d="M9.5 11.5V8a2.5 2.5 0 1 1 5 0v3.5" />
          <path d="M5 14.5a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3V17H5v-2.5Z" />
          <path d="M4 20h16" />
        </svg>
        <span>{children}</span>
      </button>

      {isStamped && (
        <span
          key={stampCount}
          style={{ ["--folio-stamp-rot" as string]: `${angle}deg` }}
          className={cn(
            "folio-animate-stamp folio-overprint folio-font-mono inline-flex items-center px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] border-2 border-dashed rounded-[2px] select-none",
            colorClass,
          )}
        >
          {stampText}
        </span>
      )}
    </div>
  );
}
