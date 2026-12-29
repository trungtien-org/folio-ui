/**
 * @registry
 * name="data-flow"
 * type="block"
 * title="Data Flow"
 * description="Editorial & press workflow node diagram with ink-drawn connectors, clickable stage inspection, and status stamps."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface DataFlowNode {
  id: string;
  stage: string;
  title: string;
  owner: string;
  status: "done" | "active" | "queued";
  metric: string;
  notes?: string;
}

export interface DataFlowProps {
  title?: string;
  nodes?: DataFlowNode[];
  className?: string;
}

const DEFAULT_NODES: DataFlowNode[] = [
  {
    id: "n1",
    stage: "01 · INTAKE",
    title: "Manuscript Desk",
    owner: "Minh Anh",
    status: "done",
    metric: "4,200 words",
    notes: "Draft checked for diacritic normalization and bibliography links.",
  },
  {
    id: "n2",
    stage: "02 · EDIT",
    title: "Copy & Sidenotes",
    owner: "Tufte Desk",
    status: "done",
    metric: "14 margin notes",
    notes: "Inline Tufte annotations balanced for 65ch reading measure.",
  },
  {
    id: "n3",
    stage: "03 · SEPARATION",
    title: "Riso 2-Drum Proof",
    owner: "Press Room",
    status: "active",
    metric: "Pink × Blue",
    notes: "Running 140gsm cotton proof at 15° / 75° halftone angles.",
  },
  {
    id: "n4",
    stage: "04 · BINDING",
    title: "Saddle Stitch",
    owner: "Bindery",
    status: "queued",
    metric: "500 copies",
    notes: "Scheduled for numbered wax-seal edition run.",
  },
];

export function DataFlow({
  title = "Editorial Publishing Pipeline",
  nodes = DEFAULT_NODES,
  className,
}: DataFlowProps) {
  const { playSound } = useFolio();
  const [activeId, setActiveId] = React.useState(nodes[2]?.id ?? nodes[0]?.id ?? "");
  const selected = nodes.find((n) => n.id === activeId) ?? nodes[0];

  const statusTone = (s: DataFlowNode["status"]) =>
    s === "done"
      ? "text-[var(--folio-success)] border-[var(--folio-success)]"
      : s === "active"
        ? "text-[var(--folio-accent)] border-[var(--folio-accent)]"
        : "text-[var(--folio-muted)] border-[var(--folio-rule)]";

  return (
    <div className={cn("folio-sheet p-5 space-y-4", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--folio-rule)] pb-3">
        <div>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            WORKFLOW DIAGRAM
          </span>
          <h3 className="folio-font-display text-lg font-bold text-[var(--folio-fg)]">
            {title}
          </h3>
        </div>
        <span className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
          Click any stage to inspect
        </span>
      </div>

      {/* Connected Node Strip */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2 overflow-x-auto pb-1">
        {nodes.map((node, idx) => {
          const isSelected = node.id === selected?.id;
          return (
            <React.Fragment key={node.id}>
              <button
                type="button"
                onClick={() => {
                  playSound("pencil-tick", 0.25);
                  setActiveId(node.id);
                }}
                className={cn(
                  "folio-focus flex-1 min-w-[165px] text-left p-3.5 border rounded-[var(--folio-radius)] transition-[transform,box-shadow,border-color,background-color,color] cursor-pointer",
                  isSelected
                    ? "bg-[var(--folio-surface-alt)] border-2 border-[var(--folio-accent)] shadow-[var(--folio-shadow)]"
                    : "bg-[var(--folio-surface)] border-[var(--folio-border)]/70 hover:border-[var(--folio-border)]",
                )}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
                    {node.stage}
                  </span>
                  <span
                    className={cn(
                      "folio-font-mono text-[11px] uppercase font-bold px-1.5 py-0.5 border rounded-[2px]",
                      statusTone(node.status),
                    )}
                  >
                    {node.status}
                  </span>
                </div>
                <div className="folio-font-display text-sm font-bold text-[var(--folio-fg)]">
                  {node.title}
                </div>
                <div className="mt-2 pt-2 border-t border-dashed border-[var(--folio-rule)] flex items-center justify-between folio-font-mono text-[11px] text-[var(--folio-muted)]">
                  <span>{node.owner}</span>
                  <span className="text-[var(--folio-fg)] font-semibold">{node.metric}</span>
                </div>
              </button>

              {idx < nodes.length - 1 && (
                <div
                  aria-hidden="true"
                  className="flex md:flex-col items-center justify-center shrink-0 text-[var(--folio-border)] px-1"
                >
                  <svg
                    width="24"
                    height="14"
                    viewBox="0 0 24 14"
                    fill="none"
                    className="hidden md:block"
                  >
                    <path
                      d="M1 7h19M15 2l6 5-6 5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeDasharray={node.status === "queued" ? "3 2" : undefined}
                    />
                  </svg>
                  <span className="md:hidden folio-font-mono text-xs">↓</span>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Selected Node Inspection Note */}
      {selected && (
        <div className="folio-inset p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div>
            <span className="folio-font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--folio-accent)] font-semibold">
              INSPECTING · {selected.stage}
            </span>
            <p className="text-[var(--folio-fg)] mt-0.5">
              <strong>{selected.title}:</strong> {selected.notes}
            </p>
          </div>
          <span className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
            Lead: {selected.owner} · {selected.metric}
          </span>
        </div>
      )}
    </div>
  );
}
