/**
 * @registry
 * name="tag-input"
 * type="ui"
 * title="Tag Input"
 * description="Library classification tag input supporting Enter/comma entry, Backspace removal, and quick catalog suggestions."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface TagInputProps {
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (tags: string[]) => void;
  placeholder?: string;
  suggestions?: string[];
  maxTags?: number;
  className?: string;
}

export function TagInput({
  value: controlledValue,
  defaultValue = ["risograph", "editorial", "140gsm"],
  onValueChange,
  placeholder = "Add catalog tag & press Enter...",
  suggestions = [],
  maxTags = 12,
  className,
}: TagInputProps) {
  const { playSound } = useFolio();
  const [internal, setInternal] = React.useState<string[]>(defaultValue);
  const [draft, setDraft] = React.useState("");

  const tags = controlledValue !== undefined ? controlledValue : internal;

  const commitTags = (next: string[]) => {
    if (controlledValue === undefined) setInternal(next);
    onValueChange?.(next);
  };

  const addTag = (raw: string) => {
    const clean = raw.trim().replace(/,$/, "");
    if (!clean || tags.includes(clean) || tags.length >= maxTags) return;
    playSound("pencil-tick", 0.25);
    commitTags([...tags, clean]);
    setDraft("");
  };

  const removeTag = (tag: string) => {
    playSound("paper-tear", 0.2);
    commitTags(tags.filter((t) => t !== tag));
  };

  const availableSuggestions = suggestions.filter((s) => !tags.includes(s));

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex flex-wrap items-center gap-1.5 min-h-[42px] px-2.5 py-2 bg-[var(--folio-surface)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] shadow-[var(--folio-shadow)] focus-within:ring-2 focus-within:ring-[var(--folio-accent)]">
        {tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface-alt)] border border-[var(--folio-border)]/70 folio-font-mono text-[11px] text-[var(--folio-fg)]"
          >
            <span>#{tag}</span>
            <button
              type="button"
              aria-label={`Remove tag ${tag}`}
              onClick={() => removeTag(tag)}
              className="text-[var(--folio-muted)] hover:text-[var(--folio-danger)] cursor-pointer leading-none"
            >
              ×
            </button>
          </span>
        ))}

        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              addTag(draft);
            } else if (e.key === "Backspace" && !draft && tags.length > 0) {
              removeTag(tags[tags.length - 1]);
            }
          }}
          placeholder={tags.length >= maxTags ? "Tag limit reached" : placeholder}
          disabled={tags.length >= maxTags}
          className="flex-1 min-w-[130px] bg-transparent text-xs text-[var(--folio-fg)] placeholder:text-[var(--folio-muted)] focus:outline-none focus-visible:outline-2 focus-visible:outline-[var(--folio-accent)]"
        />
      </div>

      {availableSuggestions.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--folio-muted)]">
            Index:
          </span>
          {availableSuggestions.map((sug) => (
            <button
              key={sug}
              type="button"
              onClick={() => addTag(sug)}
              className="folio-focus px-2 py-0.5 text-[11px] folio-font-mono border border-dashed border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] text-[var(--folio-muted)] hover:border-[var(--folio-accent)] hover:text-[var(--folio-accent)] cursor-pointer"
            >
              + {sug}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
