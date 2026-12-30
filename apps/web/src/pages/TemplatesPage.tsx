import * as React from "react";
import {
  SegmentedControl,
  TemplateDigitalMagazine,
  TemplateFieldNotebook,
  TemplateIndieBookstore,
  TemplatePrintStudioPortfolio,
  useFolio,
} from "@trungtien-org/folio-ui";
import type { Locale } from "../i18n/translations";

type TemplateId = "magazine" | "print-studio" | "notebook" | "bookstore";

export function TemplatesPage({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const { playSound } = useFolio();
  const [active, setActive] = React.useState<TemplateId>("magazine");

  const tabs: readonly {
    id: TemplateId;
    num: string;
    shortEn: string;
    shortVi: string;
    title: string;
    subtitle: string;
  }[] = [
    {
      id: "magazine",
      num: "01",
      shortEn: "Magazine",
      shortVi: "Tạp chí",
      title: isVi ? "Tạp Chí Số Biên Tập" : "Digital Editorial Magazine",
      subtitle: isVi ? "Chú thích lề Tufte, chữ Drop Cap & mục lục số" : "Tufte margin notes, drop caps & curated issues",
    },
    {
      id: "print-studio",
      num: "02",
      shortEn: "Print Studio",
      shortVi: "Xưởng Riso",
      title: isVi ? "Xưởng In Riso & Hồ Sơ Tác Phẩm" : "Print Studio & Riso Portfolio",
      subtitle: isVi
        ? "Tách màu 2 trục trực tiếp & ước tính đặt in"
        : "Live 2-drum halftone proof & commission estimator",
    },
    {
      id: "notebook",
      num: "03",
      shortEn: "Notebook",
      shortVi: "Sổ tay",
      title: isVi ? "Sổ Tay Thực Địa & Đọc Nghiên Cứu" : "Field Notebook & Research Reader",
      subtitle: isVi ? "Thẻ mục lục, nhật ký ghi chú & tổng hợp trích dẫn" : "Index deck, field logs & citation synthesis",
    },
    {
      id: "bookstore",
      num: "04",
      shortEn: "Bookstore",
      shortVi: "Nhà sách",
      title: isVi ? "Nhà Sách & Ấn Phẩm Độc Lập" : "Indie Bookstore & Press",
      subtitle: isVi ? "Giỏ hàng hóa đơn răng cưa & đóng dấu thanh toán" : "Live cart, serrated ReceiptSlip & stamp checkout",
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 min-w-0">
      <header className="border-b border-[var(--folio-border)] pb-4 space-y-1.5">
        <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
          {isVi ? "MẪU ỨNG DỤNG XUẤT BẢN" : "FULL-APP EDITORIAL TEMPLATES"}
        </span>
        <h1 className="folio-font-display text-3xl sm:text-4xl font-bold text-[var(--folio-fg)] leading-tight">
          {isVi ? "Bốn Ứng Dụng Tương Tác Đầy Đủ" : "Four Complete Interactive Applications"}
        </h1>
      </header>

      {/* Compact single-row switcher on mobile */}
      <div className="md:hidden">
        <SegmentedControl<TemplateId>
          size="sm"
          value={active}
          onValueChange={setActive}
          ariaLabel={isVi ? "Chọn mẫu ứng dụng" : "Select template"}
          options={tabs.map((tab) => ({
            value: tab.id,
            label: isVi ? tab.shortVi : tab.shortEn,
          }))}
        />
      </div>

      {/* Hairline Editorial Index Strip on desktop/tablet (zero noisy badges/card clutter) */}
      <div className="hidden md:grid grid-cols-2 xl:grid-cols-4 border-t border-b border-[var(--folio-rule)] divide-x divide-[var(--folio-rule)]">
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
              className={`folio-focus text-left p-4 cursor-pointer transition-colors border-0 border-b-2 ${
                selected
                  ? "bg-[var(--folio-surface-alt)]/70 border-[var(--folio-accent)] text-[var(--folio-fg)]"
                  : "bg-transparent border-transparent text-[var(--folio-fg)] hover:bg-[var(--folio-surface-alt)]/35"
              }`}
            >
              <div className="flex items-baseline gap-2">
                <span
                  className={`folio-font-mono folio-num text-xs ${
                    selected ? "text-[var(--folio-accent)] font-bold" : "text-[var(--folio-muted)]"
                  }`}
                >
                  {tab.num}
                </span>
                <span className="folio-font-display font-bold text-base leading-snug">
                  {tab.title}
                </span>
              </div>
              <div className="text-xs mt-1.5 text-[var(--folio-muted)] leading-snug">
                {tab.subtitle}
              </div>
            </button>
          );
        })}
      </div>

      {active === "magazine" && <TemplateDigitalMagazine locale={locale} />}
      {active === "print-studio" && <TemplatePrintStudioPortfolio locale={locale} />}
      {active === "notebook" && <TemplateFieldNotebook locale={locale} />}
      {active === "bookstore" && <TemplateIndieBookstore locale={locale} />}
    </div>
  );
}
