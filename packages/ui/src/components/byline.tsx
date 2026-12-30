/**
 * @registry
 * name="byline"
 * type="ui"
 * title="Byline"
 * description="Editorial author byline and contributor strip with monogram avatar, beat/role, dateline, date, and reading time."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface BylineAuthor {
  name: string;
  role?: string;
  initials?: string;
  avatarUrl?: string;
}

export interface BylineProps extends React.HTMLAttributes<HTMLDivElement> {
  author: BylineAuthor | string;
  coAuthors?: readonly (BylineAuthor | string)[];
  date?: string;
  location?: string;
  readingTime?: string;
  variant?: "inline" | "stacked" | "compact";
}

function normalizeAuthor(input: BylineAuthor | string): BylineAuthor {
  if (typeof input === "string") {
    return { name: input };
  }
  return input;
}

function getInitials(author: BylineAuthor): string {
  if (author.initials) return author.initials.slice(0, 2).toUpperCase();
  const parts = author.name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "AU";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function Byline({
  author,
  coAuthors = [],
  date,
  location,
  readingTime,
  variant = "inline",
  className,
  ...props
}: BylineProps) {
  const primary = normalizeAuthor(author);
  const others = coAuthors.map(normalizeAuthor);
  const allAuthors = [primary, ...others];
  const metaParts = [location, date, readingTime].filter(Boolean) as string[];

  if (variant === "compact") {
    return (
      <div
        className={cn(
          "flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs folio-font-mono text-[var(--folio-muted)]",
          className,
        )}
        {...props}
      >
        <span className="font-semibold text-[var(--folio-fg)]">
          {allAuthors.map((a) => a.name).join(", ")}
        </span>
        {metaParts.map((part) => (
          <React.Fragment key={part}>
            <span aria-hidden="true">·</span>
            <span className="folio-num">{part}</span>
          </React.Fragment>
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex items-center gap-3 min-w-0",
        variant === "stacked" && "flex-col items-start gap-2",
        className,
      )}
      {...props}
    >
      <div className="flex items-center -space-x-2 shrink-0" aria-hidden="true">
        {allAuthors.slice(0, 3).map((person) =>
          person.avatarUrl ? (
            <img
              key={person.name}
              src={person.avatarUrl}
              alt=""
              className="h-9 w-9 rounded-full object-cover border border-[var(--folio-border)] ring-2 ring-[var(--folio-surface)]"
            />
          ) : (
            <span
              key={person.name}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--folio-border)] bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] folio-font-mono text-xs font-semibold ring-2 ring-[var(--folio-surface)]"
            >
              {getInitials(person)}
            </span>
          ),
        )}
      </div>

      <div className="min-w-0 space-y-0.5">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="folio-font-sans text-sm font-semibold text-[var(--folio-fg)]">
            {allAuthors.map((a) => a.name).join(" & ")}
          </span>
          {primary.role && (
            <span className="folio-font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--folio-muted)]">
              {primary.role}
            </span>
          )}
        </div>
        {metaParts.length > 0 && (
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 folio-font-mono text-[11px] text-[var(--folio-muted)]">
            {metaParts.map((part, idx) => (
              <React.Fragment key={part}>
                {idx > 0 && <span aria-hidden="true">·</span>}
                <span className="folio-num">{part}</span>
              </React.Fragment>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
