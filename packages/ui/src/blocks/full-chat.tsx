/**
 * @registry
 * name="full-chat"
 * type="block"
 * title="Full Chat"
 * description="Multi-channel newsroom & editorial AI desk chat workspace with channel index, cited replies, and live message composer."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface ChatMessageItem {
  id: string;
  channel: string;
  author: string;
  role: "editor" | "ai";
  time: string;
  body: string;
  citation?: string;
}

export interface FullChatProps {
  channels?: string[];
  initialMessages?: ChatMessageItem[];
  className?: string;
}

const DEFAULT_CHANNELS = ["front-page", "riso-press", "vietnamese-copy"];

const DEFAULT_MESSAGES: ChatMessageItem[] = [
  {
    id: "m1",
    channel: "front-page",
    author: "Minh Anh",
    role: "editor",
    time: "09:14",
    body: "Can we tighten the Issue #14 masthead deck to 24 words so the DropCap breathes above the fold?",
  },
  {
    id: "m2",
    channel: "front-page",
    author: "Folio Desk AI",
    role: "ai",
    time: "09:15",
    body: "Trimmed deck to 21 words and added a Tufte margin note linking to the 140gsm paper colophon.",
    citation: "editorial-grid.tsx · L42",
  },
  {
    id: "m3",
    channel: "riso-press",
    author: "Press Operator",
    role: "editor",
    time: "10:02",
    body: "Medium Blue drum offset looks crisp at +3px/+2px registration on uncoated cream cotton.",
  },
  {
    id: "m4",
    channel: "vietnamese-copy",
    author: "Folio Desk AI",
    role: "ai",
    time: "10:28",
    body: "Checked stacked Vietnamese marks (ế, ắ, ộ, ử) at 16px Source Serif 4 — zero vertical collisions.",
    citation: "tokens.css · L48",
  },
];

export function FullChat({
  channels = DEFAULT_CHANNELS,
  initialMessages = DEFAULT_MESSAGES,
  className,
}: FullChatProps) {
  const { playSound } = useFolio();
  const [channel, setChannel] = React.useState(channels[0] ?? "front-page");
  const [messages, setMessages] = React.useState<ChatMessageItem[]>(initialMessages);
  const [draft, setDraft] = React.useState("");

  const visible = messages.filter((m) => m.channel === channel);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    playSound("page-turn", 0.28);
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    const userMsg: ChatMessageItem = {
      id: `m-${Date.now()}`,
      channel,
      author: "You (Editor)",
      role: "editor",
      time,
      body: text,
    };
    const replyMsg: ChatMessageItem = {
      id: `m-ai-${Date.now() + 1}`,
      channel,
      author: "Folio Desk AI",
      role: "ai",
      time,
      body: `Logged to #${channel}. Proof checklist updated for next press review.`,
      citation: `${channel}.log`,
    };
    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setDraft("");
  };

  return (
    <div className={cn("folio-sheet overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[340px]", className)}>
      {/* Channel Sidebar */}
      <aside className="md:col-span-4 border-b md:border-b-0 md:border-r border-[var(--folio-rule)] bg-[var(--folio-surface-alt)] p-3.5 space-y-3">
        <div className="border-b border-[var(--folio-rule)] pb-2">
          <div className="folio-font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            NEWSROOM DESKS
          </div>
          <div className="folio-font-display text-sm font-bold text-[var(--folio-fg)]">
            Editorial Wire
          </div>
        </div>
        <div className="flex md:flex-col gap-1.5 overflow-x-auto">
          {channels.map((ch) => {
            const active = ch === channel;
            return (
              <button
                key={ch}
                type="button"
                onClick={() => {
                  playSound("ink-click", 0.18);
                  setChannel(ch);
                }}
                className={cn(
                  "folio-focus flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[var(--folio-radius-sm)] folio-font-mono text-xs text-left shrink-0 cursor-pointer",
                  active
                    ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] font-semibold"
                    : "text-[var(--folio-fg)] hover:bg-[var(--folio-surface)]",
                )}
              >
                <span># {ch}</span>
                <span className="text-[10px] opacity-75">
                  {messages.filter((m) => m.channel === ch).length}
                </span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Active Transcript + Composer */}
      <div className="md:col-span-8 flex flex-col">
        <div className="px-4 py-2.5 border-b border-[var(--folio-rule)] flex items-center justify-between">
          <span className="folio-font-mono text-xs font-semibold text-[var(--folio-fg)]">
            #{channel}
          </span>
          <span className="folio-font-mono text-[10px] text-[var(--folio-muted)]">
            AI Editorial Grounding Active
          </span>
        </div>

        <div className="flex-1 p-4 space-y-3 max-h-[240px] overflow-y-auto">
          {visible.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "p-3 rounded-[var(--folio-radius-sm)] border text-xs sm:text-sm space-y-1",
                msg.role === "ai"
                  ? "bg-[var(--folio-surface-alt)] border-[var(--folio-border)]/70"
                  : "bg-[var(--folio-surface)] border-[var(--folio-rule)]",
              )}
            >
              <div className="flex items-center justify-between gap-2 folio-font-mono text-[10px]">
                <span
                  className={cn(
                    "font-bold",
                    msg.role === "ai" ? "text-[var(--folio-accent)]" : "text-[var(--folio-fg)]",
                  )}
                >
                  {msg.author}
                </span>
                <span className="text-[var(--folio-muted)]">{msg.time}</span>
              </div>
              <p className="text-[var(--folio-fg)] leading-relaxed">{msg.body}</p>
              {msg.citation && (
                <div className="folio-font-mono text-[10px] text-[var(--folio-accent-2)]">
                  ↳ Ref: {msg.citation}
                </div>
              )}
            </div>
          ))}
        </div>

        <form
          onSubmit={send}
          className="p-3 border-t border-[var(--folio-rule)] bg-[var(--folio-surface-alt)]/50 flex items-center gap-2"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={`Dispatch note to #${channel}...`}
            className="folio-focus flex-1 h-9 px-3 text-xs bg-[var(--folio-surface)] text-[var(--folio-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] placeholder:text-[var(--folio-muted)]"
          />
          <button
            type="submit"
            className="folio-focus folio-press h-9 px-3.5 text-xs font-semibold bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] cursor-pointer"
          >
            Dispatch
          </button>
        </form>
      </div>
    </div>
  );
}
