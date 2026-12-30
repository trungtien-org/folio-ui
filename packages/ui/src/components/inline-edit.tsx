/**
 * @registry
 * name="inline-edit"
 * type="ui"
 * title="Inline Edit"
 * description="Click-to-edit editorial headline or label with zero-autoFocus programmatic focus management and Enter/Escape controls."
 * registryDependencies="folio-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface InlineEditProps {
  value?: string;
  defaultValue?: string;
  onSave?: (nextValue: string) => void;
  onCancel?: () => void;
  placeholder?: string;
  label?: string;
  saveLabel?: string;
  cancelLabel?: string;
  editHint?: string;
  disabled?: boolean;
  as?: "h2" | "h3" | "p" | "span";
  className?: string;
}

export function InlineEdit({
  value,
  defaultValue = "",
  onSave,
  onCancel,
  placeholder = "Click to edit…",
  label = "Editable text",
  saveLabel = "Save",
  cancelLabel = "Cancel",
  editHint = "Edit",
  disabled = false,
  as = "h3",
  className,
}: InlineEditProps) {
  const { playSound } = useFolio();
  const isControlled = value !== undefined;
  const [internalVal, setInternalVal] = React.useState(defaultValue);
  const current = isControlled ? value : internalVal;

  const [isEditing, setIsEditing] = React.useState(false);
  const [draft, setDraft] = React.useState(current);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const cancelledRef = React.useRef(false);

  React.useEffect(() => {
    if (!isEditing) setDraft(current);
  }, [current, isEditing]);

  React.useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  const startEditing = () => {
    if (disabled) return;
    cancelledRef.current = false;
    setDraft(current);
    setIsEditing(true);
    playSound("pencil-tick", 0.14);
  };

  const commit = () => {
    if (cancelledRef.current) {
      cancelledRef.current = false;
      return;
    }
    const trimmed = draft.trim();
    const next = trimmed.length > 0 ? trimmed : current;
    if (!isControlled) setInternalVal(next);
    if (next !== current) {
      onSave?.(next);
      playSound("ink-click", 0.18);
    }
    setIsEditing(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const cancel = () => {
    cancelledRef.current = true;
    setDraft(current);
    setIsEditing(false);
    onCancel?.();
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const textClass =
    as === "h2"
      ? "folio-font-display text-xl sm:text-2xl font-bold leading-snug"
      : as === "h3"
        ? "folio-font-display text-lg font-semibold leading-snug"
        : "text-base sm:text-sm leading-relaxed";

  if (isEditing) {
    return (
      <div
        ref={wrapperRef}
        onBlur={(e) => {
          if (!wrapperRef.current?.contains(e.relatedTarget as Node | null)) {
            commit();
          }
        }}
        className={cn("inline-flex flex-wrap items-center gap-2 w-full min-w-0", className)}
      >
        <input
          ref={inputRef}
          type="text"
          aria-label={label}
          placeholder={placeholder}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              commit();
            } else if (e.key === "Escape") {
              e.preventDefault();
              cancel();
            }
          }}
          className={cn(
            "folio-focus flex-1 min-w-[160px] px-2 py-0.5 bg-[var(--folio-surface)] text-[var(--folio-fg)] border-0 border-b-2 border-[var(--folio-accent)] rounded-[var(--folio-radius-inner)] text-base sm:text-sm",
            as === "h2" && "folio-font-display text-xl sm:text-2xl font-bold leading-snug",
            as === "h3" && "folio-font-display text-lg font-semibold leading-snug",
          )}
        />
        <div className="inline-flex items-center gap-1 shrink-0">
          <button
            type="button"
            aria-label={saveLabel}
            onClick={commit}
            className="folio-press-chip folio-focus folio-touch-target inline-flex h-8 w-8 items-center justify-center rounded-[var(--folio-radius-inner)] border border-[var(--folio-border)] bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] text-xs font-bold cursor-pointer"
          >
            <span aria-hidden="true">✓</span>
          </button>
          <button
            type="button"
            aria-label={cancelLabel}
            onClick={cancel}
            className="folio-press-chip folio-focus folio-touch-target inline-flex h-8 w-8 items-center justify-center rounded-[var(--folio-radius-inner)] border border-[var(--folio-rule)] bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] text-xs font-bold cursor-pointer"
          >
            <span aria-hidden="true">✕</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <button
      ref={triggerRef}
      type="button"
      disabled={disabled}
      onClick={startEditing}
      aria-label={`${label}: ${current || placeholder}. ${editHint}`}
      className={cn(
        "folio-inline-edit-trigger folio-focus group inline-flex items-baseline gap-2 max-w-full text-left border-0 border-b border-dashed border-transparent hover:border-[var(--folio-accent)] focus-visible:border-[var(--folio-accent)] bg-transparent px-1 -mx-1 py-0.5 rounded-[var(--folio-radius-inner)] cursor-pointer disabled:cursor-not-allowed disabled:opacity-50",
        textClass,
        current ? "text-[var(--folio-fg)]" : "text-[var(--folio-muted)] italic",
        className,
      )}
    >
      <span className="min-w-0 break-words">{current || placeholder}</span>
      <span
        aria-hidden="true"
        className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)] opacity-70 group-hover:text-[var(--folio-accent)] group-hover:opacity-100 shrink-0"
      >
        ✎
      </span>
    </button>
  );
}
