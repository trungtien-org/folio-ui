import * as React from "react";
import {
  ArticleHeader,
  AvatarGroup,
  Badge,
  BlueprintFrame,
  Button,
  CodeBlock,
  CopyField,
  DropCapArticle,
  EditionStepper,
  EditorialColumn,
  EditorialGrid,
  EditorialRating,
  FieldNotebookEntry,
  FloatingActionBar,
  FOLIO_ICON_NAMES,
  FolioProvider,
  FootnoteList,
  FootnoteRef,
  InkMeter,
  InkSparkline,
  InkStatusDot,
  InlineEdit,
  IssueCover,
  MarginCallout,
  MarginNote,
  MarginNoteContainer,
  PageSpread,
  PerforatedTicket,
  PrintPreview,
  PullQuote,
  ReadingProgress,
  ReceiptSlip,
  RisographDuotoneCanvas,
  SegmentedControl,
  StampButton,
  WaxSeal,
  ArrowRightIcon,
  useFolio,
  type FolioTheme,
} from "@trungtien-org/folio-ui";
import { COPY, type Locale, type RouteId } from "../i18n/translations";
import { getCatalogBreakdown } from "../lib/catalog-search";
import { SHOWCASE_ITEMS } from "../showcase";

function EditorialMagazineFeature({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const [readPct, setReadPct] = React.useState(64);
  const [tab, setTab] = React.useState<"spread" | "cover" | "proof">("spread");

  return (
    <section id="editorial-magazine-feature" className="space-y-5">
      <div className="border-b border-[var(--folio-border)] pb-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            {isVi ? "02 · BỘ CÔNG CỤ TẠP CHÍ & XUẤT BẢN" : "02 · EDITORIAL PUBLISHING SUITE"}
          </span>
          <h2 className="folio-font-display text-2xl sm:text-3xl font-bold text-[var(--folio-fg)] mt-1">
            {isVi ? "Dàn trang tạp chí, chú thích & duyệt bản in" : "Magazine Spreads, Footnotes & Press Proofs"}
          </h2>
        </div>

        <SegmentedControl<"spread" | "cover" | "proof">
          size="sm"
          value={tab}
          onValueChange={setTab}
          ariaLabel={isVi ? "Chọn chế độ xem tạp chí" : "Select editorial view"}
          options={[
            { value: "spread", label: isVi ? "Trang đôi" : "Page Spread" },
            { value: "cover", label: isVi ? "Bìa số" : "Issue Cover" },
            { value: "proof", label: isVi ? "Duyệt bản in" : "Print Preview" },
          ]}
        />
      </div>

      {tab === "spread" && (
        <div className="space-y-5">
          <div className="border border-[var(--folio-rule)] rounded-[var(--folio-radius)] bg-[var(--folio-surface)] p-5 sm:p-7 space-y-5">
            <ReadingProgress
              value={readPct}
              totalPages={8}
              chapter={isVi ? "Số 07 · Giấy, Chữ & Nhịp Thở" : "Issue 07 · Paper, Type & Space"}
              label={isVi ? "Tiến độ đọc" : "Reading progress"}
            />

            <ArticleHeader
              as="h2"
              section={isVi ? "BÀI ĐẶC BIỆT" : "FEATURE ESSAY"}
              issue={isVi ? "SỐ 07 · ĐÔNG 2026" : "ISSUE NO. 07 · WINTER 2026"}
              headline={
                isVi
                  ? "Khi trang tài liệu tĩnh tại để bản in mẫu lên tiếng"
                  : "Letting the reading page breathe so live print craft stands out"
              }
              standfirst={
                isVi
                  ? "Kết hợp ArticleHeader, Byline, PageSpread, PullQuote, Footnote và ReadingProgress thành một ấn phẩm tạp chí số hoàn chỉnh."
                  : "Compose ArticleHeader, Byline, PageSpread, PullQuote, Footnote, and ReadingProgress into calm literary software."
              }
              author={{ name: "Minh Anh", role: isVi ? "Ban Biên Tập" : "Editorial Desk" }}
              coAuthors={["Quốc Bảo"]}
              location={isVi ? "Sài Gòn" : "Saigon"}
              date="30 Dec 2026"
              readingTime={isVi ? "5 phút đọc" : "5 min read"}
            />

            <PageSpread
              versoHeader={isVi ? "TẠP CHÍ FOLIO · SỐ 07" : "FOLIO REVIEW · NO. 07"}
              rectoHeader={isVi ? "KỶ LUẬT TRANG IN" : "PRINT DISCIPLINE"}
              versoPage="04"
              rectoPage="05"
              verso={
                <div className="space-y-3">
                  <p className="folio-font-serif text-[15px] leading-[1.8] text-[var(--folio-fg)]">
                    {isVi
                      ? "Khác với giao diện trang trí quá tay, một trang tạp chí tốt tách bạch rõ vùng đọc chữ yên tĩnh và vùng trình diễn chất liệu in."
                      : "Unlike over-decorated interfaces, enduring editorial design separates restful prose from focal tactile plates."}
                    <FootnoteRef
                      id="home-spread-1"
                      number={1}
                      preview={
                        isVi
                          ? "Chấm halftone và lưới vẽ kỹ thuật chỉ đặt trong sân khấu demo để giữ thân bài tài liệu dễ đọc."
                          : "Halftone dot screens and drafting grids belong in focal demos while documentation pages remain crisp."
                      }
                    />
                  </p>
                  <FootnoteList
                    title={isVi ? "Chú thích" : "Footnotes"}
                    backLabel={isVi ? "Quay lại đoạn văn" : "Back to text"}
                    entries={[
                      {
                        id: "home-spread-1",
                        number: 1,
                        text: isVi
                          ? "Tách bạch bề mặt đọc (.folio-reading-surface) và sân khấu chất liệu (.folio-paper)."
                          : "Separates calm reading grounds (.folio-reading-surface) from tactile material stages (.folio-paper).",
                        source: "Folio Editorial Guide",
                      },
                    ]}
                  />
                </div>
              }
              recto={
                <div className="space-y-4">
                  <PullQuote
                    className="my-0"
                    quote={
                      isVi
                        ? "Khoảng trắng rộng rãi là phần xa xỉ nhất của bản in đẹp."
                        : "Generous unprinted space is the quiet luxury of fine typography."
                    }
                    attribution={isVi ? "Xưởng Chế Bản Folio" : "Folio Press Room"}
                  />
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
                      {isVi ? "Chỉnh tiến độ đọc:" : "Test reading progress:"}
                    </span>
                    {[25, 64, 100].map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setReadPct(v)}
                        className={`folio-focus folio-font-mono folio-num text-[11px] px-2 py-0.5 border rounded-[var(--folio-radius-inner)] cursor-pointer ${
                          readPct === v
                            ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                            : "bg-[var(--folio-surface)] text-[var(--folio-muted)] border-[var(--folio-rule)]"
                        }`}
                      >
                        {v}%
                      </button>
                    ))}
                  </div>
                </div>
              }
            />
          </div>
        </div>
      )}

      {tab === "cover" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <IssueCover
            publication={isVi ? "TẠP CHÍ FOLIO" : "FOLIO REVIEW"}
            issueNumber="NO. 07"
            date={isVi ? "ĐÔNG 2026" : "WINTER 2026"}
            title={isVi ? "Tĩnh Tại Trên Giấy Cotton" : "Quiet Craft on Uncoated Stock"}
            subtitle={
              isVi
                ? "Ấn phẩm chuyên đề về chữ Việt serif, in Riso mực đậu nành và lưới biên tập hiện đại."
                : "A special monograph on Vietnamese serif typography, soy-ink Risograph, and modern editorial grids."
            }
            coverLines={
              isVi
                ? [
                    "5 chất liệu in trên một API React 19",
                    "Tách lớp đọc tài liệu khỏi hiệu ứng halftone",
                    "7 thành phần xuất bản tạp chí mới",
                  ]
                : [
                    "Five tactile print artifacts on one React 19 API",
                    "Calm reading surfaces paired with live halftone plates",
                    "Seven new editorial publishing primitives",
                  ]
            }
            price="$18"
            issn="ISSN 2026-07"
            artwork={
              <RisographDuotoneCanvas
                width={420}
                height={150}
                motif="botanical"
                inkA="#FF48B0"
                inkB="#3255A4"
                dotSpacing={7}
                frameless
                className="w-full"
              />
            }
          />
          <IssueCover
            publication="CYANOTYPE ARCHIVE"
            issueNumber="DWG · 04"
            date="REV 2.4"
            title={isVi ? "Kỹ Thuật Lưới & Bản Vẽ Phổ" : "Drafting Grids & Prussian Ink"}
            subtitle={
              isVi
                ? "Bố cục chính xác 0px bo góc, lưới tọa độ hai tầng và dấu cắt xén kỹ thuật."
                : "Zero-radius precision, two-tier coordinate grids, and architectural crop marks."
            }
            coverLines={
              isVi
                ? [
                    "Khung bản vẽ BlueprintFrame & PrintPreview",
                    "Kiểm tra lề tràn bleed & dấu cắt xén",
                    "100% phông kỹ thuật IBM Plex Mono",
                  ]
                : [
                    "BlueprintFrame & interactive PrintPreview",
                    "Trim crop marks & 3mm bleed verification",
                    "100% IBM Plex Mono technical typesetting",
                  ]
            }
            price="OPEN"
            issn="MIT LICENSE"
          />
        </div>
      )}

      {tab === "proof" && (
        <PrintPreview
          title={isVi ? "Bản Duyệt In · Số 07" : "Press Proof · Issue 07"}
          defaultPaperSize="A4"
          bleedMm={3}
          safeAreaMm={8}
          printLabel={isVi ? "In bản thử" : "Print proof"}
          browserNote={
            isVi
              ? "Bản in thử CSS @page trên trình duyệt (RGB / đen trắng). Chọn Lề: Không và bật Đồ họa nền trong hộp thoại in; không phải xuất tách màu CMYK / PDF/X-4."
              : undefined
          }
        >
          <ArticleHeader
            as="h2"
            section={isVi ? "DUYỆT BẢN IN" : "PRESS PROOF"}
            issue="140GSM COTTON"
            headline={isVi ? "Kiểm tra dấu cắt xén, tràn lề & tương phản mực" : "Inspect crop marks, 3mm bleed & ink legibility"}
            standfirst={
              isVi
                ? "Dùng thanh công cụ phía trên để đổi khổ giấy (A5/A4/Letter/Broadsheet), bật vùng tràn lề hoặc xem thử bản đen trắng."
                : "Use the toolbar above to switch stock sizes (A5/A4/Letter/Broadsheet), toggle 3mm bleed guides, or inspect grayscale output."
            }
            author={{ name: "Lan Chi", role: isVi ? "Kiểm duyệt chế bản" : "Prepress Lead" }}
            date="30 Dec 2026"
          />
        </PrintPreview>
      )}
    </section>
  );
}

