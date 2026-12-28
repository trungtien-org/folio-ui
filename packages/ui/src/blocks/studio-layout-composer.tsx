/**
 * @registry
 * name="studio-layout-composer"
 * type="block"
 * title="Zine & Broadsheet Layout Composer"
 * description="Interactive editorial spread composer switching between Broadsheet 3-column, Tufte Margin-Note Essay, and Zine Collage with copyable JSX."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { EditorialColumn, EditorialGrid, EditorialMasthead } from "./editorial-grid";
import { DropCapArticle, PullQuote } from "./drop-cap-article";
import { MarginNote, MarginNoteContainer } from "./margin-note";
import { WashiNote } from "./washi-note";
import { StampButton } from "./stamp-button";
import { CodeBlock } from "../components/code-block";
import { useFolio } from "../provider/FolioProvider";

type SpreadPreset = "broadsheet" | "tufte" | "zine";

export function EditorialLayoutComposer({
  locale = "en",
  className,
}: {
  locale?: "en" | "vi";
  className?: string;
}) {
  const isVi = locale === "vi";
  const { playSound } = useFolio();
  const [preset, setPreset] = React.useState<SpreadPreset>("broadsheet");
  const [publication, setPublication] = React.useState(
    isVi ? "BÁO IN KINH TUYẾN" : "THE MERIDIAN GAZETTE",
  );
  const [headline, setHeadline] = React.useState(
    isVi
      ? "Khi giấy chạm đầu ngón tay trên màn hình số"
      : "Why Tactile Print Craft Endures on Modern Screens",
  );
  const [dropCap, setDropCap] = React.useState(true);
  const [showPullQuote, setShowPullQuote] = React.useState(true);
  const [showWashi, setShowWashi] = React.useState(true);

  React.useEffect(() => {
    setPublication(isVi ? "BÁO IN KINH TUYẾN" : "THE MERIDIAN GAZETTE");
    setHeadline(
      isVi
        ? "Khi giấy chạm đầu ngón tay trên màn hình số"
        : "Why Tactile Print Craft Endures on Modern Screens",
    );
  }, [isVi]);

  const code = `<EditorialMasthead publication="${publication}" />
${
  preset === "tufte"
    ? `<MarginNoteContainer>
  <DropCapArticle headline="${headline}" dropCap={${dropCap}}>
    <p>Paragraph text <MarginNote number={1}>Sidenote in the wide margin.</MarginNote></p>
  </DropCapArticle>
</MarginNoteContainer>`
    : `<EditorialGrid columns={${preset === "broadsheet" ? 3 : 2}} divided>
  <EditorialColumn span={${preset === "broadsheet" ? 2 : 1}}>
    <DropCapArticle headline="${headline}" dropCap={${dropCap}}>${
      showPullQuote ? '\n      <PullQuote quote="Typography is architecture for thought." />' : ""
    }
    </DropCapArticle>
  </EditorialColumn>
  <EditorialColumn>${
    showWashi ? '\n    <WashiNote label="Editor Note">Hand-pinned archival note.</WashiNote>' : ""
  }
  </EditorialColumn>
</EditorialGrid>`
}`;

  return (
    <section className={cn("folio-sheet p-5 sm:p-6 space-y-6", className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-[var(--folio-rule)]">
        <div>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            {isVi ? "XƯỞNG DÀN TRANG BÁO & ZINE" : "SIGNATURE STUDIO 02"}
          </span>
          <h3 className="folio-font-display text-2xl font-bold text-[var(--folio-fg)] mt-1">
            {isVi ? "Trình Dàn Trang Broadsheet & Zine" : "Zine & Broadsheet Layout Composer"}
          </h3>
        </div>
        <div className="inline-flex flex-wrap gap-1.5">
          {(
            [
              { id: "broadsheet", label: isVi ? "Báo 3 cột" : "Broadsheet 3-Col" },
              { id: "tufte", label: isVi ? "Tiểu luận Tufte" : "Tufte Margin Essay" },
              { id: "zine", label: isVi ? "Zine cắt dán" : "Zine Collage" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setPreset(item.id);
                playSound("page-turn", 0.25);
              }}
              className={cn(
                "folio-focus folio-font-mono text-xs px-3 py-1.5 border rounded-[var(--folio-radius-sm)] cursor-pointer",
                preset === item.id
                  ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                  : "bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border-[var(--folio-rule)]",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Controls Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 folio-inset">
        <label className="text-xs space-y-1">
          <span className="folio-font-mono uppercase tracking-wider text-[var(--folio-muted)]">
            {isVi ? "Tên ấn phẩm (Masthead)" : "Publication Masthead"}
          </span>
          <input
            value={publication}
            onChange={(e) => setPublication(e.target.value)}
            className="w-full h-9 px-2.5 bg-[var(--folio-surface)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] text-sm text-[var(--folio-fg)]"
          />
        </label>
        <label className="text-xs space-y-1">
          <span className="folio-font-mono uppercase tracking-wider text-[var(--folio-muted)]">
            {isVi ? "Tiêu đề bài chính" : "Lead Headline"}
          </span>
          <input
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
            className="w-full h-9 px-2.5 bg-[var(--folio-surface)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] text-sm text-[var(--folio-fg)]"
          />
        </label>
        <div className="md:col-span-2 flex flex-wrap gap-5 text-xs folio-font-mono">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={dropCap}
              onChange={(e) => setDropCap(e.target.checked)}
              className="accent-[var(--folio-accent)]"
            />
            {isVi ? "Chữ đầu lớn (Drop Cap)" : "Drop Cap"}
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showPullQuote}
              onChange={(e) => setShowPullQuote(e.target.checked)}
              className="accent-[var(--folio-accent)]"
            />
            {isVi ? "Trích dẫn nổi bật (Pull Quote)" : "Pull Quote"}
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showWashi}
              onChange={(e) => setShowWashi(e.target.checked)}
              className="accent-[var(--folio-accent)]"
            />
            {isVi ? "Ghi chú băng keo Washi" : "Washi Editorial Note"}
          </label>
        </div>
      </div>

      {/* Live Preview Spread */}
      <div className="folio-sheet p-5 sm:p-7 bg-[var(--folio-bg)] space-y-6">
        <EditorialMasthead
          publication={publication}
          issue="ISSUE № 09 · WINTER 2026"
          dateline={isVi ? "HÀ NỘI · SÀI GÒN · KYOTO" : "SAIGON · KYOTO · LONDON"}
          edition={preset.toUpperCase()}
        />

        {preset === "tufte" ? (
          <MarginNoteContainer>
            <DropCapArticle
              kicker={isVi ? "CHUYÊN LUẬN BIÊN TẬP" : "EDITORIAL MONOGRAPH"}
              headline={headline}
              byline={isVi ? "Bởi Nguyễn Minh Thư" : "By Minh Thu Nguyen"}
              readingTime={isVi ? "4 phút đọc" : "4 min read"}
              dropCap={dropCap}
            >
              <p>
                {isVi
                  ? "Nghệ thuật dàn trang sách in suốt năm thế kỷ không bao giờ bắt mắt người đọc phải rời dòng văn để tìm chú thích ở cuối trang."
                  : "Five centuries of fine book typography taught one quiet rule: never force the reader's eye to abandon the sentence just to hunt down a footnote."}
                <MarginNote number={1}>
                  {isVi
                    ? "Edward Tufte gọi đây là nguyên lý đặt ngữ cảnh cạnh luồng đọc: ghi chú nằm ngay lề phải trên desktop và gập gọn bằng nút [1] trên di động."
                    : "Edward Tufte championed sidenotes placed directly beside their anchor sentence on wide viewports, gracefully collapsing on mobile."}
                </MarginNote>
              </p>
              {showPullQuote && (
                <PullQuote
                  quote={
                    isVi
                      ? "Chữ nghĩa đẹp là kiến trúc thầm lặng nâng đỡ tư duy sâu."
                      : "Fine typography is quiet architecture built for deep reading."
                  }
                  attribution="Folio Press Manifesto"
                />
              )}
              <p>
                {isVi
                  ? "Khi kết hợp Source Serif 4 và Be Vietnam Pro, từng dấu sắc, hỏi, ngã, nặng của tiếng Việt đứng cân đối và thanh thoát như bản in chì cao cấp."
                  : "Pairing Source Serif 4 for long-form prose with Be Vietnam Pro for crisp UI annotations guarantees effortless legibility in both English and Vietnamese."}
              </p>
            </DropCapArticle>
          </MarginNoteContainer>
        ) : (
          <EditorialGrid columns={preset === "broadsheet" ? 3 : 2} divided>
            <EditorialColumn span={preset === "broadsheet" ? 2 : 1}>
              <DropCapArticle
                kicker={preset === "zine" ? "ZINE CUT-OUT · #04" : isVi ? "TIÊU ĐIỂM" : "LEAD FEATURE"}
                headline={headline}
                byline={isVi ? "Phòng Biên tập Folio" : "Folio Editorial Desk"}
                readingTime="5 min"
                dropCap={dropCap}
              >
                <p>
                  {isVi
                    ? "Những ấn phẩm in độc lập từ xưởng Riso đến báo giấy khổ lớn đều có chung một sức hút: cảm giác chạm thật của thớ giấy, đường kẻ mảnh và mực in chồng lớp."
                    : "From two-drum Risograph workshops to weekend broadsheets, independent print captivates because every border, grain, and margin carries physical intention."}
                </p>
                {showPullQuote && (
                  <PullQuote
                    quote={
                      isVi
                        ? "Mỗi tờ báo in là một giao diện được thiết kế để người đọc sống chậm lại."
                        : "A printed broadsheet is an interface designed to honor human attention."
                    }
                  />
                )}
              </DropCapArticle>
            </EditorialColumn>

            <EditorialColumn className="space-y-4">
              {showWashi && (
                <WashiNote
                  label={isVi ? "GHI CHÚ TÒA SOẠN" : "DESK NOTE"}
                  tapeColor={preset === "zine" ? "accent" : "ink2"}
                  tilt={preset === "zine" ? "right" : "none"}
                >
                  {isVi
                    ? "Ấn bản mùa đông in 300 bản đánh số tay trên giấy cotton 140gsm không tráng phủ."
                    : "Winter run of 300 hand-numbered copies pressed on uncoated 140gsm cotton stock."}
                </WashiNote>
              )}
              <div className="pt-2">
                <StampButton stampText={isVi ? "DUYỆT IN" : "PRESS OK"}>
                  {isVi ? "Đóng dấu duyệt bản in" : "Approve Proof"}
                </StampButton>
              </div>
            </EditorialColumn>
          </EditorialGrid>
        )}
      </div>

      <CodeBlock code={code} filename="EditorialSpread.tsx" />
    </section>
  );
}
