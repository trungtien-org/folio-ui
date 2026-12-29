/**
 * @registry
 * name="floating-dock"
 * type="block"
 * title="Floating Dock"
 * description="Tactile stationery floating toolbar dock with editorial tools (pen, ruler, stamp, loupe, swatches), active ink dot, and press audio."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface DockToolItem {
  id: string;
  label: string;
  shortcut?: string;
  icon: React.ReactNode;
}

export interface FloatingDockProps {
  items?: DockToolItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  className?: string;
}

const DEFAULT_TOOLS: DockToolItem[] = [
  {
    id: "pen",
    label: "Fountain Pen",
    shortcut: "P",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
      </svg>
    ),
  },
  {
    id: "ruler",
    label: "Grid Ruler",
    shortcut: "G",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="7" width="18" height="10" rx="1" />
        <path d="M7 7v4M11 7v3M15 7v4M19 7v3" />
      </svg>
    ),
  },
  {
    id: "stamp",
    label: "Rubber Stamp",
    shortcut: "S",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M9.5 11.5V8a2.5 2.5 0 1 1 5 0v3.5" />
        <path d="M5 14.5a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3V17H5v-2.5Z" />
        <path d="M4 20h16" />
      </svg>
    ),
  },
  {
    id: "loupe",
    label: "Print Loupe",
    shortcut: "L",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-4-4" />
      </svg>
    ),
  },
  {
    id: "palette",
    label: "Soy Inks",
    shortcut: "I",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="9" cy="12" r="5" />
        <circle cx="15" cy="12" r="5" />
      </svg>
    ),
  },
];

export function FloatingDock({
  items = DEFAULT_TOOLS,
  activeId: controlledActive,
  onSelect,
  className,
}: FloatingDockProps) {
  const { playSound } = useFolio();
  const [internal, setInternal] = React.useState(items[0]?.id ?? "pen");
  const active = controlledActive ?? internal;
  const activeItem = items.find((i) => i.id === active);

  const pick = (id: string) => {
    playSound(id === "stamp" ? "stamp-thud" : "ink-click", 0.28);
    if (controlledActive === undefined) setInternal(id);
    onSelect?.(id);
  };

  return (
    <div className={cn("inline-flex flex-col items-center gap-2", className)}>
      <div
        role="toolbar"
        aria-label="Stationery dock"
        className="folio-sheet-elevated inline-flex items-center gap-1.5 p-1.5 rounded-full"
      >
        {items.map((tool) => {
          const isActive = tool.id === active;
          return (
            <button
              key={tool.id}
              type="button"
              title={tool.shortcut ? `${tool.label} (${tool.shortcut})` : tool.label}
              aria-label={tool.label}
              aria-pressed={isActive}
              onClick={() => pick(tool.id)}
              className={cn(
                "folio-focus folio-press relative inline-flex h-10 w-10 items-center justify-center rounded-full border transition-[transform,box-shadow,border-color,background-color,color] cursor-pointer",
                isActive
                  ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] -translate-y-0.5"
                  : "bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border-transparent hover:border-[var(--folio-rule)]",
              )}
            >
              {tool.icon}
            </button>
          );
        })}
      </div>

      {activeItem && (
        <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-muted)]">
          Tool: <strong className="text-[var(--folio-fg)]">{activeItem.label}</strong>
          {activeItem.shortcut ? ` [${activeItem.shortcut}]` : ""}
        </span>
      )}
    </div>
  );
}
