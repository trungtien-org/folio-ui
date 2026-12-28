import * as React from "react";
import {
  TemplateDigitalMagazine,
  TemplateFieldNotebook,
  TemplateIndieBookstore,
  useFolio,
} from "folio-ui";
import type { Locale } from "../i18n/translations";

type TemplateId = "magazine" | "notebook" | "bookstore";

export function TemplatesPage({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const { playSound } = useFolio();
  const [active, setActive] = React.useState<TemplateId>("magazine");

  const tabs: readonly { id: TemplateId; title: string; subtitle: string }[] = [
    {
      id: "magazine",
      title: isVi ? "01 · Tạp Chí Số (Broadsheet)" : "01 · Digital Magazine",
      subtitle: isVi ? "Chú thích lề Tufte, chữ Drop Cap & Riso" : "Tufte margin notes, drop caps & issues",
    },
    {
      id: "notebook",
      title: isVi ? "02 · Sổ Tay Nghiên Cứu & Đọc AI" : "02 · Field Notebook & AI Reader",
      subtitle: isVi ? "Thẻ mục lục, ghi chú thực địa & tổng hợp AI" : "Index deck, field logs & AI citation synthesis",
    },
    {
      id: "bookstore",
      title: isVi ? "03 · Nhà Sách & Xưởng In Độc Lập" : "03 · Indie Bookstore & Press",
      subtitle: isVi ? "Giỏ hàng hóa đơn răng cưa & đóng dấu thanh toán" : "Live cart, serrated ReceiptSlip & stamp checkout",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="border-b border-[var(--folio-border)] pb-4">
        <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
          {isVi ? "BA MẪU ỨNG DỤNG HOÀN CHỈNH" : "THREE INTERACTIVE FULL-APP TEMPLATES"}
        </span>
        <h1 className="folio-font-display text-3xl sm:text-4xl font-bold text-[var(--folio-fg)] mt-1">
          {isVi ? "Mẫu Ứng Dụng Tương Tác Đầy Đủ" : "Full-App Editorial Templates"}
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {tabs.map((tab) => {
          const selected = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActive(tab.id);
                playSound("page-turn", 0.25);
              }}
              aria-pressed={selected}
              className={`folio-focus text-left p-4 border rounded-[var(--folio-radius)] cursor-pointer transition-all ${
                selected
                  ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] shadow-[var(--folio-shadow)]"
                  : "folio-sheet hover:bg-[var(--folio-surface-alt)]"
              }`}
            >
              <div className="folio-font-display font-bold text-base">{tab.title}</div>
              <div className={`text-xs mt-1 ${selected ? "opacity-90" : "text-[var(--folio-muted)]"}`}>
                {tab.subtitle}
              </div>
            </button>
          );
        })}
      </div>

      {active === "magazine" && <TemplateDigitalMagazine locale={locale} />}
      {active === "notebook" && <TemplateFieldNotebook locale={locale} />}
      {active === "bookstore" && <TemplateIndieBookstore locale={locale} />}
    </div>
  );
}
