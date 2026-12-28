/**
 * @registry
 * name="pagination"
 * type="ui"
 * title="Pagination"
 * description="Folio page-number pagination bar styled like archival journal folios."
 */
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({ page, totalPages, onPageChange, className }: PaginationProps) {
  const { playSound } = useFolio();
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const go = (p: number) => {
    if (p < 1 || p > totalPages || p === page) return;
    playSound("page-turn", 0.24);
    onPageChange(p);
  };

  return (
    <nav aria-label="Pagination" className={cn("inline-flex items-center gap-1", className)}>
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => go(page - 1)}
        className="folio-focus h-8 px-2.5 folio-font-mono text-xs border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-[var(--folio-fg)] disabled:opacity-40 cursor-pointer"
      >
        ←
      </button>
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          aria-current={p === page ? "page" : undefined}
          onClick={() => go(p)}
          className={cn(
            "folio-focus h-8 min-w-8 px-2 folio-font-mono text-xs border rounded-[var(--folio-radius-sm)] cursor-pointer transition-colors",
            p === page
              ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
              : "bg-[var(--folio-surface)] text-[var(--folio-fg)] border-[var(--folio-rule)] hover:border-[var(--folio-border)]",
          )}
        >
          {String(p).padStart(2, "0")}
        </button>
      ))}
      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => go(page + 1)}
        className="folio-focus h-8 px-2.5 folio-font-mono text-xs border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-[var(--folio-fg)] disabled:opacity-40 cursor-pointer"
      >
        →
      </button>
    </nav>
  );
}
