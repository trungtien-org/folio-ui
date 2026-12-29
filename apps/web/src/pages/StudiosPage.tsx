import {
  EditorialLayoutComposer,
  RisographStudio,
  StampAndSealStudio,
} from "@trungtien-org/folio-ui";
import type { Locale } from "../i18n/translations";

export function StudiosPage({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  return (
    <div className="space-y-10">
      <div className="border-b border-[var(--folio-border)] pb-4">
        <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
          {isVi ? "BA XƯỞNG CHẾ TÁC TƯƠNG TÁC" : "THREE INTERACTIVE PRINT STUDIOS"}
        </span>
        <h1 className="folio-font-display text-3xl sm:text-4xl font-bold text-[var(--folio-fg)] mt-1">
          {isVi ? "Xưởng In Riso, Dàn Trang & Khắc Dấu" : "Signature Print & Editorial Studios"}
        </h1>
        <p className="text-sm text-[var(--folio-muted)] mt-2 max-w-2xl">
          {isVi
            ? "Mỗi studio đều có thể dùng trực tiếp trên web để xuất PNG / sao chép JSX, hoặc cài thẳng vào dự án React của bạn như một block."
            : "Experiment with live Risograph ink drums, broadsheet/Tufte spreads, and custom rubber stamps or wax seals—then export PNGs or copy ready-to-paste JSX."}
        </p>
      </div>

      <RisographStudio locale={locale} />
      <EditorialLayoutComposer locale={locale} />
      <StampAndSealStudio locale={locale} />
    </div>
  );
}
