/**
 * @registry
 * name="bookmark-ribbon"
 * type="block"
 * title="Bookmark Ribbon"
 * description="Satin/linen swallowtail bookmark ribbon with chapter index and reading progress indicator."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface BookmarkRibbonProps {
  label?: string;
  progress?: number;
  bookmarked?: boolean;
  onToggle?: (bookmarked: boolean) => void;
  className?: string;
}

export function BookmarkRibbon({
  label = "CH. 04",
  progress,
  bookmarked: controlled,
  onToggle,
  className,
}: BookmarkRibbonProps) {
  const { playSound } = useFolio();
  const [internal, setInternal] = React.useState(true);
  const active = controlled ?? internal;

  const handleToggle = () => {
    const next = !active;
    playSound("page-turn", 0.25);
    if (controlled === undefined) setInternal(next);
    onToggle?.(next);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={active}
      className={cn(
        "folio-focus group relative inline-flex flex-col items-center justify-start pt-2.5 pb-6 px-3 min-w-[54px] cursor-pointer transition-transform select-none",
        active ? "translate-y-0" : "-translate-y-2 opacity-80 hover:opacity-100",
        className,
      )}
      style={{
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 82%, 0 100%)",
        backgroundColor: active ? "var(--folio-accent)" : "var(--folio-surface-alt)",
        color: active ? "var(--folio-accent-fg)" : "var(--folio-fg)",
      }}
    >
      <span className="folio-font-mono text-[11px] font-bold uppercase tracking-widest">
        {label}
      </span>
      {progress !== undefined && (
        <span className="folio-font-mono text-[11px] opacity-85 mt-0.5">
          {Math.round(progress)}%
        </span>
      )}
    </button>
  );
}
