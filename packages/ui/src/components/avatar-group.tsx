/**
 * @registry
 * name="avatar-group"
 * type="ui"
 * title="Avatar Group"
 * description="Overlapping editorial contributor monograms and avatars with surface-matched rings and tabular overflow badge."
 * registryDependencies="folio-provider"
 */
import { cn } from "../lib/cn";

export interface AvatarGroupItem {
  id: string;
  name: string;
  role?: string;
  initials?: string;
  src?: string;
  tone?: "accent" | "ink2" | "ink3" | "neutral";
}

export interface AvatarGroupProps {
  items: readonly AvatarGroupItem[];
  max?: number;
  size?: "sm" | "md" | "lg";
  overflowLabel?: (count: number) => string;
  ariaLabel?: string;
  className?: string;
}

const TONE_CLASS: Record<NonNullable<AvatarGroupItem["tone"]>, string> = {
  accent: "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)]",
  ink2: "bg-[var(--folio-accent-2)] text-[var(--folio-accent-2-fg,#ffffff)]",
  ink3: "bg-[var(--folio-accent-3)] text-[var(--folio-accent-3-fg,#1a1408)]",
  neutral: "bg-[var(--folio-surface-alt)] text-[var(--folio-fg)]",
};

function deriveInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function AvatarGroup({
  items,
  max = 4,
  size = "md",
  overflowLabel = (count) => `+${count}`,
  ariaLabel,
  className,
}: AvatarGroupProps) {
  const safeMax = Math.max(1, max);
  const visible = items.slice(0, safeMax);
  const overflow = items.slice(safeMax);

  const dimClass =
    size === "sm"
      ? "h-7 w-7 text-[11px]"
      : size === "lg"
        ? "h-10 w-10 text-xs"
        : "h-8 w-8 text-[11px]";

  const overlapClass = size === "lg" ? "-space-x-2.5" : "-space-x-2";
  const groupLabel =
    ariaLabel ?? `Contributors: ${items.map((item) => item.name).join(", ")}`;

  return (
    <div
      role="group"
      aria-label={groupLabel}
      className={cn("folio-avatar-group inline-flex items-center", overlapClass, className)}
    >
      {visible.map((item, idx) => {
        const tone = item.tone ?? (idx === 0 ? "accent" : idx === 1 ? "ink2" : idx === 2 ? "ink3" : "neutral");
        const titleText = item.role ? `${item.name} — ${item.role}` : item.name;
        return (
          <span
            key={item.id}
            title={titleText}
            className={cn(
              "folio-avatar-item inline-flex items-center justify-center shrink-0 overflow-hidden rounded-full ring-2 ring-[var(--folio-surface)] border border-[var(--folio-border)] font-semibold folio-font-mono select-none",
              dimClass,
              TONE_CLASS[tone],
            )}
          >
            {item.src ? (
              <img
                src={item.src}
                alt={item.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <span>{item.initials ?? deriveInitials(item.name)}</span>
            )}
          </span>
        );
      })}

      {overflow.length > 0 && (
        <span
          title={overflow.map((item) => (item.role ? `${item.name} — ${item.role}` : item.name)).join(", ")}
          className={cn(
            "folio-avatar-item folio-num inline-flex items-center justify-center shrink-0 rounded-full ring-2 ring-[var(--folio-surface)] border border-[var(--folio-border)] bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] folio-font-mono font-semibold select-none",
            dimClass,
          )}
        >
          {overflowLabel(overflow.length)}
        </span>
      )}
    </div>
  );
}
