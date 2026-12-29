/**
 * @registry
 * name="command-menu"
 * type="ui"
 * title="Command Menu"
 * description="Keyboard-first editorial catalog search & command palette (Cmd/Ctrl+K)."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { cn } from "../lib/cn";

export interface CommandItem {
  id: string;
  label: string;
  group?: string;
  shortcut?: string;
  onSelect: () => void;
}

export interface CommandMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: readonly CommandItem[];
  placeholder?: string;
  emptyLabel?: string;
}

export function CommandMenu({
  open,
  onOpenChange,
  items,
  placeholder = "Search components, studios, materials…",
  emptyLabel = "No catalog entries found.",
}: CommandMenuProps) {
  const [query, setQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, [open]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        (i.group && i.group.toLowerCase().includes(q)),
    );
  }, [items, query]);

  return (
    <BaseDialog.Root open={open} onOpenChange={onOpenChange}>
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px]" />
        <BaseDialog.Popup className="folio-sheet-elevated fixed left-1/2 top-[18%] z-50 w-[min(92vw,540px)] -translate-x-1/2 overflow-hidden outline-none focus-visible:outline-2 focus-visible:outline-[var(--folio-accent)]">
          <div className="border-b border-[var(--folio-rule)] px-4 py-3">
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={placeholder}
              className="w-full bg-transparent text-sm text-[var(--folio-fg)] placeholder:text-[var(--folio-muted)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--folio-accent)] rounded-[var(--folio-radius-sm)]"
            />
          </div>
          <div className="max-h-72 overflow-y-auto p-2">
            {filtered.length === 0 ? (
              <p className="py-6 text-center text-xs folio-font-mono text-[var(--folio-muted)]">
                {emptyLabel}
              </p>
            ) : (
              filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    item.onSelect();
                    onOpenChange(false);
                  }}
                  className={cn(
                    "w-full flex items-center justify-between gap-3 px-3 py-2 text-left text-sm rounded-[var(--folio-radius-sm)] text-[var(--folio-fg)] hover:bg-[var(--folio-surface-alt)] hover:text-[var(--folio-accent)] cursor-pointer",
                  )}
                >
                  <span className="flex items-center gap-2">
                    {item.group && (
                      <span className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
                        {item.group}
                      </span>
                    )}
                    <span>{item.label}</span>
                  </span>
                  {item.shortcut && (
                    <span className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
                      {item.shortcut}
                    </span>
                  )}
                </button>
              ))
            )}
          </div>
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}
