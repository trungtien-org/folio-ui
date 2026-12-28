/**
 * @registry
 * name="spinner"
 * type="ui"
 * title="Spinner"
 * description="Rotating print-registration target spinner for pending operations."
 */
import { cn } from "../lib/cn";

export function Spinner({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      role="status"
      aria-label="Loading"
      className={cn("animate-spin text-[var(--folio-accent)]", className)}
    >
      <circle cx="12" cy="12" r="8" strokeDasharray="34 18" />
      <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
    </svg>
  );
}
