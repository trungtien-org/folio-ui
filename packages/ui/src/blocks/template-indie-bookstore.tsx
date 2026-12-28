/**
 * @registry
 * name="template-indie-bookstore"
 * type="block"
 * title="Template: Indie Bookstore & Publishing House"
 * description="Interactive independent publishing house & bookstore with edition filters, live cart generating a serrated ReceiptSlip, perforated launch ticket, and stamp-to-checkout."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { ReceiptSlip } from "./receipt-slip";
import { PerforatedTicket } from "./perforated-ticket";
import { StampButton } from "./stamp-button";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { useFolio } from "../provider/FolioProvider";

interface BookEdition {
  id: string;
  category: "risograph" | "monograph" | "zine";
  titleEn: string;
  titleVi: string;
  author: string;
  editionNote: string;
  price: number;
  swatch: string;
}

const CATALOG: readonly BookEdition[] = [
  {
    id: "bk-1",
    category: "risograph",
    titleEn: "Overprint Atlas: 48 Soy Ink Duotones",
    titleVi: "Tập Bản Đồ Chồng Lớp: 48 Bảng Mực Riso",
    author: "Minh Chau Press",
    editionNote: "1st Ed · 250 copies",
    price: 28,
    swatch: "#D82482",
  },
  {
    id: "bk-2",
    category: "monograph",
    titleEn: "Margins & Silence: Essays on Vietnamese Type",
    titleVi: "Lề Trắng & Khoảng Lặng: Tiểu Luận Chữ Việt",
    author: "Le Quang Minh",
    editionNote: "Smyth-sewn · 184pp",
    price: 34,
    swatch: "#2B4EA2",
  },
  {
    id: "bk-3",
    category: "zine",
    titleEn: "Saigon Paper Alleys — Zine № 07",
    titleVi: "Những Con Hẻm Giấy Sài Gòn — Zine Số 07",
    author: "Collective X",
    editionNote: "Kraft cover · Hand-stapled",
    price: 14,
    swatch: "#C42F26",
  },
  {
    id: "bk-4",
    category: "monograph",
    titleEn: "Prussian Light: Architectural Cyanotypes",
    titleVi: "Ánh Sáng Xanh Phổ: Bản Vẽ Kiến Trúc Cyanotype",
    author: "Atelier 1843",
    editionNote: "Foldout plates · 120gsm",
    price: 42,
    swatch: "#145B8A",
  },
];

export function TemplateIndieBookstore({
  locale = "en",
  className,
}: {
  locale?: "en" | "vi";
  className?: string;
}) {
  const isVi = locale === "vi";
  const { playSound } = useFolio();
  const [filter, setFilter] = React.useState<"all" | "risograph" | "monograph" | "zine">("all");
  const [cart, setCart] = React.useState<Record<string, number>>({ "bk-1": 1, "bk-3": 1 });
  const [checkedOut, setCheckedOut] = React.useState(false);

  const visibleBooks =
    filter === "all" ? CATALOG : CATALOG.filter((b) => b.category === filter);

  const addToCart = (id: string) => {
    playSound("ink-click", 0.28);
    setCheckedOut(false);
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  const removeFromCart = (id: string) => {
    setCheckedOut(false);
    setCart((prev) => {
      const next = { ...prev };
      if ((next[id] ?? 0) <= 1) delete next[id];
      else next[id] -= 1;
      return next;
    });
  };

  const cartItems = CATALOG.filter((b) => (cart[b.id] ?? 0) > 0);
  const subtotal = cartItems.reduce((sum, b) => sum + b.price * (cart[b.id] ?? 0), 0);
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = subtotal + tax;

  return (
    <div className={cn("folio-sheet p-5 sm:p-7 space-y-6", className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-[var(--folio-rule)]">
        <div>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            {isVi ? "MẪU ỨNG DỤNG · NHÀ SÁCH & XƯỞNG IN ĐỘC LẬP" : "TEMPLATE · INDIE BOOKSTORE & PRESS"}
          </span>
          <h3 className="folio-font-display text-2xl font-bold text-[var(--folio-fg)] mt-1">
            {isVi ? "Hiệu Sách & Ấn Bản Giới Hạn Folio Press" : "Folio Press & Independent Bookshop"}
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(["all", "risograph", "monograph", "zine"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={cn(
                "folio-focus folio-font-mono text-[11px] uppercase px-2.5 py-1 border rounded-[var(--folio-radius-sm)] cursor-pointer",
                filter === cat
                  ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                  : "bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border-[var(--folio-rule)]",
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Book Catalog & Launch Event Ticket */}
        <div className="lg:col-span-8 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {visibleBooks.map((book) => {
              const qty = cart[book.id] ?? 0;
              return (
                <div key={book.id} className="folio-sheet p-4 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="outline">{book.category}</Badge>
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-black/20"
                        style={{ backgroundColor: book.swatch }}
                        aria-hidden="true"
                      />
                    </div>
                    <h4 className="folio-font-display text-lg font-bold leading-snug text-[var(--folio-fg)]">
                      {isVi ? book.titleVi : book.titleEn}
                    </h4>
                    <p className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
                      {book.author} · {book.editionNote}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-[var(--folio-rule)]">
                    <span className="folio-font-display text-xl font-bold text-[var(--folio-fg)]">
                      ${book.price}
                    </span>
                    <div className="inline-flex items-center gap-1.5">
                      {qty > 0 && (
                        <Button size="sm" variant="outline" onClick={() => removeFromCart(book.id)}>
                          −
                        </Button>
                      )}
                      <Button size="sm" onClick={() => addToCart(book.id)}>
                        {qty > 0 ? `${isVi ? "Trong giỏ" : "In Bag"} (${qty})` : isVi ? "+ Thêm" : "+ Add"}
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <PerforatedTicket
            edition={isVi ? "SỰ KIỆN RA MẮT SÁCH · FOLIO PRESS" : "BOOK LAUNCH · FOLIO PRESS"}
            title={
              isVi
                ? "Đêm In Lụa Riso & Trò Chuyện Kiểu Chữ Việt"
                : "Risograph Open-Press Night & Typography Salon"
            }
            subtitle={
              isVi
                ? "Tự tay in bưu thiếp 2 lớp màu trên giấy cotton 140gsm."
                : "Pull your own two-drum cotton postcard and browse winter zines."
            }
            date="SAT 18 JAN · 18:30"
            seat="STUDIO 02"
            price="FREE"
            tearLabel={isVi ? "Xé cuống vé" : "Tear stub"}
            reattachLabel={isVi ? "Gắn lại" : "Re-attach"}
            className="w-full"
          />
        </div>

        {/* Live Serrated Receipt & Stamp Checkout */}
        <div className="lg:col-span-4 flex flex-col items-center gap-4">
          <ReceiptSlip
            storeName="FOLIO PRESS BOOKSHOP"
            subtitle={isVi ? "142 NGUYỄN DU · ẤN BẢN ĐỘC LẬP" : "142 NGUYEN DU · INDEPENDENT PRINT"}
            items={
              cartItems.length > 0
                ? cartItems.map((b) => ({
                    label: isVi ? b.titleVi : b.titleEn,
                    qty: cart[b.id],
                    amount: `$${(b.price * (cart[b.id] ?? 0)).toFixed(2)}`,
                  }))
                : [{ label: isVi ? "Chưa có ấn phẩm" : "Bag is empty", amount: "$0.00" }]
            }
            subtotal={`$${subtotal.toFixed(2)}`}
            tax={`$${tax.toFixed(2)}`}
            total={`$${total.toFixed(2)}`}
            paidStamp={checkedOut ? (isVi ? "ĐÃ THANH TOÁN" : "PAID · PRESS OK") : undefined}
          />

          <StampButton
            stampText={isVi ? "ĐÃ ĐÓNG DẤU" : "STAMPED PAID"}
            inkColor="success"
            stamped={checkedOut}
            disabled={cartItems.length === 0}
            onStamp={() => setCheckedOut(true)}
          >
            {isVi ? "Đóng dấu thanh toán" : "Stamp to Checkout"}
          </StampButton>
        </div>
      </div>
    </div>
  );
}
