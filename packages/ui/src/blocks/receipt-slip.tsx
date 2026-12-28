/**
 * @registry
 * name="receipt-slip"
 * type="block"
 * title="Receipt Slip"
 * description="Tactile bookstore and print-shop receipt slip with serrated paper edges, ledger rows, and paid stamp."
 */
import { cn } from "../lib/cn";

export interface ReceiptLineItem {
  label: string;
  qty?: number;
  amount: string;
}

export interface ReceiptSlipProps {
  storeName?: string;
  subtitle?: string;
  orderNo?: string;
  date?: string;
  items: readonly ReceiptLineItem[];
  subtotal?: string;
  tax?: string;
  total: string;
  paidStamp?: string;
  footerNote?: string;
  className?: string;
}

function SerratedEdge({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 240 10"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("w-full h-2.5 block text-[var(--folio-surface)]", flip && "rotate-180")}
    >
      <polygon
        fill="currentColor"
        points="0,10 6,0 12,10 18,0 24,10 30,0 36,10 42,0 48,10 54,0 60,10 66,0 72,10 78,0 84,10 90,0 96,10 102,0 108,10 114,0 120,10 126,0 132,10 138,0 144,10 150,0 156,10 162,0 168,10 174,0 180,10 186,0 192,10 198,0 204,10 210,0 216,10 222,0 228,10 234,0 240,10"
      />
    </svg>
  );
}

export function ReceiptSlip({
  storeName = "FOLIO PRESS & BOOKSHOP",
  subtitle = "142 NGUYEN DU · INDEPENDENT PRINT",
  orderNo = "#FP-2026-089",
  date = "28 DEC 2026 · 15:40",
  items,
  subtotal,
  tax,
  total,
  paidStamp,
  footerNote = "THANK YOU FOR SUPPORTING INDEPENDENT PRINT",
  className,
}: ReceiptSlipProps) {
  return (
    <div
      className={cn(
        "relative w-full max-w-xs drop-shadow-[0_6px_14px_rgba(20,18,15,0.14)] folio-font-mono text-xs text-[var(--folio-fg)]",
        className,
      )}
    >
      <SerratedEdge />
      <div className="relative bg-[var(--folio-surface)] border-x border-[var(--folio-rule)] px-5 py-4 space-y-3">
        <div className="text-center pb-3 border-b border-dashed border-[var(--folio-border)]">
          <div className="font-bold tracking-[0.12em] text-sm">{storeName}</div>
          <div className="text-[10px] text-[var(--folio-muted)] mt-0.5">{subtitle}</div>
          <div className="flex items-center justify-between text-[10px] text-[var(--folio-muted)] mt-2">
            <span>{orderNo}</span>
            <span>{date}</span>
          </div>
        </div>

        <ul className="space-y-1.5 tabular-nums">
          {items.map((item, idx) => (
            <li key={`${item.label}-${idx}`} className="flex items-baseline justify-between gap-2">
              <span className="truncate">
                {item.qty !== undefined ? `${item.qty}× ` : ""}
                {item.label}
              </span>
              <span className="shrink-0 font-medium">{item.amount}</span>
            </li>
          ))}
        </ul>

        <div className="pt-2.5 border-t border-dashed border-[var(--folio-border)] space-y-1 tabular-nums">
          {subtotal && (
            <div className="flex justify-between text-[var(--folio-muted)]">
              <span>SUBTOTAL</span>
              <span>{subtotal}</span>
            </div>
          )}
          {tax && (
            <div className="flex justify-between text-[var(--folio-muted)]">
              <span>TAX</span>
              <span>{tax}</span>
            </div>
          )}
          <div className="flex justify-between text-sm font-bold pt-1 text-[var(--folio-fg)]">
            <span>TOTAL</span>
            <span>{total}</span>
          </div>
        </div>

        {paidStamp && (
          <div className="flex justify-center pt-1">
            <span className="folio-overprint -rotate-6 inline-block px-3 py-0.5 border-2 border-dashed border-[var(--folio-accent)] text-[var(--folio-accent)] font-bold tracking-[0.2em] text-[11px]">
              {paidStamp}
            </span>
          </div>
        )}

        {/* Crisp deterministic receipt barcode */}
        <div
          aria-hidden="true"
          className="pt-2 flex items-center justify-center gap-[2px] h-8 opacity-75"
        >
          {[2, 1, 3, 1, 2, 2, 1, 3, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2, 1, 2, 3, 1].map((w, i) => (
            <span
              key={i}
              className="h-full bg-[var(--folio-fg)]"
              style={{ width: `${w}px` }}
            />
          ))}
        </div>

        <p className="text-center text-[10px] text-[var(--folio-muted)] tracking-wider">
          {footerNote}
        </p>
      </div>
      <SerratedEdge flip />
    </div>
  );
}
