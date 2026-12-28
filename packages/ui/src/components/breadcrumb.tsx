/**
 * @registry
 * name="breadcrumb"
 * type="ui"
 * title="Breadcrumb"
 * description="Editorial section path breadcrumb with hairline slash dividers."
 */
import { cn } from "../lib/cn";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

export function Breadcrumb({
  items,
  className,
}: {
  items: readonly BreadcrumbItem[];
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={cn("folio-font-mono text-xs", className)}>
      <ol className="flex flex-wrap items-center gap-1.5 text-[var(--folio-muted)]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && <span aria-hidden="true">/</span>}
              {isLast ? (
                <span aria-current="page" className="text-[var(--folio-fg)] font-medium">
                  {item.label}
                </span>
              ) : item.href ? (
                <a
                  href={item.href}
                  onClick={item.onClick}
                  className="hover:text-[var(--folio-accent)] underline-offset-4 hover:underline"
                >
                  {item.label}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={item.onClick}
                  className="hover:text-[var(--folio-accent)] cursor-pointer"
                >
                  {item.label}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
