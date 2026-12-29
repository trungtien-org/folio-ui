/**
 * @registry
 * name="context-menu"
 * type="ui"
 * title="Context Menu"
 * description="Right-click index-card context menu with editorial shortcuts, separators, and destructive press ink items."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface ContextMenuItemDef {
  id: string;
  label?: string;
  shortcut?: string;
  tone?: "default" | "danger";
  disabled?: boolean;
  separator?: boolean;
  onSelect?: () => void;
}

export interface ContextMenuProps {
  items: ContextMenuItemDef[];
  children: React.ReactNode;
  className?: string;
}

export function ContextMenu({ items, children, className }: ContextMenuProps) {
  const { playSound } = useFolio();
  const [pos, setPos] = React.useState<{ x: number; y: number } | null>(null);
  const menuRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!pos) return;
    const close = () => setPos(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("scroll", close, true);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("scroll", close, true);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [pos]);

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    playSound("page-turn", 0.2);
    const maxX = typeof window !== "undefined" ? window.innerWidth - 220 : e.clientX;
    const maxY = typeof window !== "undefined" ? window.innerHeight - 220 : e.clientY;
    setPos({
      x: Math.max(8, Math.min(e.clientX, maxX)),
      y: Math.max(8, Math.min(e.clientY, maxY)),
    });
  };

  return (
    <div onContextMenu={handleContextMenu} className={cn("relative", className)}>
      {children}

      {pos && (
        <div
          ref={menuRef}
          role="menu"
          onMouseDown={(e) => e.stopPropagation()}
          style={{ left: pos.x, top: pos.y }}
          className="folio-sheet-elevated fixed z-50 min-w-[205px] p-1.5 text-xs"
        >
          <div className="px-2 py-1 mb-1 border-b border-[var(--folio-rule)] folio-font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--folio-muted)]">
            Catalog Actions
          </div>
          {items.map((item) => {
            if (item.separator) {
              return (
                <div
                  key={item.id}
                  role="separator"
                  className="my-1 border-t border-[var(--folio-rule)]"
                />
              );
            }
            return (
              <button
                key={item.id}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                onClick={() => {
                  playSound("ink-click", 0.25);
                  item.onSelect?.();
                  setPos(null);
                }}
                className={cn(
                  "folio-focus flex w-full items-center justify-between gap-3 px-2.5 py-1.5 rounded-[var(--folio-radius-sm)] text-left transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed",
                  item.tone === "danger"
                    ? "text-[var(--folio-danger)] hover:bg-[var(--folio-danger)]/10"
                    : "text-[var(--folio-fg)] hover:bg-[var(--folio-surface-alt)]",
                )}
              >
                <span>{item.label}</span>
                {item.shortcut && (
                  <span className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
                    {item.shortcut}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