function EditorialMicroCraftWorkbench({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const [stage, setStage] = React.useState<"draft" | "proofing" | "press">("proofing");
  const [issueTitle, setIssueTitle] = React.useState(
    isVi ? "Số 24 — Nghệ Thuật Vi Tương Tác In Ấn" : "Issue 24 — Tactile Micro-Craft Press",
  );
  const [copies, setCopies] = React.useState(150);
  const [rating, setRating] = React.useState(4.5);
  const [checkedIds, setCheckedIds] = React.useState<string[]>([]);
  const [actionMsg, setActionMsg] = React.useState("");

  const proofRows = [
    { id: "r1", title: isVi ? "Trang bìa Riso Hồng × Xanh" : "Cover proof — Pink × Blue" },
    { id: "r2", title: isVi ? "Chuyên mục chữ Việt Newsreader" : "Vietnamese serif feature spread" },
    { id: "r3", title: isVi ? "Phụ trương bản vẽ Cyanotype 1:1" : "Cyanotype drafting insert 1:1" },
  ];

  const toggleRow = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
    setActionMsg("");
  };

  const tag = isVi ? "vi-VN" : "en-US";
  const usd = new Intl.NumberFormat(tag, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  const runEstimate = Math.round(28 + copies * 3.6);

  return (
    <section id="micro-craft-workbench" className="space-y-5">
      <div className="border-b border-[var(--folio-border)] pb-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            {isVi ? "03 · BÀN BIÊN TẬP VI TƯƠNG TÁC" : "03 · EDITORIAL MICRO-CRAFT WORKBENCH"}
          </span>
          <h2 className="folio-font-display text-2xl sm:text-3xl font-bold text-[var(--folio-fg)] mt-1">
            {isVi ? "12 Micro-Components In Ấn Chạy Phối Hợp" : "12 Tactile Micro-Components Working Together"}
          </h2>
        </div>
      </div>

      <div className="border border-[var(--folio-rule)] rounded-[var(--folio-radius)] bg-[var(--folio-surface)] p-5 sm:p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-0 lg:divide-x lg:divide-[var(--folio-rule)]">
          {/* Left editorial desk */}
          <div className="lg:col-span-7 lg:pr-6 min-w-0 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <SegmentedControl
                size="sm"
                value={stage}
                onValueChange={setStage}
                ariaLabel={isVi ? "Giai đoạn chế bản" : "Edition stage"}
                options={[
                  { value: "draft", label: isVi ? "Bản thảo" : "Draft" },
                  { value: "proofing", label: isVi ? "Hiệu đính" : "Proofing" },
                  { value: "press", label: isVi ? "Chế bản" : "Ready" },
                ]}
              />
              <InkStatusDot
                status={stage === "draft" ? "draft" : stage === "proofing" ? "proofing" : "approved"}
                label={
                  stage === "draft"
                    ? isVi ? "Đang soạn" : "Drafting"
                    : stage === "proofing"
                      ? isVi ? "Đang hiệu đính" : "Proofing live"
                      : isVi ? "Sẵn sàng lên máy" : "Ready for press"
                }
              />
            </div>

            <div className="space-y-1.5">
              <span className="block mb-1 folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
                {isVi ? "Nhấn tiêu đề để sửa tại chỗ" : "Click headline to edit inline"}
              </span>
              <InlineEdit
                as="h3"
                value={issueTitle}
                label={isVi ? "Tiêu đề số báo" : "Issue headline"}
                editHint={isVi ? "Nhấn để sửa" : "Click to edit"}
                saveLabel={isVi ? "Lưu" : "Save"}
                cancelLabel={isVi ? "Hủy" : "Cancel"}
                onSave={setIssueTitle}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-[var(--folio-rule)]">
              <div className="space-y-1">
                <span className="block folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
                  {isVi ? "Ban biên tập" : "Editorial desk"}
                </span>
                <AvatarGroup
                  max={4}
                  ariaLabel={isVi ? "Ban biên tập" : "Editorial desk"}
                  items={[
                    { id: "a", name: "Minh Anh", role: "Art Dir", tone: "accent" },
                    { id: "b", name: "Quốc Bảo", role: "Press", tone: "ink2" },
                    { id: "c", name: "Lan Chi", role: "Type", tone: "ink3" },
                    { id: "d", name: "Hải Đăng", role: "Ink", tone: "neutral" },
                    { id: "e", name: "Thu Hà", role: "Copy" },
                    { id: "f", name: "Đức Huy", role: "Bindery" },
                    { id: "g", name: "Khánh Vy", role: "Proof" },
                  ]}
                />
              </div>

              <div className="space-y-1">
                <span className="block folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
                  {isVi ? "Điểm bản in thử" : "Proof rating"}
                </span>
                <EditorialRating
                  value={rating}
                  onValueChange={setRating}
                  allowHalf
                  glyph="seal"
                  label={isVi ? "Điểm bản in thử" : "Proof rating"}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <EditionStepper
                value={copies}
                min={25}
                max={1000}
                step={25}
                unit={isVi ? "bản" : "pcs"}
                label={isVi ? "Số lượng bản in" : "Print run"}
                decrementLabel={isVi ? "Giảm số bản" : "Decrease copies"}
                incrementLabel={isVi ? "Tăng số bản" : "Increase copies"}
                onValueChange={setCopies}
              />
              <div className="folio-well px-3 py-2 text-right folio-num">
                <div className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
                  {isVi ? "Ước tính lô in" : "Run estimate"}
                </div>
                <div className="folio-font-display text-lg font-bold text-[var(--folio-accent)]">
                  {usd.format(runEstimate)}
                </div>
              </div>
            </div>

            <MarginCallout
              variant="editorial"
              kicker={isVi ? "GHI CHÚ HIỆU ĐÍNH" : "PROOF NOTE"}
            >
              {isVi
                ? "Chọn các dòng mục lục bên phải để kích hoạt thanh thao tác hàng loạt FloatingActionBar."
                : "Tick proof sheets on the right to summon the FloatingActionBar bulk toolbar."}
            </MarginCallout>
          </div>

          {/* Right metrics & batch actions */}
          <div className="lg:col-span-5 lg:pl-6 min-w-0 space-y-5">
            <InkSparkline
              label={isVi ? "Sản lượng 7 ngày" : "7-day press output"}
              unit={isVi ? "bản" : "sheets"}
              tone="accent"
              data={[
                { label: isVi ? "T2" : "Mon", value: 120 },
                { label: isVi ? "T3" : "Tue", value: 148 },
                { label: isVi ? "T4" : "Wed", value: 136 },
                { label: isVi ? "T5" : "Thu", value: 185 },
                { label: isVi ? "T6" : "Fri", value: 210 },
                { label: isVi ? "T7" : "Sat", value: 242 },
                { label: isVi ? "CN" : "Sun", value: 310 },
              ]}
            />

            <div className="space-y-3 pt-1 border-t border-[var(--folio-rule)]">
              <InkMeter
                size="sm"
                label={isVi ? "Mực Đậu Nành Hồng" : "Fluorescent Pink Ink"}
                value={82}
                low={25}
                high={60}
                optimum={90}
              />
              <InkMeter
                size="sm"
                label={isVi ? "Giấy Cotton 140gsm" : "Cotton Paper 140gsm"}
                value={42}
                low={25}
                high={60}
                optimum={90}
              />
            </div>

            <CopyField
              compact
              prefix="$"
              label={isVi ? "Lệnh cài nhanh" : "Quick add command"}
              value="npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/segmented-control.json"
              copyLabel={isVi ? "Chép" : "Copy"}
              copiedLabel={isVi ? "Đã chép" : "Copied"}
            />

            <div className="pt-2 border-t border-[var(--folio-rule)] space-y-1.5">
              <span className="block folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
                {isVi ? "Mục lục kiểm duyệt" : "Proof checklist"}
              </span>
              {proofRows.map((row) => (
                <label
                  key={row.id}
                  className="flex items-center gap-2.5 py-1 text-sm text-[var(--folio-fg)] cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={checkedIds.includes(row.id)}
                    onChange={() => toggleRow(row.id)}
                    className="h-4 w-4 accent-[var(--folio-accent)]"
                  />
                  <span>{row.title}</span>
                </label>
              ))}
              {actionMsg && (
                <p role="status" className="folio-font-mono text-[11px] text-[var(--folio-success)] pt-1">
                  ✓ {actionMsg}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <FloatingActionBar
        open={checkedIds.length > 0}
        count={checkedIds.length}
        position="fixed"
        onClear={() => setCheckedIds([])}
        clearLabel={isVi ? "Bỏ chọn" : "Clear selection"}
        countLabel={(n) => (isVi ? `Đã chọn ${n} tờ` : `${n} sheets selected`)}
        actions={[
          {
            id: "pdf",
            label: isVi ? "Xuất PDF" : "Export PDF",
            onSelect: () => {
              setActionMsg(isVi ? `Đã xuất ${checkedIds.length} tờ in.` : `Exported ${checkedIds.length} sheets.`);
              setCheckedIds([]);
            },
          },
          {
            id: "approve",
            label: isVi ? "Đóng dấu duyệt" : "Approve",
            variant: "accent",
            onSelect: () => {
              setActionMsg(isVi ? `Đã duyệt ${checkedIds.length} tờ in.` : `Approved ${checkedIds.length} sheets.`);
              setCheckedIds([]);
            },
          },
        ]}
      />
    </section>
  );
}

function HeroMaterialPlate({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const { theme } = useFolio();

  if (theme === "broadsheet") {
    return (
      <div className="folio-paper folio-sheet p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--folio-border)] pb-2 folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
          <span>{isVi ? "BÁO IN · KHÔNG BÓNG ĐỔ" : "BROADSHEET · ZERO SHADOW"}</span>
          <span>90 GSM</span>
        </div>
        <DropCapArticle
          headline={
            isVi
              ? "Sự tĩnh tại của con chữ Serif trên giấy báo không tráng phủ"
              : "The quiet authority of broadsheet typography on archival stock"
          }
          byline={isVi ? "Ban Biên Tập Folio" : "Folio Press Desk"}
          readingTime="0px radius"
        >
          <p className="text-sm leading-relaxed">
            {isVi
              ? "Kẻ đôi phía trên, đường kẻ mảnh chia cột và nhịp đọc Newsreader trang trọng."
              : "Double-rule top headers, hairline column dividers, generous serif leading, and strictly zero drop shadows."}
          </p>
        </DropCapArticle>
      </div>
    );
  }

  if (theme === "notebook") {
    return (
      <div className="folio-paper p-4 sm:p-5 border border-[var(--folio-border)] rounded-[var(--folio-radius)] space-y-4">
        <FieldNotebookEntry
          date="30 DEC"
          weekday="WED"
          location="MIDORI MD · 24PX GRID"
          pageNo="no. 0030 · p. 1"
          title={isVi ? "Ghi chép xưởng giấy Nhật Bản" : "Japanese Stationery Field Entry"}
          highlight={isVi ? "Lưới chấm 24px · Lề đỏ dọc · Gáy khâu chỉ" : "24px Dot-Grid · Red Margin · Stitched Spine"}
          tags={["dot-grid", "washi"]}
        >
          {isVi
            ? "Giấy kem Midori với lưới chấm 24px, lề đỏ dọc, gáy khâu chỉ và vệt bút dạ quang dịu mắt."
            : "Warm cream stock with a 24px dot-grid, vertical red margin rule, stitched spine, and soft highlighter sweeps."}
        </FieldNotebookEntry>
      </div>
    );
  }

  if (theme === "blueprint") {
    return (
      <div className="folio-paper p-3 sm:p-4 border border-[var(--folio-border)]">
        <BlueprintFrame
          drawingNo="DWG-001"
          title={isVi ? "BẢN VẼ HỆ THỐNG FOLIO" : "FOLIO ARCHITECTURE SHEET"}
          scale="1:1"
          revision="REV 2.4"
          architect="CYANOTYPE LAB"
        >
          <div className="folio-well p-3 bg-[var(--folio-bg)]/45">
            <svg
              viewBox="0 0 360 155"
              className="w-full h-auto text-[var(--folio-fg)]"
              role="img"
              aria-label="Blueprint architectural drafting diagram"
            >
              <line x1="24" y1="20" x2="336" y2="20" stroke="currentColor" strokeOpacity="0.45" strokeDasharray="4 3" />
              <text x="180" y="15" textAnchor="middle" fill="currentColor" fontSize="9" fontFamily="IBM Plex Mono, monospace">
                312.0 MM · 2-TIER GRID (16PX / 80PX)
              </text>
              <rect x="24" y="32" width="312" height="104" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <rect x="44" y="50" width="118" height="68" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="103" cy="84" r="18" fill="none" stroke="var(--folio-accent)" strokeWidth="1.5" />
              <rect x="180" y="50" width="136" height="28" fill="none" stroke="currentColor" strokeOpacity="0.8" />
              <text x="188" y="68" fill="currentColor" fontSize="9" fontFamily="IBM Plex Mono, monospace">
                4× L-CORNER CROP
              </text>
              <rect x="180" y="90" width="136" height="28" fill="none" stroke="var(--folio-accent)" strokeWidth="1.2" />
              <text x="188" y="108" fill="var(--folio-accent)" fontSize="9" fontFamily="IBM Plex Mono, monospace">
                0PX · 100% MONO
              </text>
            </svg>
          </div>
        </BlueprintFrame>
      </div>
    );
  }

  if (theme === "zine") {
    return (
      <div className="folio-paper p-4 sm:p-5 border-2 border-[var(--folio-border)] space-y-4">
        <div className="folio-sheet folio-zine-tilt-right p-4 sm:p-5 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="inline-block bg-[var(--folio-fg)] text-[var(--folio-surface)] px-2 py-0.5 folio-font-mono text-[11px] font-bold uppercase tracking-widest">
                DIY PHOTOCOPY
              </span>
              <h2 className="folio-font-display text-xl sm:text-2xl font-extrabold uppercase mt-2 leading-tight">
                {isVi ? "Xưởng In Zine #05" : "Underground Kraft Press #05"}
              </h2>
            </div>
            <span className="folio-rubber-stamp text-[11px] text-[var(--folio-accent)] rotate-6 shrink-0">
              STAMP
            </span>
          </div>
          <div className="folio-perforated-line" />
          <ReceiptSlip
            storeName="FOLIO DIY ZINE DISTRO"
            items={[
              { label: "Kraft Cover 160gsm", qty: 1, amount: "$4.00" },
              { label: "Perforated Ticket Stub", qty: 2, amount: "$2.50" },
            ]}
            total="$6.50"
            paidStamp="ZINE"
            className="w-full"
          />
        </div>
      </div>
    );
  }

  // Risograph default: focal halftone print stage (halftone belongs right here in the demo!)
  return (
    <div className="folio-paper border border-[var(--folio-border)] rounded-[var(--folio-radius)] p-4 sm:p-5 space-y-4">
      <RisographDuotoneCanvas
        width={460}
        height={290}
        motif="botanical"
        inkA="#FF48B0"
        inkB="#3255A4"
        inkC="#FFB511"
        dotSpacing={7}
        offsetX={4}
        offsetY={2}
        caption={
          isVi
            ? "Tách màu Riso 3 trục mực thật (Hồng × Xanh × Vàng)"
            : "Live 3-Drum Risograph Halftone (Pink × Blue × Sunflower)"
        }
        showExport
        frameless
        className="w-full"
      />
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-[var(--folio-rule)]">
        <StampButton stampText={isVi ? "ĐÃ DUYỆT" : "APPROVED"}>
          {isVi ? "Đóng dấu mộc thử" : "Press Rubber Stamp"}
        </StampButton>
        <WaxSeal monogram="FP" subtitle="EDITION" pigment="vermilion" size={56} />
      </div>
    </div>
  );
}

export function HomePage({
  locale,
  onNavigate,
}: {
  locale: Locale;
  onNavigate: (route: RouteId) => void;
}) {
  const c = COPY[locale];
  const isVi = locale === "vi";
  const { theme, setTheme, setMode, playSound } = useFolio();
  const breakdown = React.useMemo(() => getCatalogBreakdown(SHOWCASE_ITEMS), []);

  const copyLabel = isVi ? "Sao chép" : "Copy";
  const copiedLabel = isVi ? "Đã chép ✓" : "Copied ✓";
  const wrapLabel = isVi ? "Xuống dòng" : "Wrap";

  const applyMaterial = (next: FolioTheme, preferredMode?: "light" | "dark") => {
    setTheme(next);
    if (preferredMode) {
      setMode(preferredMode);
    }
    playSound("page-turn", 0.3);
  };

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Editorial Hero — Single clear H1, zero double masthead on mobile, CTA & interactive demo immediately visible */}
      <section className="space-y-4 sm:space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--folio-border)] folio-font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--folio-muted)]">
          <span className="text-[var(--folio-accent)] font-semibold">{c.editionTag}</span>
          <span className="hidden sm:inline folio-num">
            {isVi
              ? `${breakdown.total} mục registry (${breakdown.ui} UI · ${breakdown.blocks} khối · ${breakdown.studiosTemplates} xưởng/mẫu · ${breakdown.foundation} nền tảng)`
              : `${breakdown.total} registry items (${breakdown.ui} UI · ${breakdown.blocks} blocks · ${breakdown.studiosTemplates} studios/templates · ${breakdown.foundation} foundation)`}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 min-w-0 space-y-4 sm:space-y-5">
            <h1
              className={`folio-font-display text-3xl sm:text-5xl font-bold leading-[1.1] tracking-tight text-[var(--folio-fg)] ${
                theme === "blueprint"
                  ? "uppercase tracking-wide text-2xl sm:text-4xl"
                  : theme === "zine"
                    ? "uppercase font-extrabold"
                    : ""
              }`}
            >
              {c.heroTitle}
            </h1>

            <p className="folio-font-serif text-base sm:text-lg leading-relaxed text-[var(--folio-muted)] max-w-xl">
              {c.heroSubtitle}
            </p>

            {/* Primary & Secondary CTAs right above the fold on 320px and 390px */}
            <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
              <Button size="md" onClick={() => onNavigate("components")}>
                {c.ctaCatalog} <ArrowRightIcon size={15} />
              </Button>
              <Button size="md" variant="outline" onClick={() => onNavigate("docs")}>
                {c.ctaDocs}
              </Button>
              <Button size="md" variant="ghost" className="hidden sm:inline-flex" onClick={() => onNavigate("studios")}>
                {c.ctaStudios}
              </Button>
            </div>

            {/* Interactive Tear Ticket Specimen (compact tactile craft on desktop, stacks cleanly on mobile) */}
            <div className="pt-2 hidden sm:block">
              <PerforatedTicket
                edition={isVi ? "VÉ XƯỞNG IN · XÉ THỬ CUỐNG VÉ" : "PRESS PASS · INTERACTIVE TEAR"}
                title={
                  isVi
                    ? "Triển Lãm Giấy & Chữ Biên Tập"
                    : "Tactile Print & Editorial Craft Salon"
                }
                date="30 DEC · 19:00"
                seat="PRESS HALL A"
                price="MIT"
                tearLabel={isVi ? "Xé cuống" : "Tear stub"}
                reattachLabel={isVi ? "Gắn lại" : "Re-attach"}
                className="w-full"
              />
            </div>
          </div>

          {/* Right Interactive Material Specimen Stage (halftone / drafting / washi lives here!) */}
          <div className="lg:col-span-6 min-w-0">
            <HeroMaterialPlate locale={locale} />
          </div>
        </div>
      </section>

      {/* ====================================================================
          01 · FIVE DISTINCT PHYSICAL MATERIAL SPECIMENS
         ==================================================================== */}
      <section id="five-materials" className="space-y-6">
        <div className="border-b border-[var(--folio-border)] pb-3 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
              {isVi ? "01 · NĂM ẤN PHẨM GIẤY & IN ẤN" : "01 · FIVE PHYSICAL PRINT ARTIFACTS"}
            </span>
            <h2 className="folio-font-display text-2xl sm:text-3xl font-bold text-[var(--folio-fg)] mt-1">
              {c.materialsTitle}
            </h2>
          </div>
          <p className="text-sm text-[var(--folio-muted)] max-w-xl">{c.materialsSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5 items-stretch pt-1">
          {/* CARD 01: RISOGRAPH */}
          <FolioProvider
            target="self"
            defaultTheme="risograph"
            defaultMode="light"
            defaultSound={false}
            className="flex"
          >
            <div className="folio-card folio-material-specimen w-full flex flex-col justify-between overflow-hidden">
              <div
                aria-hidden="true"
                className="h-4 w-full border-b-2 border-[var(--folio-border)]"
                style={{
                  backgroundColor: "var(--folio-bg)",
                  backgroundImage:
                    "radial-gradient(var(--folio-riso-pink) 2px, transparent 2px), radial-gradient(var(--folio-riso-blue) 1px, transparent 1px)",
                  backgroundSize: "8px 8px, 8px 8px",
                  backgroundPosition: "0 0, 4px 4px",
                }}
              />

              <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 folio-font-mono text-[11px] font-bold">
                    <span className="text-[var(--folio-accent)]">RISOGRAPH</span>
                    <span className="text-[var(--folio-accent-2)]">140GSM</span>
                  </div>

                  <div className="relative h-12 border border-[var(--folio-border)]/40 bg-[var(--folio-surface)] flex items-center justify-center overflow-hidden">
                    <span
                      aria-hidden="true"
                      className="h-8 w-8 rounded-full bg-[var(--folio-riso-pink)]/80 -mr-3 mix-blend-multiply"
                    />
                    <span
                      aria-hidden="true"
                      className="h-8 w-8 rounded-full bg-[var(--folio-riso-blue)]/80 -mr-3 translate-y-1 mix-blend-multiply"
                    />
                    <span
                      aria-hidden="true"
                      className="h-7 w-7 rounded-full bg-[var(--folio-riso-sun)]/85 -translate-y-1 mix-blend-multiply"
                    />
                  </div>

                  <div>
                    <h3 className="folio-font-display text-lg font-extrabold text-[var(--folio-fg)] leading-tight">
                      {isVi ? "In Riso" : "Risograph"}
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--folio-muted)] mt-1">
                      {isVi
                        ? "Lệch bản in Hồng/Xanh, nền cotton kem & dải chấm halftone đậu nành."
                        : "Pink/Blue soy-ink registration offset, cotton cream stock & halftones."}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => applyMaterial("risograph", "light")}
                  className="folio-btn folio-focus folio-press w-full py-2 px-3 text-xs folio-font-mono font-bold bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] cursor-pointer"
                >
                  {theme === "risograph"
                    ? isVi ? "✓ Đang dùng" : "✓ Active"
                    : isVi ? "Chọn Riso" : "Use Risograph"}
                </button>
              </div>
            </div>
          </FolioProvider>

          {/* CARD 02: BROADSHEET */}
          <FolioProvider
            target="self"
            defaultTheme="broadsheet"
            defaultMode="light"
            defaultSound={false}
            className="flex"
          >
            <div className="folio-card folio-material-specimen w-full p-4 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="border-b border-[var(--folio-border)] pb-1.5 flex items-center justify-between folio-font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--folio-muted)]">
                  <span className="text-[var(--folio-accent)] font-bold">BROADSHEET</span>
                  <span>90GSM</span>
                </div>

                <h3 className="folio-font-display text-xl font-bold text-[var(--folio-fg)] leading-none tracking-tight">
                  {isVi ? "Báo In Editorial" : "Broadsheet"}
                </h3>

                <p className="folio-drop-cap folio-font-serif text-xs leading-[1.55] text-[var(--folio-fg)]">
                  {isVi
                    ? "Kẻ đôi chuẩn báo in, 0px bo góc, không bóng đổ và cột chữ Serif trang trọng."
                    : "Archival newsprint, double-rule headers, zero shadow, and timeless serif prose."}
                </p>
              </div>

              <button
                type="button"
                onClick={() => applyMaterial("broadsheet", "light")}
                className="folio-btn folio-focus folio-press w-full py-2 px-3 text-[11px] bg-[var(--folio-fg)] text-[var(--folio-surface)] border border-[var(--folio-border)] cursor-pointer"
              >
                {theme === "broadsheet"
                  ? isVi ? "✓ Đang dùng" : "✓ Active"
                  : isVi ? "Chọn Báo In" : "Use Broadsheet"}
              </button>
            </div>
          </FolioProvider>

          {/* CARD 03: NOTEBOOK */}
          <FolioProvider
            target="self"
            defaultTheme="notebook"
            defaultMode="light"
            defaultSound={false}
            className="flex"
          >
            <div className="folio-card folio-material-specimen w-full p-4 pl-7 flex flex-col justify-between gap-4 relative">
              <div
                aria-hidden="true"
                className="folio-washi-strip absolute -top-2.5 left-1/2 -translate-x-1/2 -rotate-2 h-4 w-20 z-10"
              />

              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between gap-2 folio-font-mono text-[11px]">
                  <span className="folio-highlight font-bold text-[var(--folio-fg)]">NOTEBOOK</span>
                  <span className="text-[var(--folio-accent)] font-semibold">24px</span>
                </div>

                <div>
                  <h3 className="folio-font-display text-lg font-bold text-[var(--folio-fg)] leading-tight">
                    {isVi ? "Sổ Tay Midori" : "Midori Notebook"}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--folio-muted)] mt-1">
                    {isVi
                      ? "Giấy kem chấm dot-grid 24px, lề đỏ dọc, băng keo washi & bút dạ quang."
                      : "Cream 24px dot-grid, vertical red margin, washi tape & highlighter sweeps."}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => applyMaterial("notebook", "light")}
                className="folio-btn folio-focus folio-press w-full py-2 px-3 text-xs folio-font-sans font-semibold bg-[var(--folio-accent-2)] text-[var(--folio-accent-fg)] border border-[var(--folio-border)] cursor-pointer"
              >
                {theme === "notebook"
                  ? isVi ? "✓ Đang dùng" : "✓ Active"
                  : isVi ? "Chọn Sổ Tay" : "Use Notebook"}
              </button>
            </div>
          </FolioProvider>

          {/* CARD 04: BLUEPRINT */}
          <FolioProvider
            target="self"
            defaultTheme="blueprint"
            defaultMode="dark"
            defaultSound={false}
            className="flex"
          >
            <div className="folio-card folio-material-specimen folio-blueprint-crops w-full p-4 flex flex-col justify-between gap-3.5 text-[var(--folio-fg)]">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between border-b border-[var(--folio-rule)] pb-1.5 folio-font-mono text-[11px] uppercase">
                  <span className="text-[var(--folio-accent)] font-bold">BLUEPRINT</span>
                  <span className="text-[var(--folio-muted)]">#0A3666</span>
                </div>

                <div>
                  <h3 className="folio-font-mono text-base font-bold uppercase tracking-wider text-[var(--folio-fg)] leading-tight">
                    {isVi ? "BẢN VẼ CYANOTYPE" : "CYANOTYPE"}
                  </h3>
                  <p className="folio-font-mono text-[11px] leading-relaxed text-[var(--folio-muted)] mt-1">
                    {isVi
                      ? "Xanh Phổ sâu, lưới tọa độ 2 tầng, dấu cắt góc & 100% monospace."
                      : "Prussian cyanotype, 2-tier drafting grid, crop marks & 100% mono."}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => applyMaterial("blueprint", "dark")}
                className="folio-btn folio-focus folio-press w-full py-2 px-3 text-[11px] font-bold bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border border-[var(--folio-border)] cursor-pointer"
              >
                {theme === "blueprint"
                  ? isVi ? "✓ ĐANG DÙNG" : "✓ ACTIVE"
                  : isVi ? "CHỌN CYANOTYPE" : "USE BLUEPRINT"}
              </button>
            </div>
          </FolioProvider>

          {/* CARD 05: ZINE */}
          <FolioProvider
            target="self"
            defaultTheme="zine"
            defaultMode="light"
            defaultSound={false}
            className="flex"
          >
            <div className="folio-card folio-material-specimen folio-zine-tilt-left w-full p-4 flex flex-col justify-between gap-3.5 relative">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-block bg-[var(--folio-fg)] text-[var(--folio-surface)] px-2 py-0.5 folio-font-mono text-[11px] font-bold uppercase">
                    ZINE
                  </span>
                  <span className="folio-rubber-stamp text-[10px] text-[var(--folio-accent)] rotate-6 shrink-0">
                    DIY
                  </span>
                </div>

                <div>
                  <h3 className="folio-font-display text-xl font-extrabold uppercase text-[var(--folio-fg)] leading-none tracking-tight">
                    {isVi ? "TẠP CHÍ ZINE" : "KRAFT ZINE"}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--folio-muted)] mt-1.5">
                    {isVi
                      ? "Giấy kraft tái chế thô, viền đen dày 2px, bóng cắt dán cứng & dấu mộc đỏ."
                      : "Recycled kraft stock, thick 2px ink border, collage offset & red stamp."}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => applyMaterial("zine", "light")}
                className="folio-btn folio-focus folio-press w-full py-2 px-3 text-xs folio-font-mono font-bold bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] cursor-pointer"
              >
                {theme === "zine"
                  ? isVi ? "✓ ĐANG DÙNG" : "✓ ACTIVE"
                  : isVi ? "CHỌN ZINE" : "USE ZINE"}
              </button>
            </div>
          </FolioProvider>
        </div>
      </section>

      {/* 02 · New Wave 7 Editorial Publishing Suite */}
      <EditorialMagazineFeature locale={locale} />

      {/* 03 · Editorial Micro-Craft Workbench */}
      <EditorialMicroCraftWorkbench locale={locale} />

      {/* 04 · Bilingual Vietnamese Editorial Typography Specimen */}
      <section className="border-t border-[var(--folio-border)] pt-8 space-y-6">
        <div>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            {isVi ? "04 · KIỂU CHỮ BIÊN TẬP TIẾNG VIỆT" : "04 · EDITORIAL TYPOGRAPHY SPECIMEN"}
          </span>
          <h2 className="folio-font-display text-2xl sm:text-3xl font-bold text-[var(--folio-fg)] mt-1">
            {c.typographyTitle}
          </h2>
          <p className="text-sm text-[var(--folio-muted)] mt-1.5 max-w-2xl">
            {c.typographySubtitle}
          </p>
        </div>

        <div className="border border-[var(--folio-rule)] rounded-[var(--folio-radius)] bg-[var(--folio-surface)] p-6 sm:p-8">
          <MarginNoteContainer>
            <DropCapArticle
              kicker={isVi ? "FRAUNCES · NEWSREADER · SOURCE SERIF 4 · BE VIETNAM PRO" : "FRAUNCES · NEWSREADER · SOURCE SERIF 4 · BE VIETNAM PRO"}
              headline={
                isVi
                  ? "Nghệ thuật xếp chữ tiếng Việt trên nền giấy không tráng phủ"
                  : "Tiếng Việt & English Literary Craft on Uncoated Stock"
              }
              byline="65ch measure · 1.82 leading · 52 editorial ink icons"
            >
              <p>
                Tiếng Việt mang những tổ hợp dấu thanh xếp tầng đầy nhạc tính như{" "}
                <span className="folio-highlight">tiếng nghiêng nắng chiều</span>,{" "}
                <em>chuyển nhịp giữa thớ giấy ấm</em> và những khoảng trắng lặng lẽ ở lề trang.
                <MarginNote number={1}>
                  {isVi
                    ? "Source Serif 4 giữ khoảng thở giữa dấu mũ và dấu thanh sắc/hỏi/ngã rõ nét ngay cả ở cỡ chữ 15–16px."
                    : "Source Serif 4 preserves clear separation between circumflexes and tone marks even at 15–16px body sizes."}
                </MarginNote>
              </p>
              <p>
                {isVi
                  ? `Bộ 10 bảng màu (5 chất liệu × Sáng/Tối) được kiểm thử tự động tỷ lệ tương phản token nền/chữ trong Vitest (fg/muted ≥ 7:1, accent ≥ 4.5:1) cùng ${FOLIO_ICON_NAMES.length} biểu tượng nét mực 24×24.`
                  : `All 10 palettes (5 materials × Light/Dark) are programmatically tested in Vitest for token contrast (fg/muted ≥ 7:1, accent ≥ 4.5:1), paired with ${FOLIO_ICON_NAMES.length} hand-crafted 24×24 ink icons.`}
              </p>
            </DropCapArticle>
          </MarginNoteContainer>
        </div>
      </section>

      {/* 05 · Distribution & AI-Native Strip */}
      <section className="space-y-5 border-t border-[var(--folio-border)] pt-8">
        <div>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            {isVi ? "05 · CÀI ĐẶT & HỆ SINH THÁI AI-NATIVE" : "05 · REGISTRY-FIRST INSTALL & AI-NATIVE"}
          </span>
          <h2 className="folio-font-display text-2xl sm:text-3xl font-bold text-[var(--folio-fg)] mt-1">
            {c.distributionTitle}
          </h2>
          <p className="text-sm text-[var(--folio-muted)] mt-1 max-w-2xl">
            {c.distributionSubtitle}
          </p>
        </div>

        <EditorialGrid columns={3} divided>
          <EditorialColumn className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="folio-font-display text-lg font-bold">
                {isVi ? "1. shadcn Registry" : "1. shadcn Registry"}
              </h3>
              <Badge variant="success">{isVi ? "KHUYÊN DÙNG" : "PRIMARY"}</Badge>
            </div>
            <CodeBlock
              filename="shadcn-add.sh"
              defaultWrap
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
              wrapLabel={wrapLabel}
              code={`npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/folio-provider.json\nnpx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/article-header.json`}
            />
          </EditorialColumn>

          <EditorialColumn className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="folio-font-display text-lg font-bold">
                {isVi ? "2. Gói Scope & CLI" : "2. Scoped Package & CLI"}
              </h3>
              <Badge variant="outline">GITHUB / TARBALL</Badge>
            </div>
            <CodeBlock
              filename="scoped-package.tsx"
              defaultWrap
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
              wrapLabel={wrapLabel}
              code={`// @trungtien-org/folio-ui (GitHub / local tarball)\nimport { FolioProvider, ArticleHeader } from "@trungtien-org/folio-ui";\nimport "@trungtien-org/folio-ui/styles.css";`}
            />
          </EditorialColumn>

          <EditorialColumn className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="folio-font-display text-lg font-bold">
                {isVi ? "3. Máy Chủ stdio MCP" : "3. Standalone stdio MCP"}
              </h3>
              <Badge variant="ink2">8 TOOLS</Badge>
            </div>
            <CodeBlock
              filename="mcp.json"
              defaultWrap
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
              wrapLabel={wrapLabel}
              code={`{\n  "mcpServers": {\n    "folio-ui": {\n      "command": "node",\n      "args": ["/path/to/folio-ui/packages/cli/dist/index.js", "mcp"]\n    }\n  }\n}`}
            />
          </EditorialColumn>
        </EditorialGrid>
      </section>
    </div>
  );
}
