/**
 * @registry
 * name="notification-center"
 * type="block"
 * title="Notification Center"
 * description="Editorial correspondence & press alerts tray with All/Unread filters, per-item mark-read, and bulk clear."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface NotificationItem {
  id: string;
  category: "Press" | "Review" | "Registry";
  title: string;
  body: string;
  time: string;
  unread: boolean;
}

export interface NotificationCenterProps {
  initialItems?: NotificationItem[];
  className?: string;
}

const DEFAULT_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "nt1",
    category: "Press",
    title: "Issue #14 Risograph proof approved",
    body: "Fluorescent Pink × Medium Blue separation passed 140gsm registration check.",
    time: "4m ago",
    unread: true,
  },
  {
    id: "nt2",
    category: "Review",
    title: "New margin note from Minh Anh",
    body: "Suggested expanding the Midori MD Cream stock citation in section II.",
    time: "28m ago",
    unread: true,
  },
  {
    id: "nt3",
    category: "Registry",
    title: "105 registry JSON items built cleanly",
    body: "llms.txt and /r/registry.json synced for GitHub Pages deployment.",
    time: "2h ago",
    unread: false,
  },
];

export function NotificationCenter({
  initialItems = DEFAULT_NOTIFICATIONS,
  className,
}: NotificationCenterProps) {
  const { playSound } = useFolio();
  const [items, setItems] = React.useState<NotificationItem[]>(initialItems);
  const [filter, setFilter] = React.useState<"all" | "unread">("all");

  const unreadCount = items.filter((i) => i.unread).length;
  const visible = filter === "unread" ? items.filter((i) => i.unread) : items;

  const markRead = (id: string) => {
    playSound("pencil-tick", 0.2);
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, unread: false } : i)));
  };

  const markAllRead = () => {
    playSound("stamp-thud", 0.28);
    setItems((prev) => prev.map((i) => ({ ...i, unread: false })));
  };

  return (
    <div className={cn("folio-sheet overflow-hidden", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[var(--folio-border)] bg-[var(--folio-surface-alt)]">
        <div className="flex items-center gap-2">
          <h3 className="folio-font-display text-base font-bold text-[var(--folio-fg)]">
            Correspondence Tray
          </h3>
          {unreadCount > 0 && (
            <span className="px-1.5 py-0.5 rounded-[var(--folio-radius-sm)] bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] folio-font-mono text-[11px] font-bold">
              {unreadCount} new
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {(["all", "unread"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={cn(
                "folio-focus folio-font-mono text-[11px] uppercase px-2 py-1 rounded-[var(--folio-radius-sm)] border cursor-pointer",
                filter === tab
                  ? "bg-[var(--folio-surface)] border-[var(--folio-border)] font-semibold text-[var(--folio-fg)]"
                  : "border-transparent text-[var(--folio-muted)] hover:text-[var(--folio-fg)]",
              )}
            >
              {tab}
            </button>
          ))}
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={markAllRead}
              className="folio-focus folio-font-mono text-[11px] text-[var(--folio-accent)] hover:underline ml-1 cursor-pointer"
            >
              Mark all read
            </button>
          )}
        </div>
      </div>

      <div className="divide-y divide-[var(--folio-rule)]">
        {visible.length === 0 ? (
          <div className="px-4 py-8 text-center folio-font-mono text-xs text-[var(--folio-muted)]">
            Desk tray cleared — no unread correspondence.
          </div>
        ) : (
          visible.map((item) => (
            <div
              key={item.id}
              className={cn(
                "px-4 py-3 flex items-start justify-between gap-3 transition-colors",
                item.unread ? "bg-[var(--folio-highlight)]/18" : "bg-[var(--folio-surface)]",
              )}
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 folio-font-mono text-[11px]">
                  <span className="uppercase px-1.5 py-0.5 rounded-[2px] border border-[var(--folio-rule)] bg-[var(--folio-surface-alt)] text-[var(--folio-accent)] font-semibold">
                    {item.category}
                  </span>
                  <span className="text-[var(--folio-muted)]">{item.time}</span>
                  {item.unread && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--folio-accent)]" />
                  )}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[var(--folio-fg)]">
                  {item.title}
                </div>
                <p className="text-xs text-[var(--folio-muted)] leading-relaxed">{item.body}</p>
              </div>
              {item.unread && (
                <button
                  type="button"
                  onClick={() => markRead(item.id)}
                  className="folio-focus shrink-0 folio-font-mono text-[11px] px-2 py-1 border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] hover:border-[var(--folio-accent)] cursor-pointer"
                >
                  Read ✓
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
