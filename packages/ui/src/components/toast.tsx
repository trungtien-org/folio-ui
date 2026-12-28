/**
 * @registry
 * name="toast"
 * type="ui"
 * title="Toast"
 * description="Tactile paper-slip toast notification queue with useFolioToast hook."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface FolioToastItem {
  id: string;
  title: string;
  description?: string;
  tone?: "default" | "success" | "warning" | "danger";
}

interface ToastContextValue {
  toast: (item: Omit<FolioToastItem, "id">) => void;
}

const ToastContext = React.createContext<ToastContextValue>({
  toast: () => {},
});

export function FolioToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<FolioToastItem[]>([]);
  const { playSound } = useFolio();

  const toast = React.useCallback(
    (item: Omit<FolioToastItem, "id">) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      playSound("page-turn", 0.22);
      setItems((prev) => [...prev.slice(-3), { ...item, id }]);
      window.setTimeout(() => {
        setItems((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
    },
    [playSound],
  );

  const dismiss = (id: string) => setItems((prev) => prev.filter((t) => t.id !== id));

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div
        aria-live="polite"
        className="fixed bottom-4 right-4 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
      >
        {items.map((item) => (
          <div
            key={item.id}
            role="status"
            className={cn(
              "folio-sheet-elevated pointer-events-auto p-3.5 flex items-start justify-between gap-3 border-l-4",
              item.tone === "success" && "border-l-[var(--folio-success)]",
              item.tone === "warning" && "border-l-[var(--folio-warning)]",
              item.tone === "danger" && "border-l-[var(--folio-danger)]",
              (!item.tone || item.tone === "default") && "border-l-[var(--folio-accent)]",
            )}
          >
            <div>
              <p className="text-sm font-semibold text-[var(--folio-fg)]">{item.title}</p>
              {item.description && (
                <p className="text-xs text-[var(--folio-muted)] mt-0.5 leading-relaxed">
                  {item.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismiss(item.id)}
              aria-label="Dismiss"
              className="text-xs text-[var(--folio-muted)] hover:text-[var(--folio-fg)] cursor-pointer"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useFolioToast() {
  return React.useContext(ToastContext);
}
