/**
 * @registry
 * name="article-header"
 * type="block"
 * title="Article Header"
 * description="Editorial magazine article opener with section kicker, headline, standfirst deck, byline, and optional plate slot."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Byline, type BylineAuthor } from "../components/byline";

export interface ArticleHeaderProps extends React.HTMLAttributes<HTMLElement> {
  section?: string;
  issue?: string;
  headline: string;
  as?: "h1" | "h2";
  standfirst?: string;
  author?: BylineAuthor | string;
  coAuthors?: readonly (BylineAuthor | string)[];
  date?: string;
  location?: string;
  readingTime?: string;
  align?: "left" | "centered";
  cover?: React.ReactNode;
  coverCaption?: string;
}

export function ArticleHeader({
  section,
  issue,
  headline,
  as = "h1",
  standfirst,
  author,
  coAuthors,
  date,
  location,
  readingTime,
  align = "left",
  cover,
  coverCaption,
  className,
  ...props
}: ArticleHeaderProps) {
  const centered = align === "centered";
  const HeadingTag = as;

  return (
    <header
      className={cn(
        "space-y-4 border-b border-[var(--folio-border)] pb-6",
        centered && "text-center",
        className,
      )}
      {...props}
    >
      {(section || issue) && (
        <div
          className={cn(
            "flex flex-wrap items-center gap-2 folio-font-mono text-[11px] uppercase tracking-[0.14em]",
            centered && "justify-center",
          )}
        >
          {section && (
            <span className="font-semibold text-[var(--folio-accent)]">{section}</span>
          )}
          {section && issue && <span aria-hidden="true" className="text-[var(--folio-muted)]">·</span>}
          {issue && <span className="text-[var(--folio-muted)] folio-num">{issue}</span>}
        </div>
      )}

      <HeadingTag
        className={cn(
          "folio-font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] tracking-tight text-[var(--folio-fg)]",
          centered && "mx-auto max-w-3xl",
        )}
      >
        {headline}
      </HeadingTag>

      {standfirst && (
        <p
          className={cn(
            "folio-font-serif text-base sm:text-lg leading-relaxed text-[var(--folio-muted)] max-w-2xl",
            centered && "mx-auto",
          )}
        >
          {standfirst}
        </p>
      )}

      {author && (
        <div className={cn("pt-1", centered && "flex justify-center")}>
          <Byline
            author={author}
            coAuthors={coAuthors}
            date={date}
            location={location}
            readingTime={readingTime}
          />
        </div>
      )}

      {cover && (
        <figure className="pt-2 space-y-2">
          <div className="overflow-hidden border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface-alt)]">
            {cover}
          </div>
          {coverCaption && (
            <figcaption className="folio-font-mono text-[11px] text-[var(--folio-muted)] leading-snug text-left">
              {coverCaption}
            </figcaption>
          )}
        </figure>
      )}
    </header>
  );
}
