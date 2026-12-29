/**
 * @registry
 * name="data-table"
 * type="block"
 * title="Data Table"
 * description="Editorial ledger data table with live search, column sorting, row selection checkboxes, status stamps, and pagination."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface DataTableColumn<T> {
  key: keyof T & string;
  header: string;
  align?: "left" | "right";
  sortable?: boolean;
  render?: (value: T[keyof T], row: T) => React.ReactNode;
}

export interface DataTableProps<T extends { id: string }> {
  title?: string;
  subtitle?: string;
  columns: DataTableColumn<T>[];
  data: T[];
  pageSize?: number;
  searchable?: boolean;
  selectable?: boolean;
  onSelectionChange?: (selectedIds: string[]) => void;
  className?: string;
}

export function DataTable<T extends { id: string }>({
  title = "Editorial Press Ledger",
  subtitle,
  columns,
  data,
  pageSize = 5,
  searchable = true,
  selectable = true,
  onSelectionChange,
  className,
}: DataTableProps<T>) {
  const { playSound } = useFolio();
  const [query, setQuery] = React.useState("");
  const [sortKey, setSortKey] = React.useState<string | null>(null);
  const [sortDir, setSortDir] = React.useState<"asc" | "desc">("asc");
  const [selected, setSelected] = React.useState<Set<string>>(new Set());
  const [page, setPage] = React.useState(1);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return data;
    return data.filter((row) =>
      columns.some((col) => String(row[col.key] ?? "").toLowerCase().includes(q)),
    );
  }, [data, columns, query]);

  const sorted = React.useMemo(() => {
    if (!sortKey) return filtered;
    return [...filtered].sort((a, b) => {
      const av = a[sortKey as keyof T];
      const bv = b[sortKey as keyof T];
      const cmp =
        typeof av === "number" && typeof bv === "number"
          ? av - bv
          : String(av ?? "").localeCompare(String(bv ?? ""));
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [filtered, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const rows = sorted.slice((safePage - 1) * pageSize, safePage * pageSize);

  const toggleSort = (key: string) => {
    playSound("pencil-tick", 0.2);
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const toggleRow = (id: string) => {
    playSound("ink-click", 0.18);
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelected(next);
    onSelectionChange?.(Array.from(next));
  };

  const allPageSelected = rows.length > 0 && rows.every((r) => selected.has(r.id));

  const toggleAllPage = () => {
    playSound("ink-click", 0.2);
    const next = new Set(selected);
    if (allPageSelected) {
      rows.forEach((r) => next.delete(r.id));
    } else {
      rows.forEach((r) => next.add(r.id));
    }
    setSelected(next);
    onSelectionChange?.(Array.from(next));
  };

  return (
    <div className={cn("folio-sheet overflow-hidden", className)}>
      {/* Masthead Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[var(--folio-border)] bg-[var(--folio-surface-alt)]">
        <div>
          <h3 className="folio-font-display text-base font-bold text-[var(--folio-fg)]">
            {title}
          </h3>
          {subtitle && (
            <p className="text-xs text-[var(--folio-muted)]">{subtitle}</p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {selected.size > 0 && (
            <span className="px-2 py-1 rounded-[var(--folio-radius-sm)] bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] folio-font-mono text-[11px] font-semibold">
              {selected.size} selected
            </span>
          )}
          {searchable && (
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search ledger..."
              className="folio-focus h-8 w-44 sm:w-56 px-2.5 text-xs bg-[var(--folio-surface)] text-[var(--folio-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] placeholder:text-[var(--folio-muted)]"
            />
          )}
        </div>
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-[var(--folio-border)] bg-[var(--folio-surface-alt)]/50">
              {selectable && (
                <th className="w-10 px-3 py-2.5 text-left">
                  <input
                    type="checkbox"
                    aria-label="Select all rows"
                    checked={allPageSelected}
                    onChange={toggleAllPage}
                    className="accent-[var(--folio-accent)] cursor-pointer"
                  />
                </th>
              )}
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    "px-3 py-2.5 folio-font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--folio-muted)] font-semibold select-none",
                    col.align === "right" ? "text-right" : "text-left",
                  )}
                >
                  {col.sortable !== false ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(col.key)}
                      className="inline-flex items-center gap-1 hover:text-[var(--folio-fg)] cursor-pointer"
                    >
                      <span>{col.header}</span>
                      <span className="text-[11px]">
                        {sortKey === col.key ? (sortDir === "asc" ? "▲" : "▼") : "⇅"}
                      </span>
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (selectable ? 1 : 0)}
                  className="px-4 py-8 text-center folio-font-mono text-xs text-[var(--folio-muted)]"
                >
                  No ledger entries match &ldquo;{query}&rdquo;.
                </td>
              </tr>
            ) : (
              rows.map((row) => {
                const isSel = selected.has(row.id);
                return (
                  <tr
                    key={row.id}
                    className={cn(
                      "border-b border-[var(--folio-rule)] last:border-b-0 transition-colors",
                      isSel
                        ? "bg-[var(--folio-highlight)]/25"
                        : "hover:bg-[var(--folio-surface-alt)]/60",
                    )}
                  >
                    {selectable && (
                      <td className="px-3 py-2.5">
                        <input
                          type="checkbox"
                          aria-label={`Select row ${row.id}`}
                          checked={isSel}
                          onChange={() => toggleRow(row.id)}
                          className="accent-[var(--folio-accent)] cursor-pointer"
                        />
                      </td>
                    )}
                    {columns.map((col) => (
                      <td
                        key={col.key}
                        className={cn(
                          "px-3 py-2.5 text-[var(--folio-fg)]",
                          col.align === "right" && "text-right folio-font-mono tabular-nums",
                        )}
                      >
                        {col.render ? col.render(row[col.key], row) : String(row[col.key] ?? "")}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Footer Pagination */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-t border-[var(--folio-rule)] bg-[var(--folio-surface-alt)]/40 folio-font-mono text-[11px] text-[var(--folio-muted)]">
        <span>
          Showing {rows.length} of {sorted.length} entries
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => {
              playSound("page-turn", 0.2);
              setPage((p) => Math.max(1, p - 1));
            }}
            className="folio-focus px-2 py-1 border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-[var(--folio-fg)] disabled:opacity-40 cursor-pointer"
          >
            Prev
          </button>
          <span className="px-2 tabular-nums">
            {safePage} / {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => {
              playSound("page-turn", 0.2);
              setPage((p) => Math.min(totalPages, p + 1));
            }}
            className="folio-focus px-2 py-1 border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-[var(--folio-fg)] disabled:opacity-40 cursor-pointer"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
