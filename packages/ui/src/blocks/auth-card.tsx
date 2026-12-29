/**
 * @registry
 * name="auth-card"
 * type="block"
 * title="Auth Card"
 * description="Archival reader library card & sign-in/register form with card number stamp, mode switch, and submission feedback."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface AuthCardProps {
  publication?: string;
  onAuthenticate?: (payload: { mode: "signin" | "signup"; email: string }) => void;
  className?: string;
}

export function AuthCard({
  publication = "MERIDIAN ARCHIVE LIBRARY",
  onAuthenticate,
  className,
}: AuthCardProps) {
  const { playSound } = useFolio();
  const [authMode, setAuthMode] = React.useState<"signin" | "signup">("signin");
  const [email, setEmail] = React.useState("reader@meridian.press");
  const [password, setPassword] = React.useState("••••••••••••");
  const [issued, setIssued] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    playSound("stamp-thud", 0.4);
    setIssued(true);
    onAuthenticate?.({ mode: authMode, email });
  };

  return (
    <div className={cn("folio-sheet w-full max-w-md overflow-hidden", className)}>
      {/* Library Card Top Header */}
      <div className="px-5 py-3.5 border-b-2 border-[var(--folio-border)] bg-[var(--folio-surface-alt)] flex items-center justify-between gap-2">
        <div>
          <div className="folio-font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--folio-accent)] font-bold">
            READER BORROWER CARD
          </div>
          <div className="folio-font-display text-base font-bold text-[var(--folio-fg)]">
            {publication}
          </div>
        </div>
        <span className="folio-font-mono text-[11px] px-2 py-0.5 border border-[var(--folio-border)] rounded-[2px] bg-[var(--folio-surface)] text-[var(--folio-muted)]">
          NO. 04218
        </span>
      </div>

      <form onSubmit={handleSubmit} className="p-5 space-y-4">
        <div className="grid grid-cols-2 border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] overflow-hidden">
          {(["signin", "signup"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                playSound("ink-click", 0.18);
                setAuthMode(m);
                setIssued(false);
              }}
              className={cn(
                "folio-focus py-1.5 folio-font-mono text-xs cursor-pointer",
                authMode === m
                  ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] font-semibold"
                  : "bg-[var(--folio-surface-alt)] text-[var(--folio-muted)]",
              )}
            >
              {m === "signin" ? "Sign In" : "Issue Card"}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          <label className="block space-y-1">
            <span className="folio-font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--folio-muted)]">
              Reader Email
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="folio-focus w-full h-9 px-3 text-sm bg-[var(--folio-surface)] text-[var(--folio-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)]"
            />
          </label>

          <label className="block space-y-1">
            <span className="folio-font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--folio-muted)]">
              Passphrase
            </span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="folio-focus w-full h-9 px-3 text-sm bg-[var(--folio-surface)] text-[var(--folio-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)]"
            />
          </label>
        </div>

        <button
          type="submit"
          className="folio-focus folio-press w-full py-2.5 text-sm font-semibold bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] shadow-[var(--folio-shadow)] cursor-pointer"
        >
          {authMode === "signin" ? "Stamp & Enter Archive" : "Issue New Reader Card"}
        </button>

        {issued && (
          <div className="p-2.5 folio-inset flex items-center justify-between text-xs">
            <span className="text-[var(--folio-fg)] truncate">Welcome back, {email}</span>
            <span className="folio-font-mono text-[11px] font-bold uppercase text-[var(--folio-success)] shrink-0 ml-2">
              VERIFIED ✓
            </span>
          </div>
        )}
      </form>
    </div>
  );
}
