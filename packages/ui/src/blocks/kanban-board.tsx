/**
 * @registry
 * name="kanban-board"
 * type="block"
 * title="Kanban Board"
 * description="Newsroom & editorial desk Kanban board (Ideas → Editing → Typesetting → Press Ready) with interactive stage movement and quick card entry."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface KanbanCardItem {
  id: string;
  title: string;
  tag: string;
  assignee: string;
  columnId: string;
}

export interface KanbanColumnDef {
  id: string;
  title: string;
  accent?: string;
}

export interface KanbanBoardProps {
  columns?: KanbanColumnDef[];
  initialCards?: KanbanCardItem[];
  className?: string;
}

const DEFAULT_COLUMNS: KanbanColumnDef[] = [
  { id: "ideas", title: "01 · Pitch & Ideas" },
  { id: "editing", title: "02 · Copy Edit" },
  { id: "layout", title: "03 · Typesetting" },
  { id: "press", title: "04 · Press Ready" },
];

const DEFAULT_CARDS: KanbanCardItem[] = [
  { id: "k1", title: "Saigon Type Foundry Profile", tag: "ESSAY", assignee: "Linh", columnId: "ideas" },
  { id: "k2", title: "Riso Soy Ink Overprint Guide", tag: "CRAFT", assignee: "Minh", columnId: "editing" },
  { id: "k3", title: "Issue #14 Broadsheet Cover", tag: "COVER", assignee: "Hải", columnId: "layout" },
  { id: "k4", title: "Midori Paper Archival Spec", tag: "PRINT", assignee: "An", columnId: "press" },
];

export function KanbanBoard({
  columns = DEFAULT_COLUMNS,
  initialCards = DEFAULT_CARDS,
  className,
}: KanbanBoardProps) {
  const { playSound } = useFolio();
  const [cards, setCards] = React.useState<KanbanCardItem[]>(initialCards);
  const [draftTitle, setDraftTitle] = React.useState("");

  const moveCard = (cardId: string, delta: number) => {
    playSound("page-turn", 0.25);
    setCards((prev) =>
      prev.map((c) => {
        if (c.id !== cardId) return c;
        const idx = columns.findIndex((col) => col.id === c.columnId);
        const nextIdx = Math.max(0, Math.min(columns.length - 1, idx + delta));
        return { ...c, columnId: columns[nextIdx].id };
      }),
    );
  };

  const addPitch = (e: React.FormEvent) => {
    e.preventDefault();
    const title = draftTitle.trim();
    if (!title || columns.length === 0) return;
    playSound("pencil-tick", 0.3);
    setCards((prev) => [
      {
        id: `k-${Date.now()}`,
        title,
        tag: "NEW",
        assignee: "Desk",
        columnId: columns[0].id,
      },
      ...prev,
    ]);
    setDraftTitle("");
  };

  return (
    <div className={cn("folio-sheet p-4 sm:p-5 space-y-4", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--folio-rule)] pb-3">
        <div>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            NEWSROOM DESK BOARD
          </span>
          <h3 className="folio-font-display text-lg font-bold text-[var(--folio-fg)]">
            Editorial Production Kanban
          </h3>
        </div>
        <form onSubmit={addPitch} className="flex items-center gap-1.5">
          <input
            type="text"
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            placeholder="New story slug..."
            className="folio-focus h-8 w-40 sm:w-52 px-2.5 text-xs bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] placeholder:text-[var(--folio-muted)]"
          />
          <button
            type="submit"
            className="folio-focus folio-press h-8 px-3 text-xs font-semibold bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] cursor-pointer"
          >
            + Pitch
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {columns.map((col, colIdx) => {
          const colCards = cards.filter((c) => c.columnId === col.id);
          return (
            <div
              key={col.id}
              className="folio-inset p-3 flex flex-col gap-2.5 min-h-[210px]"
            >
              <div className="flex items-center justify-between border-b border-[var(--folio-rule)] pb-2">
                <span className="folio-font-mono text-[11px] uppercase tracking-[0.1em] font-semibold text-[var(--folio-fg)]">
                  {col.title}
                </span>
                <span className="folio-font-mono text-[11px] px-1.5 py-0.5 rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] border border-[var(--folio-rule)] text-[var(--folio-muted)]">
                  {colCards.length}
                </span>
              </div>

              <div className="space-y-2 flex-1">
                {colCards.map((card) => (
                  <div
                    key={card.id}
                    className="p-2.5 bg-[var(--folio-surface)] border border-[var(--folio-border)]/80 rounded-[var(--folio-radius-sm)] shadow-[var(--folio-shadow)] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="folio-font-mono text-[11px] uppercase tracking-[0.12em] px-1.5 py-0.5 rounded-[2px] bg-[var(--folio-surface-alt)] text-[var(--folio-accent)] font-semibold">
                        {card.tag}
                      </span>
                      <span className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
                        @{card.assignee}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[var(--folio-fg)] leading-snug">
                      {card.title}
                    </p>
                    <div className="flex items-center justify-between pt-1.5 border-t border-dashed border-[var(--folio-rule)]">
                      <button
                        type="button"
                        disabled={colIdx === 0}
                        onClick={() => moveCard(card.id, -1)}
                        aria-label={`Move ${card.title} left`}
                        className="folio-focus text-[11px] folio-font-mono px-1.5 py-0.5 border border-[var(--folio-rule)] rounded-[2px] hover:border-[var(--folio-border)] disabled:opacity-30 cursor-pointer"
                      >
                        ← Back
                      </button>
                      <button
                        type="button"
                        disabled={colIdx === columns.length - 1}
                        onClick={() => moveCard(card.id, 1)}
                        aria-label={`Move ${card.title} right`}
                        className="folio-focus text-[11px] folio-font-mono px-1.5 py-0.5 border border-[var(--folio-rule)] rounded-[2px] hover:border-[var(--folio-accent)] hover:text-[var(--folio-accent)] disabled:opacity-30 cursor-pointer"
                      >
                        Next →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
