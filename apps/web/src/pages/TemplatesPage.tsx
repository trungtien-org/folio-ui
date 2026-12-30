import * as React from "react";
import {
  Badge,
  SegmentedControl,
  TemplateDigitalMagazine,
  TemplateFieldNotebook,
  TemplateIndieBookstore,
  TemplatePrintStudioPortfolio,
  useFolio,
} from "@trungtien-org/folio-ui";
import type { Locale } from "../i18n/translations";

type TemplateId = "print-studio" | "magazine" | "notebook" | "bookstore";

export function TemplatesPage({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const { playSound } = useFolio();
  const [active, setActive] = React.useState<TemplateId>("print-studio");

  const tabs: readonly {
    id: TemplateId;
    shortEn: string;
    shortVi: string;
    title: string;
    subtitle: string;
    isNew?: boolean;
  }[] = [
    {
      id: "print-studio",
      shortEn: "01 Riso Studio",
      shortVi: "01 Xưởng Riso",
      title: isVi ? "01 · Xưởng In Riso & Thiệp Thủ Công" : "01 · Print Studio & Riso Portfolio",
      subtitle: isVi
        ? "Xem trước tách màu 2 trục trực tiếp & báo giá đặt in"
        : "Live 2-drum halftone proof, archive & commission estimator",
      isNew: true,
    },
    {
      id: "magazine",
      shortEn: "02 Magazine",
      shortVi: "02 Tạp Chí",
      title: isVi ? "02 · Tạp Chí Số (Broadsheet)" : "02 · Digital Magazine",
      subtitle: isVi ? "Chú thích lề Tufte, chữ Drop Cap & Riso" : "Tufte margin notes, drop caps & issues",
    },
    {
      id: "notebook",
      shortEn: "03 Notebook",
      shortVi: "03 Sổ Tay",
      title: isVi ? "03 · Sổ Tay Nghiên Cứu & Đọc AI" : "03 · Field Notebook & AI Reader",
      subtitle: isVi ? "Thẻ mục lục, ghi chú thực địa & tổng hợp AI" : "Index deck, field logs & AI citation synthesis",
    },
    {
      id: "bookstore",
      shortEn: "04 Bookstore",
      shortVi: "04 Nhà Sách",
      title: isVi ? "04 · Nhà Sách & Xưởng In Độc Lập" : "04 · Indie Bookstore & Press",
      subtitle: isVi ? "Giỏ hàng hóa đơn răng cưa & đóng dấu thanh toán" : "Live cart, serrated ReceiptSlip & stamp checkout",
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 min-w-0">
      <div className="border-b-2 border-[var(--folio-border)] pb-4">
        <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
          {isVi ? "BỐN MẪU ỨNG DỤNG IN ẤN HOÀN CHỈNH (V2.4)" : "FOUR INTERACTIVE FULL-APP PRINT TEMPLATES (V2.4)"}
        </span>
        <h1 className="folio-font-display text-3xl sm:text-4xl font-bold text-[var(--folio-fg)] mt-1">
          {isVi ? "Mẫu Ứng Dụng Tương Tác Đầy Đủ" : "Full-App Editorial & Print Templates"}
        </h1>
      </div>

      {/* Compact single-row switcher on mobile so template appears immediately above the fold */}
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

      {/* Clean hairline selector grid on desktop/tablet */}
      <div className="hidden md:grid grid-cols-2 xl:grid-cols-4 gap-3">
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
              className={`folio-focus text-left p-4 border rounded-[var(--folio-radius-sm)] cursor-pointer transition-colors ${
                selected
                  ? "bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border-2 border-[var(--folio-accent)]"
                  : "bg-[var(--folio-surface)] text-[var(--folio-fg)] border-[var(--folio-rule)] hover:border-[var(--folio-border)]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="folio-font-display font-bold text-base leading-snug">{tab.title}</div>
                {tab.isNew && (
                  <Badge variant="accent" className="shrink-0">
                    {isVi ? "MỚI" : "NEW"}
                  </Badge>
                )}
              </div>
              <div className="text-xs mt-1 text-[var(--folio-muted)]">
                {tab.subtitle}
              </div>
            </button>
          );
        })}
      </div>

      {active === "print-studio" && <TemplatePrintStudioPortfolio locale={locale} />}
      {active === "magazine" && <TemplateDigitalMagazine locale={locale} />}
      {active === "notebook" && <TemplateFieldNotebook locale={locale} />}
      {active === "bookstore" && <TemplateIndieBookstore locale={locale} />}
    </div>
  );
}
