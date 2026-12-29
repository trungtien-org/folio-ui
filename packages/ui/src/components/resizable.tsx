/**
 * @registry
 * name="resizable"
 * type="ui"
 * title="Resizable"
 * description="Pointer-draggable editorial column split divider with hairline grip rule and live proportion ratio indicator."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface ResizableSplitProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: "horizontal" | "vertical";
  defaultRatio?: number;
  minRatio?: number;
  maxRatio?: number;
  first: React.ReactNode;
  second: React.ReactNode;
  showRatio?: boolean;
}

export function Resizable({
  direction = "horizontal",
  defaultRatio = 52,
  minRatio = 22,
  maxRatio = 78,
  first,
  second,
  showRatio = true,
  className,
  ...props
}: ResizableSplitProps) {
  const [ratio, setRatio] = React.useState(defaultRatio);
  const [dragging, setDragging] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const isHorizontal = direction === "horizontal";

  React.useEffect(() => {
    if (!dragging) return;

    const onMove = (e: PointerEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const raw = isHorizontal
        ? ((e.clientX - rect.left) / rect.width) * 100
        : ((e.clientY - rect.top) / rect.height) * 100;
      setRatio(Math.max(minRatio, Math.min(maxRatio, Math.round(raw))));
    };

    const onUp = () => setDragging(false);

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [dragging, isHorizontal, minRatio, maxRatio]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "folio-sheet relative flex overflow-hidden min-h-[180px]",
        isHorizontal ? "flex-row" : "flex-col",
        dragging && "select-none",
        className,
      )}
      {...props}
    >
      <div
        style={{ flexBasis: `${ratio}%` }}
        className="min-w-0 min-h-0 overflow-auto p-4"
      >
        {first}
      </div>

      {/* Tactile Editorial Rule Handle */}
      <div
        role="separator"
        tabIndex={0}
        aria-orientation={isHorizontal ? "vertical" : "horizontal"}
        aria-valuenow={ratio}
        aria-valuemin={minRatio}
        aria-valuemax={maxRatio}
        aria-label="Resize editorial columns"
        onPointerDown={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
            e.preventDefault();
            setRatio((r) => Math.max(minRatio, r - 4));
          } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
            e.preventDefault();
            setRatio((r) => Math.min(maxRatio, r + 4));
          }
        }}
        className={cn(
          "folio-focus relative shrink-0 flex items-center justify-center bg-[var(--folio-surface-alt)] transition-colors",
          isHorizontal
            ? "w-3 border-x border-[var(--folio-rule)] cursor-col-resize hover:bg-[var(--folio-highlight)]/40"
            : "h-3 border-y border-[var(--folio-rule)] cursor-row-resize hover:bg-[var(--folio-highlight)]/40",
          dragging && "bg-[var(--folio-accent)]/20",
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "rounded-full bg-[var(--folio-border)]/70",
            isHorizontal ? "h-7 w-1" : "w-7 h-1",
          )}
        />
      </div>

      <div
        style={{ flexBasis: `${100 - ratio}%` }}
        className="min-w-0 min-h-0 overflow-auto p-4"
      >
        {second}
      </div>

      {showRatio && (
        <span className="pointer-events-none absolute bottom-1.5 right-2 px-1.5 py-0.5 rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface-alt)] border border-[var(--folio-rule)] folio-font-mono text-[11px] text-[var(--folio-muted)]">
          {ratio}% / {100 - ratio}%
        </span>
      )}
    </div>
  );
}
