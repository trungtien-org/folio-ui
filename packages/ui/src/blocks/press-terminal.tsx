/**
 * @registry
 * name="press-terminal"
 * type="block"
 * title="Press Terminal"
 * description="Interactive publishing & print-shop command console supporting built-in commands (help, status, proof, inks, clear)."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface PressTerminalLine {
  id: string;
  kind: "cmd" | "out" | "ok";
  text: string;
}

export interface PressTerminalProps {
  title?: string;
  className?: string;
}

const INITIAL_LINES: PressTerminalLine[] = [
  { id: "l1", kind: "ok", text: "FOLIO PRESS CONSOLE v2.0 — type `help` for commands" },
  { id: "l2", kind: "cmd", text: "folio status" },
  { id: "l3", kind: "out", text: "5 materials online · 105 registry items · 0 visual regressions" },
];

export function PressTerminal({
  title = "folio-press-cli — tty0",
  className,
}: PressTerminalProps) {
  const { theme, mode, playSound } = useFolio();
  const [lines, setLines] = React.useState<PressTerminalLine[]>(INITIAL_LINES);
  const [input, setInput] = React.useState("");

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    playSound("pencil-tick", 0.25);

    if (cmd === "clear") {
      setLines([]);
      setInput("");
      return;
    }

    let response = `Unknown command "${cmd}". Try: help, status, proof, inks, clear`;
    let kind: "out" | "ok" = "out";

    if (cmd === "help") {
      response = "Commands: status · proof · inks · theme · clear";
    } else if (cmd === "status") {
      response = `Material=${theme} · Mode=${mode} · Grain=180x180 SVG tile · Registry=105 items`;
      kind = "ok";
    } else if (cmd === "proof") {
      response = "PASS · Contrast > 13:1 AAA · Vietnamese diacritics verified · PDF/X-4 ready";
      kind = "ok";
      playSound("stamp-thud", 0.35);
    } else if (cmd === "inks") {
      response = "Drums loaded: Fluorescent Pink (#FF48B0), Medium Blue (#3255A4), Sunflower (#FFB511)";
    } else if (cmd === "theme") {
      response = `Active surface: data-folio-theme="${theme}" data-folio-mode="${mode}"`;
    }

    setLines((prev) => [
      ...prev,
      { id: `c-${Date.now()}`, kind: "cmd", text: cmd },
      { id: `o-${Date.now() + 1}`, kind, text: response },
    ]);
    setInput("");
  };

  return (
    <div className={cn("folio-sheet overflow-hidden", className)}>
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 border-b border-[var(--folio-border)] bg-[var(--folio-surface-alt)]">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--folio-accent)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--folio-accent-2)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--folio-accent-3)]" />
          <span className="ml-2 folio-font-mono text-[11px] font-semibold text-[var(--folio-fg)]">
            {title}
          </span>
        </div>
        <div className="flex gap-1">
          {["status", "proof", "inks"].map((quick) => (
            <button
              key={quick}
              type="button"
              onClick={() => runCommand(quick)}
              className="folio-focus folio-font-mono text-[11px] px-2 py-0.5 border border-[var(--folio-rule)] rounded-[2px] bg-[var(--folio-surface)] hover:border-[var(--folio-accent)] cursor-pointer"
            >
              {quick}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 bg-[var(--folio-surface)] folio-font-mono text-xs space-y-1.5 min-h-[165px] max-h-[220px] overflow-y-auto">
        {lines.map((line) => (
          <div
            key={line.id}
            className={cn(
              "leading-relaxed",
              line.kind === "cmd"
                ? "text-[var(--folio-accent)] font-semibold"
                : line.kind === "ok"
                  ? "text-[var(--folio-success)]"
                  : "text-[var(--folio-fg)]",
            )}
          >
            {line.kind === "cmd" ? `$ ${line.text}` : line.text}
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(input);
        }}
        className="flex items-center gap-2 px-3.5 py-2 border-t border-[var(--folio-rule)] bg-[var(--folio-surface-alt)]/60"
      >
        <span className="folio-font-mono text-xs font-bold text-[var(--folio-accent)]">$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type `proof`, `inks`, `status`, or `help`..."
          className="flex-1 bg-transparent folio-font-mono text-xs text-[var(--folio-fg)] placeholder:text-[var(--folio-muted)] focus:outline-none focus-visible:outline-2 focus-visible:outline-[var(--folio-accent)]"
        />
        <button
          type="submit"
          className="folio-focus px-2.5 py-1 folio-font-mono text-[11px] font-semibold uppercase border border-[var(--folio-border)] rounded-[2px] bg-[var(--folio-surface)] hover:bg-[var(--folio-accent)] hover:text-[var(--folio-accent-fg)] cursor-pointer"
        >
          Run
        </button>
      </form>
    </div>
  );
}
