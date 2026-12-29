/**
 * @registry
 * name="app-shell"
 * type="block"
 * title="App Shell"
 * description="Editorial publishing workspace frame combining a collapsible index sidebar, masthead header, paper stage, and colophon status bar."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface AppShellNavItem {
  id: string;
  label: string;
  badge?: string;
}

export interface AppShellProps {
  brand?: string;
  issueTag?: string;
  navItems?: AppShellNavItem[];
  activeNav?: string;
  onNavChange?: (id: string) => void;
  children?: React.ReactNode;
  className?: string;
}

const DEFAULT_NAV: AppShellNavItem[] = [
  { id: "desk", label: "Editorial Desk", badge: "4" },
  { id: "proofs", label: "Riso Proofs", badge: "2" },
  { id: "archive", label: "Issue Archive" },
  { id: "colophon", label: "Paper & Inks" },
];

export function AppShell({
  brand = "MERIDIAN PRESS",
  issueTag = "ISSUE 14 · AUTUMN",
  navItems = DEFAULT_NAV,
  activeNav: controlledNav,
  onNavChange,
  children,
  className,
}: AppShellProps) {
  const { theme, mode, playSound } = useFolio();
  const [internalNav, setInternalNav] = React.useState(navItems[0]?.id ?? "desk");
  const [sidebarOpen, setSidebarOpen] = React.useState(true);

  const active = controlledNav ?? internalNav;

  const select = (id: string) => {
    playSound("page-turn", 0.2);
    if (controlledNav === undefined) setInternalNav(id);
    onNavChange?.(id);
  };

  return (
    <div className={cn("folio-sheet overflow-hidden flex flex-col min-h-[320px]", className)}>
      {/* Masthead Header */}
      <header className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-[var(--folio-border)] bg-[var(--folio-surface-alt)]">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            aria-label="Toggle index sidebar"
            onClick={() => {
              playSound("ink-click", 0.2);
              setSidebarOpen((v) => !v);
            }}
            className="folio-focus h-7 w-7 inline-flex items-center justify-center border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-xs cursor-pointer"
          >
            ☰
          </button>
          <span className="folio-font-display text-sm sm:text-base font-bold tracking-tight text-[var(--folio-fg)]">
            {brand}
          </span>
        </div>

        <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-muted)]">
          {issueTag}
        </span>
      </header>

      {/* Main Split */}
      <div className="flex flex-1 min-h-0">
        {sidebarOpen && (
          <aside className="w-44 sm:w-52 shrink-0 border-r border-[var(--folio-rule)] bg-[var(--folio-surface-alt)]/55 p-3 space-y-1">
            <div className="px-2 pb-1.5 folio-font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--folio-muted)]">
              Index
            </div>
            {navItems.map((item) => {
              const isActive = item.id === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => select(item.id)}
                  className={cn(
                    "folio-focus w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[var(--folio-radius-sm)] text-xs text-left cursor-pointer",
                    isActive
                      ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] font-semibold"
                      : "text-[var(--folio-fg)] hover:bg-[var(--folio-surface)]",
                  )}
                >
                  <span className="truncate">{item.label}</span>
                  {item.badge && (
                    <span className="folio-font-mono text-[11px] opacity-80">{item.badge}</span>
                  )}
                </button>
              );
            })}
          </aside>
        )}

        <main className="flex-1 p-4 sm:p-5 bg-[var(--folio-surface)] min-w-0">
          {children ?? (
            <div className="space-y-2">
              <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
                ACTIVE SECTION · {active.toUpperCase()}
              </span>
              <h4 className="folio-font-display text-xl font-bold text-[var(--folio-fg)]">
                {navItems.find((n) => n.id === active)?.label ?? "Workspace Stage"}
              </h4>
              <p className="folio-font-serif text-sm text-[var(--folio-muted)] leading-relaxed max-w-xl">
                Every workspace surface automatically inherits the active Folio paper stock, grain
                tile, hairline borders, and bilingual serif hierarchy.
              </p>
            </div>
          )}
        </main>
      </div>

      {/* Colophon Status Bar */}
      <footer className="flex items-center justify-between px-4 py-1.5 border-t border-[var(--folio-rule)] bg-[var(--folio-surface-alt)] folio-font-mono text-[11px] text-[var(--folio-muted)]">
        <span>STOCK: {theme.toUpperCase()} ({mode})</span>
        <span>PRESS STATUS: READY</span>
      </footer>
    </div>
  );
}
