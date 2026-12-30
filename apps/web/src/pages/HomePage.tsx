import * as React from "react";
import {
  ArticleHeader,
  AvatarGroup,
  BlueprintFrame,
  Button,
  CodeBlock,
  CopyField,
  EditionStepper,
  EditorialColumn,
  EditorialGrid,
  EditorialRating,
  FloatingActionBar,
  FOLIO_ICON_NAMES,
  FOLIO_THEMES,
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
  PrintPreview,
  PullQuote,
  ReadingProgress,
  SegmentedControl,
  ArrowRightIcon,
  useFolio,
  type FolioTheme,
} from "@trungtien-org/folio-ui";
import { EditorialPrintPlate, type PrintPlateVariant } from "../components/EditorialPrintPlate";
import { COPY, type Locale, type RouteId } from "../i18n/translations";
import { getCatalogBreakdown, rankCatalogItems } from "../lib/catalog-search";
import { hrefForPath, isModifiedClick } from "../lib/router";
import { SHOWCASE_ITEMS } from "../showcase";

type ReadingView = "spread" | "proof" | "cover";
type ArticleSlug = "paper-ink" | "vietnamese-diacritics" | "prepress-proofing";

interface IssueArticle {
  slug: ArticleSlug;
  pageStart: string;
  pageRange: string;
  progressPct: number;
  plateVariant: PrintPlateVariant;
  plateLabelEn: string;
  plateLabelVi: string;
  plateAriaEn: string;
  plateAriaVi: string;
  sectionEn: string;
  sectionVi: string;
  headlineEn: string;
  headlineVi: string;
  standfirstEn: string;
  standfirstVi: string;
  tocNoteEn: string;
  tocNoteVi: string;
  author: { name: string; roleEn: string; roleVi: string };
  coAuthors?: string[];
  locationEn: string;
  locationVi: string;
  date: string;
  readingTimeEn: string;
  readingTimeVi: string;
  leadEn: string;
  leadVi: string;
  bodyEn: string;
  bodyVi: string;
  quoteEn: string;
  quoteVi: string;
  quoteByEn: string;
  quoteByVi: string;
  fn1En: string;
  fn1Vi: string;
  fn1Source: string;
  fn2En: string;
  fn2Vi: string;
  fn2Source: string;
}

const ISSUE_ARTICLES: readonly IssueArticle[] = [
  {
    slug: "paper-ink",
    pageStart: "04",
    pageRange: "04–07",
    progressPct: 34,
    plateVariant: "desk",
    plateLabelEn: "Plate I — Printmaker’s desk, open folio & botanical branch",
    plateLabelVi: "Bản in I — Bàn chế bản, trang sách mở và cành lá khắc in",
    plateAriaEn: "Original two-color print illustration of an open bound book, botanical branch, ceramic inkwell, and halftone sun",
    plateAriaVi: "Minh họa in hai màu nguyên bản vẽ trang sách mở, cành lá, lọ mực gốm và mặt trời chấm halftone",
    sectionEn: "Lead Essay · Paper & Software",
    sectionVi: "Bài Chủ Lực · Giấy & Phần Mềm",
    headlineEn: "Paper That Remembers Ink",
    headlineVi: "Giấy Giữ Mực",
    standfirstEn:
      "Uncoated cotton fibers, crisp hairline rules, and unhurried typographic measure turn web interfaces into publications worth reading.",
    standfirstVi:
      "Thớ cotton không tráng phủ, đường kẻ mảnh tiết chế và nhịp chữ chuẩn mực biến giao diện web thành một ấn phẩm thực sự đáng đọc.",
    tocNoteEn: "Uncoated stock, halftone plates & calm reading grounds",
    tocNoteVi: "Thớ giấy không tráng phủ & bề mặt đọc yên tĩnh",
    author: { name: "Minh Anh", roleEn: "Editorial Desk", roleVi: "Ban Biên Tập" },
    coAuthors: ["Quốc Bảo"],
    locationEn: "Saigon",
    locationVi: "Sài Gòn",
    date: "30 Dec 2026",
    readingTimeEn: "6 min read",
    readingTimeVi: "6 phút đọc",
    leadEn:
      "When ink meets uncoated cotton paper, light softens instead of glaring back. Digital interfaces rarely borrow that restraint: they stack glossy shadows, tiny counters, and decorative boxes until the text disappears behind its own chrome.",
    leadVi:
      "Khi mực chạm lên giấy cotton không tráng phủ, ánh sáng dịu đi thay vì hắt chói vào mắt người đọc. Phần mềm hiếm khi giữ được sự điềm tĩnh ấy: hết viền hộp, nhãn đếm rồi bóng đổ chồng lên nhau đến khi nội dung chính mờ nhạt.",
    bodyEn:
      "In a printed periodical, paper texture belongs to the plate and the margin, never competing with the line of type. Separating a calm reading ground from focal print plates lets a single paragraph hold the room.",
    bodyVi:
      "Trong một ấn phẩm in chỉn chu, kết cấu giấy và chấm halftone thuộc về bản minh họa chứ không bao giờ tranh chấp với dòng chữ. Tách nền đọc tĩnh tại khỏi khung in mẫu giúp mỗi đoạn văn tự có trọng lượng.",
    quoteEn:
      "Generous unprinted space is not emptiness; it is the structure that lets typography breathe.",
    quoteVi:
      "Khoảng trắng chưa in mực không phải chỗ thừa; đó là khung xương để con chữ có nhịp thở.",
    quoteByEn: "Editorial Notes · Issue 07",
    quoteByVi: "Ghi Chép Biên Tập · Số 07",
    fn1En:
      "Folio separates calm reading surfaces (.folio-reading-surface) from tactile material plates (.folio-paper) across all 5 stocks.",
    fn1Vi:
      "Folio tách nền đọc yên tĩnh (.folio-reading-surface) khỏi bề mặt chất liệu (.folio-paper) trên cả 5 loại giấy.",
    fn1Source: "Folio Typesetting Manual, p. 12",
    fn2En:
      "Tiled 180×180 SVG fractalNoise paper grain avoids live viewport filters and keeps scrolling smooth.",
    fn2Vi:
      "Hạt giấy SVG fractalNoise 180×180 lặp tile tránh bộ lọc nặng toàn khung nhìn, giữ cuộn trang mượt.",
    fn2Source: "Paper Surface Engineering Note",
  },
  {
    slug: "vietnamese-diacritics",
    pageStart: "08",
    pageRange: "08–11",
    progressPct: 68,
    plateVariant: "type",
    plateLabelEn: "Plate II — Diacritic stack anatomy on Fraunces & Source Serif 4",
    plateLabelVi: "Bản in II — Giải phẫu tầng dấu tiếng Việt trên Fraunces & Source Serif 4",
    plateAriaEn: "Original two-color typography specimen plate showing Vietnamese letter Ế with ascender and baseline drafting rules",
    plateAriaVi: "Minh họa in hai màu giải phẫu chữ Ế tiếng Việt kèm thước đường chân chữ và vùng dấu thanh",
    sectionEn: "Typography · Bilingual Measure",
    sectionVi: "Nghệ Thuật Chữ · Nhịp Song Ngữ",
    headlineEn: "Stacked Diacritics & Serif Measure",
    headlineVi: "Tổ Hợp Dấu Tiếng Việt & Nhịp Chữ Serif",
    standfirstEn:
      "How ascender breathing room, open counters, and 1.80 leading let stacked Vietnamese marks read with classical calm beside Latin prose.",
    standfirstVi:
      "Khoảng thở phía trên chữ cái, nét mở và độ giãn dòng 1.80 giúp tổ hợp dấu xếp tầng tiếng Việt đọc lên thanh thản bên cạnh văn bản tiếng Anh.",
    tocNoteEn: "Vietnamese diacritics (ế, ắ, ộ, ử) & bilingual type scale",
    tocNoteVi: "Tổ hợp dấu xếp tầng (ế, ắ, ộ, ử) & thang cỡ chữ song ngữ",
    author: { name: "Lan Chi", roleEn: "Type Director", roleVi: "Giám Đốc Chữ" },
    locationEn: "Kyoto",
    locationVi: "Kyoto",
    date: "29 Dec 2026",
    readingTimeEn: "5 min read",
    readingTimeVi: "5 phút đọc",
    leadEn:
      "Vietnamese typesetting tests every serif family ruthlessly. Stacked marks such as ế, ắ, ộ, and ử demand generous ascender room, open counters, and line-height near 1.80 so adjacent lines never collide.",
    leadVi:
      "Tiếng Việt là phép thử khắt khe nhất của mọi bộ phông serif. Những tổ hợp dấu xếp tầng như ế, ắ, ộ, ử đòi hỏi khoảng không phía trên đủ thoáng và độ giãn dòng quanh 1.80 để các hàng chữ không bao giờ chạm nhau.",
    bodyEn:
      "Pairing Fraunces and Newsreader for display headlines with Source Serif 4 for long prose and Be Vietnam Pro for interface controls keeps bilingual editions balanced without slipping into cramped monospace captions.",
    bodyVi:
      "Kết hợp Fraunces và Newsreader cho tiêu đề lớn, Source Serif 4 cho văn bản dài và Be Vietnam Pro cho điều khiển giao diện giúp ấn bản song ngữ cân đối mà không sa vào chữ kỹ thuật nhỏ li ti.",
    quoteEn:
      "A bilingual type scale succeeds when Vietnamese diacritics read with the same stillness as Latin prose.",
    quoteVi:
      "Một bộ chữ song ngữ chỉ thành công khi dấu thanh tiếng Việt đọc lên thanh thản như chính văn bản gốc.",
    quoteByEn: "Type Specimen Desk · Kyoto",
    quoteByVi: "Ban Chữ & Giấy · Kyoto",
    fn1En:
      "Body measure stays within 60–68 characters with programmatic contrast verified across all 10 light/dark palettes.",
    fn1Vi:
      "Độ rộng dòng đọc giữ trong khoảng 60–68 ký tự với độ tương phản nền/chữ được đo tự động trên cả 10 bảng màu.",
    fn1Source: "Bilingual Type Ledger, 2026",
    fn2En:
      "All four typefaces (Fraunces, Newsreader, Source Serif 4, Be Vietnam Pro) ship full Vietnamese Unicode diacritics.",
    fn2Vi:
      "Cả 4 phông chữ đều hỗ trợ đầy đủ tổ hợp dấu tiếng Việt chuẩn Unicode.",
    fn2Source: "Foundry Specimen Sheet #08",
  },
  {
    slug: "prepress-proofing",
    pageStart: "12",
    pageRange: "12–15",
    progressPct: 100,
    plateVariant: "prepress",
    plateLabelEn: "Plate III — Trim crop marks, 3mm outer bleed & safe-area geometry",
    plateLabelVi: "Bản in III — Dấu cắt xén trim, tràn lề ngoài 3mm và vùng an toàn",
    plateAriaEn: "Original two-color prepress imposition plate showing trim box, corner crop marks, hatched outer bleed, and safe area",
    plateAriaVi: "Minh họa in hai màu mô tả khung cắt xén trim, 4 dấu cắt góc, vùng tràn lề bleed và khung an toàn safe area",
    sectionEn: "Prepress · Scoped @page Print",
    sectionVi: "Chế Bản · In Cô Lập @page",
    headlineEn: "Prepress Proofing in the Browser",
    headlineVi: "Duyệt Bản In & Cắt Xén Trên Trình Duyệt",
    standfirstEn:
      "Real paper ratios (A5, A4, Letter, Broadsheet), outer bleed separated cleanly from inner safe margins, and isolated @page browser proofs.",
    standfirstVi:
      "Tỉ lệ khổ giấy thực (A5, A4, Letter, Broadsheet), tách bạch vùng bleed ngoài mép cắt với safe area bên trong và in cô lập đúng tờ duyệt.",
    tocNoteEn: "A5–Broadsheet ratios · 0/3/6mm bleed · isolated @page PDF",
    tocNoteVi: "Khổ A5–Báo lớn · Bleed 0/3/6mm · In cô lập @page",
    author: { name: "Hải Đăng", roleEn: "Prepress Engineer", roleVi: "Kỹ Sư Chế Bản" },
    coAuthors: ["Minh Anh"],
    locationEn: "Saigon",
    locationVi: "Sài Gòn",
    date: "28 Dec 2026",
    readingTimeEn: "4 min read",
    readingTimeVi: "4 phút đọc",
    leadEn:
      "Most web print stylesheets accidentally dump navigation bars, sidebars, and trailing blank pages into the printer dialog. True prepress proofing isolates the proof sheet into a dedicated @page size matching paper trim plus outer bleed.",
    leadVi:
      "Hầu hết bảng kiểu in web vô tình kéo cả thanh điều hướng, cột phụ và trang trắng thừa vào hộp thoại in. Duyệt bản in chuẩn phải cô lập duy nhất tờ bông vào đúng khổ @page gồm kích thước cắt cộng thêm vùng tràn lề.",
    bodyEn:
      "Switch the press stock mid-article and open Press Proof below: only this active article enters the isolated print portal, preserving true millimeter aspect ratios and grayscale contrast checks while keeping the host web app untouched after print.",
    bodyVi:
      "Hãy thử đổi chất liệu giữa bài rồi mở tab Duyệt bản in phía dưới: duy nhất bài đang đọc đi vào portal in cô lập, giữ đúng tỉ lệ milimét và kiểm tra đen trắng, rồi dọn sạch hoàn toàn sau sự kiện afterprint.",
    quoteEn:
      "What leaves the print portal should be the manuscript alone—never the website chrome around it.",
    quoteVi:
      "Thứ đi ra khỏi bản in thử chỉ nên là chính bài viết—tuyệt đối không dính khung điều hướng của trang web.",
    quoteByEn: "Prepress Bench · Saigon",
    quoteByVi: "Xưởng Chế Bản · Sài Gòn",
    fn1En:
      "Outer bleed (0, 3, or 6mm) expands outside the trim crop marks while inner safe area (8mm) keeps type away from the guillotine.",
    fn1Vi:
      "Vùng bleed (0, 3 hoặc 6mm) mở rộng ra ngoài dấu cắt trim trong khi safe area (8mm) giữ chữ cách xa lưỡi dao xén.",
    fn1Source: "Folio PrintPreview Specification",
    fn2En:
      "Browser CSS @page produces RGB or grayscale proofs—never claiming CMYK ink separation or industrial PDF/X-4 output.",
    fn2Vi:
      "CSS @page trên trình duyệt xuất bản duyệt RGB hoặc đen trắng, không giả danh tách màu công nghiệp CMYK / PDF/X-4.",
    fn2Source: "Browser Print Scope Disclosure",
  },
];

const VALID_ARTICLES = new Set<ArticleSlug>([
  "paper-ink",
  "vietnamese-diacritics",
  "prepress-proofing",
]);
const VALID_VIEWS = new Set<ReadingView>(["spread", "proof", "cover"]);

function readArticleStateFromUrl(): { article: ArticleSlug; view: ReadingView } {
  if (typeof window === "undefined") {
    return { article: "paper-ink", view: "spread" };
  }
  const params = new URLSearchParams(window.location.search);
  const rawArticle = params.get("article") as ArticleSlug | null;
  const rawView = params.get("view") as ReadingView | null;
  return {
    article: rawArticle && VALID_ARTICLES.has(rawArticle) ? rawArticle : "paper-ink",
    view: rawView && VALID_VIEWS.has(rawView) ? rawView : "spread",
  };
}

function pushArticleUrl(article: ArticleSlug, view: ReadingView) {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  if (article === "paper-ink" && view === "spread") {
    url.searchParams.delete("article");
    url.searchParams.delete("view");
  } else {
    url.searchParams.set("article", article);
    if (view === "spread") {
      url.searchParams.delete("view");
    } else {
      url.searchParams.set("view", view);
    }
  }
  url.hash = "";
  const next = `${url.pathname}${url.search}`;
  const curr = `${window.location.pathname}${window.location.search}`;
  if (next !== curr) {
    window.history.pushState({ article, view }, "", next);
  }
}

const SWATCH_COLORS: Record<FolioTheme, string> = {
  risograph: "#FF48B0",
  broadsheet: "#141311",
  notebook: "#265F4B",
  blueprint: "#0A3666",
  zine: "#B81F17",
};

const STOCK_DESCRIPTIONS: Record<FolioTheme, { en: string; vi: string; spec: string }> = {
  risograph: {
    en: "Two-drum soy ink overprint & warm cotton",
    vi: "Mực đậu nành chồng lớp trên giấy cotton ấm",
    spec: "140gsm",
  },
  broadsheet: {
    en: "Double-rule newspaper columns & zero shadow",
    vi: "Cột báo kẻ đôi cổ điển, tuyệt đối không bóng đổ",
    spec: "90gsm",
  },
  notebook: {
    en: "Stitched red margin, 24px dot-grid & wash notes",
    vi: "Lề đỏ khâu chỉ, lưới chấm 24px & ghi chú lề",
    spec: "80gsm",
  },
  blueprint: {
    en: "Prussian cyanotype coordinates & mono drafting",
    vi: "Bản vẽ xanh Phổ, lưới tọa độ & chữ đơn cách",
    spec: "DWG 1:1",
  },
  zine: {
    en: "Recycled kraft photocopy & bold cut-paste ink",
    vi: "Giấy kraft tái chế, tương phản cao & nét cắt dán",
    spec: "160gsm",
  },
};

const ESSENTIAL_LINKS = [
  { slug: "button", en: "Button", vi: "Nút bấm" },
  { slug: "input", en: "Input", vi: "Ô nhập" },
  { slug: "dialog", en: "Dialog", vi: "Hộp thoại" },
  { slug: "article-header", en: "ArticleHeader", vi: "Đầu bài báo" },
  { slug: "byline", en: "Byline", vi: "Dòng tác giả" },
  { slug: "page-spread", en: "PageSpread", vi: "Trang đôi" },
  { slug: "footnote", en: "Footnote", vi: "Chú thích" },
  { slug: "print-preview", en: "PrintPreview", vi: "Duyệt bản in" },
] as const;

interface IssueReadingRoomProps {
  locale: Locale;
  article: IssueArticle;
  view: ReadingView;
  onSelectArticle: (slug: ArticleSlug, view?: ReadingView, scroll?: boolean) => void;
  onViewChange: (v: ReadingView) => void;
}

function IssueReadingRoom({
  locale,
  article,
  view,
  onSelectArticle,
  onViewChange,
}: IssueReadingRoomProps) {
  const isVi = locale === "vi";
  const { theme } = useFolio();

  const fn1Id = `${article.slug}-fn-1`;
  const fn2Id = `${article.slug}-fn-2`;
  const headline = isVi ? article.headlineVi : article.headlineEn;
  const standfirst = isVi ? article.standfirstVi : article.standfirstEn;
  const proseLead = isVi ? article.leadVi : article.leadEn;
  const proseBody = isVi ? article.bodyVi : article.bodyEn;
  const quoteText = isVi ? article.quoteVi : article.quoteEn;
  const quoteBy = isVi ? article.quoteByVi : article.quoteByEn;
  const fn1Text = isVi ? article.fn1Vi : article.fn1En;
  const fn2Text = isVi ? article.fn2Vi : article.fn2En;

  const footnoteEntries = [
    { id: fn1Id, number: 1, text: fn1Text, source: article.fn1Source },
    { id: fn2Id, number: 2, text: fn2Text, source: article.fn2Source },
  ];

  const renderSpreadByMaterial = () => {
    // BROADSHEET: Authentic 2-column double-ruled newspaper edition
    if (theme === "broadsheet") {
      return (
        <article
          data-folio-article-slug={article.slug}
          className="border-t-4 border-double border-b-2 border-[var(--folio-border)] py-6 space-y-6 bg-[var(--folio-surface)] px-5 sm:px-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--folio-border)] folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-muted)]">
            <span>{isVi ? "BÁO IN · ẤN BẢN CỘT ĐÔI" : "BROADSHEET EDITION · TWO-COLUMN PRESS"}</span>
            <span className="folio-num">p. {article.pageRange} · 90GSM NEWSPRINT</span>
          </div>

          <h3 className="folio-font-display text-2xl sm:text-3xl font-bold leading-tight text-[var(--folio-fg)]">
            {headline}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-0">
            <div className="md:col-span-7 md:pr-7 md:border-r md:border-[var(--folio-rule)] space-y-4">
              <p className="folio-drop-cap folio-font-serif text-[16px] leading-[1.82] text-[var(--folio-fg)]">
                {proseLead}
                <FootnoteRef id={fn1Id} number={1} preview={fn1Text} />
              </p>
              <p className="folio-font-serif text-[15px] leading-[1.82] text-[var(--folio-fg)]">
                {proseBody}
                <FootnoteRef id={fn2Id} number={2} preview={fn2Text} />
              </p>
            </div>
            <div className="md:col-span-5 md:pl-7 flex flex-col justify-between gap-6">
              <PullQuote className="my-0" quote={quoteText} attribution={quoteBy} />
              <FootnoteList
                title={isVi ? "Chú thích trang" : "Page Footnotes"}
                backLabel={isVi ? "Quay lại đoạn văn" : "Back to text"}
                entries={footnoteEntries}
              />
            </div>
          </div>
        </article>
      );
    }

    // NOTEBOOK: Field-journal stitched sheet with 24px dot-grid & live MarginNote
    if (theme === "notebook") {
      return (
        <article
          data-folio-article-slug={article.slug}
          className="folio-paper border border-[var(--folio-border)] border-l-4 border-l-[var(--folio-margin-red)] rounded-[var(--folio-radius)] p-5 sm:p-8 pl-7 sm:pl-14 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-dashed border-[var(--folio-rule)] folio-font-mono text-[11px] text-[var(--folio-muted)]">
            <span className="folio-highlight font-semibold text-[var(--folio-fg)]">
              {isVi ? "SỔ GHI CHÉP THỰC ĐỊA" : "FIELD JOURNAL SPREAD"}
            </span>
            <span className="folio-num">
              {article.date} · p. {article.pageRange}
            </span>
          </div>

          <MarginNoteContainer>
            <div className="space-y-4">
              <h3 className="folio-font-display text-2xl font-bold text-[var(--folio-fg)]">
                {headline}
              </h3>
              <p className="folio-font-serif text-[15px] leading-[1.82] text-[var(--folio-fg)]">
                {proseLead}
                <FootnoteRef id={fn1Id} number={1} preview={fn1Text} />
                <MarginNote number={1}>{fn1Text}</MarginNote>
              </p>
              <p className="folio-font-serif text-[15px] leading-[1.82] text-[var(--folio-fg)]">
                <span className="folio-highlight">{quoteText}</span> — {proseBody}
                <FootnoteRef id={fn2Id} number={2} preview={fn2Text} />
              </p>
              <FootnoteList
                title={isVi ? "Ghi chú cuối trang" : "Journal Notes"}
                backLabel={isVi ? "Quay lại đoạn văn" : "Back to text"}
                entries={footnoteEntries}
              />
            </div>
          </MarginNoteContainer>
        </article>
      );
    }

    // BLUEPRINT: Architectural drafting monograph inside BlueprintFrame
    if (theme === "blueprint") {
      return (
        <div
          data-folio-article-slug={article.slug}
          className="folio-paper p-3 sm:p-5 border border-[var(--folio-border)]"
        >
          <BlueprintFrame
            drawingNo={`DWG-${article.pageStart}`}
            title={headline}
            scale="1:1"
            revision="ISSUE 07"
            architect="FOLIO PRESS LAB"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-8 space-y-4">
                <p className="text-sm leading-[1.8] text-[var(--folio-fg)]">
                  {proseLead}
                  <FootnoteRef id={fn1Id} number={1} preview={fn1Text} />
                </p>
                <p className="text-sm leading-[1.8] text-[var(--folio-muted)]">
                  {proseBody}
                  <FootnoteRef id={fn2Id} number={2} preview={fn2Text} />
                </p>
                <FootnoteList
                  title={isVi ? "THAM CHIẾU KỸ THUẬT" : "TECHNICAL NOTES"}
                  backLabel={isVi ? "Quay lại" : "Back"}
                  entries={footnoteEntries}
                />
              </div>
              <aside className="md:col-span-4 border-t md:border-t-0 md:border-l border-dashed border-[var(--folio-rule)] pt-4 md:pt-0 md:pl-5 space-y-3 text-xs folio-font-mono">
                <div className="uppercase tracking-[0.12em] text-[var(--folio-accent)] font-semibold">
                  {isVi ? "THÔNG SỐ DÀN TRANG" : "LAYOUT SPEC"}
                </div>
                <dl className="space-y-2 m-0">
                  <div className="flex justify-between gap-2 border-b border-[var(--folio-rule)] pb-1">
                    <dt className="text-[var(--folio-muted)]">MEASURE</dt>
                    <dd className="m-0 text-[var(--folio-fg)]">64 CH</dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[var(--folio-rule)] pb-1">
                    <dt className="text-[var(--folio-muted)]">LEADING</dt>
                    <dd className="m-0 text-[var(--folio-fg)]">1.80</dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[var(--folio-rule)] pb-1">
                    <dt className="text-[var(--folio-muted)]">CORNER</dt>
                    <dd className="m-0 text-[var(--folio-fg)]">0 PX</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[var(--folio-muted)]">FOLIO</dt>
                    <dd className="m-0 text-[var(--folio-fg)]">P. {article.pageRange}</dd>
                  </div>
                </dl>
                <p className="text-[11px] leading-relaxed text-[var(--folio-muted)] pt-1">
                  “{quoteText}”
                </p>
              </aside>
            </div>
          </BlueprintFrame>
        </div>
      );
    }

    // ZINE: High-contrast DIY cut-paste spread with dashed fold gutter
    if (theme === "zine") {
      return (
        <article
          data-folio-article-slug={article.slug}
          className="border-2 border-[var(--folio-border)] bg-[var(--folio-surface)] grid grid-cols-1 md:grid-cols-12 min-w-0"
        >
          <div className="md:col-span-7 p-5 sm:p-7 space-y-4 border-b-2 md:border-b-0 md:border-r-2 border-dashed border-[var(--folio-border)]">
            <div className="inline-block bg-[var(--folio-fg)] text-[var(--folio-surface)] px-2.5 py-0.5 folio-font-mono text-[11px] font-bold uppercase tracking-[0.12em]">
              {isVi ? `ZINE SỐ 07 · TRANG ${article.pageRange}` : `DIY ZINE #07 · P. ${article.pageRange}`}
            </div>
            <h3 className="folio-font-display text-2xl sm:text-3xl font-extrabold uppercase leading-tight text-[var(--folio-fg)]">
              {headline}
            </h3>
            <p className="folio-font-serif text-[15px] leading-[1.78] text-[var(--folio-fg)]">
              {proseLead}
              <FootnoteRef id={fn1Id} number={1} preview={fn1Text} />
            </p>
            <p className="folio-font-serif text-[15px] leading-[1.78] text-[var(--folio-fg)]">
              {proseBody}
              <FootnoteRef id={fn2Id} number={2} preview={fn2Text} />
            </p>
          </div>
          <div className="md:col-span-5 p-5 sm:p-7 bg-[var(--folio-surface-alt)]/55 flex flex-col justify-between gap-6">
            <blockquote className="m-0 border-l-4 border-[var(--folio-accent)] pl-4 space-y-2">
              <p className="folio-font-display text-xl font-extrabold leading-snug text-[var(--folio-fg)]">
                “{quoteText}”
              </p>
              <footer className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
                — {quoteBy}
              </footer>
            </blockquote>
            <FootnoteList
              title={isVi ? "Chú thích ấn bản" : "Zine Footnotes"}
              backLabel={isVi ? "Quay lại" : "Back"}
              entries={footnoteEntries}
            />
          </div>
        </article>
      );
    }

    // RISOGRAPH (default): Open two-page magazine spread via PageSpread + Footnote + PullQuote
    const [versoP, rectoP] = article.pageRange.split("–");
    return (
      <PageSpread
        data-folio-article-slug={article.slug}
        versoHeader={isVi ? "TẠP CHÍ FOLIO · SỐ 07" : "FOLIO REVIEW · NO. 07"}
        rectoHeader={isVi ? article.sectionVi.toUpperCase() : article.sectionEn.toUpperCase()}
        versoPage={versoP}
        rectoPage={rectoP}
        verso={
          <div className="space-y-4">
            <h3 className="folio-font-display text-xl sm:text-2xl font-bold leading-snug text-[var(--folio-fg)]">
              {headline}
            </h3>
            <p className="folio-drop-cap folio-font-serif text-[15px] leading-[1.82] text-[var(--folio-fg)]">
              {proseLead}
              <FootnoteRef id={fn1Id} number={1} preview={fn1Text} />
            </p>
            <p className="folio-font-serif text-[15px] leading-[1.82] text-[var(--folio-fg)]">
              {proseBody}
              <FootnoteRef id={fn2Id} number={2} preview={fn2Text} />
            </p>
          </div>
        }
        recto={
          <div className="h-full flex flex-col justify-between gap-6">
            <PullQuote className="my-0" quote={quoteText} attribution={quoteBy} />
            <FootnoteList
              title={isVi ? "Chú thích" : "Footnotes"}
              backLabel={isVi ? "Quay lại đoạn văn" : "Back to text"}
              entries={footnoteEntries}
            />
          </div>
        }
      />
    );
  };

  return (
    <section
      id="reading-room"
      aria-labelledby="reading-room-heading"
      className="scroll-mt-28 pt-8 sm:pt-10 border-t border-[var(--folio-border)] space-y-5"
    >
      {/* Clean Editorial Reader Bar */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            {isVi
              ? `PHÒNG ĐỌC · ĐANG ĐỌC TRANG ${article.pageRange}`
              : `READING ROOM · NOW READING P. ${article.pageRange}`}
          </span>
          <h2
            id="reading-room-heading"
            className="folio-font-display text-2xl sm:text-3xl font-bold text-[var(--folio-fg)] leading-tight"
          >
            {headline}
          </h2>
        </div>

        <SegmentedControl<ReadingView>
          size="sm"
          value={view}
          onValueChange={onViewChange}
          ariaLabel={isVi ? "Chế độ đọc ấn phẩm" : "Edition reading mode"}
          options={[
            { value: "spread", label: isVi ? "Trang đôi" : "Open Spread" },
            { value: "proof", label: isVi ? "Duyệt bản in" : "Press Proof" },
            { value: "cover", label: isVi ? "Bìa số" : "Issue Cover" },
          ]}
        />
      </div>

      {/* Article Pagination & ReadingProgress */}
      {view === "spread" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-1">
            <div
              role="group"
              aria-label={isVi ? "Chuyển bài trong số 07" : "Switch article in Issue 07"}
              className="flex flex-wrap items-center gap-x-4 gap-y-1.5"
            >
              {ISSUE_ARTICLES.map((entry) => {
                const selected = entry.slug === article.slug;
                return (
                  <button
                    key={entry.slug}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onSelectArticle(entry.slug, "spread", false)}
                    className={`folio-focus folio-touch-target text-xs sm:text-sm py-1 cursor-pointer bg-transparent border-0 border-b-2 transition-colors ${
                      selected
                        ? "border-[var(--folio-accent)] text-[var(--folio-fg)] font-semibold"
                        : "border-transparent text-[var(--folio-muted)] hover:text-[var(--folio-fg)]"
                    }`}
                  >
                    <span className="folio-font-mono folio-num text-[11px] mr-1.5 opacity-75">
                      p.{entry.pageStart}
                    </span>
                    {isVi ? entry.headlineVi : entry.headlineEn}
                  </button>
                );
              })}
            </div>

            <span className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
              {isVi ? "Phím Enter mở [1]/[2], ↓ nhảy xuống, ↩ về đoạn" : "Enter opens [1]/[2], ↓ jumps to note, ↩ returns"}
            </span>
          </div>

          <ReadingProgress
            value={article.progressPct}
            totalPages={16}
            chapter={headline}
            label={isVi ? "Tiến độ đọc" : "Reading progress"}
          />

          {renderSpreadByMaterial()}
        </div>
      )}

      {view === "proof" && (
        <PrintPreview
          key={article.slug}
          title={
            isVi
              ? `Bản Duyệt In · ${article.headlineVi}`
              : `Press Proof · ${article.headlineEn}`
          }
          defaultPaperSize="A4"
          bleedMm={3}
          safeAreaMm={8}
          printLabel={isVi ? "In bản thử" : "Print proof"}
          browserNote={
            isVi
              ? "Bản in thử CSS @page trên trình duyệt (RGB / đen trắng), chỉ in duy nhất bài đang mở. Chọn Lề: Không và bật Đồ họa nền trong hộp thoại in; không phải tách màu CMYK / PDF/X-4."
              : undefined
          }
        >
          <div className="space-y-4">
            <ArticleHeader
              as="h2"
              section={isVi ? article.sectionVi : article.sectionEn}
              issue={`ISSUE 07 · P. ${article.pageRange}`}
              headline={headline}
              standfirst={standfirst}
              author={{
                name: article.author.name,
                role: isVi ? article.author.roleVi : article.author.roleEn,
              }}
              coAuthors={article.coAuthors}
              location={isVi ? article.locationVi : article.locationEn}
              date={article.date}
            />
            <p className="folio-font-serif text-sm leading-relaxed text-[var(--folio-fg)] m-0">
              {proseLead}
            </p>
            <p className="folio-font-serif text-xs leading-relaxed text-[var(--folio-muted)] m-0">
              {proseBody}
            </p>
          </div>
        </PrintPreview>
      )}

      {view === "cover" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <IssueCover
            publication={isVi ? "TẠP CHÍ FOLIO" : "FOLIO REVIEW"}
            issueNumber="NO. 07"
            date={isVi ? "ĐÔNG 2026" : "WINTER 2026"}
            title={headline}
            subtitle={standfirst}
            coverLines={ISSUE_ARTICLES.map((a) =>
              isVi ? `Tr. ${a.pageStart} · ${a.headlineVi}` : `p. ${a.pageStart} · ${a.headlineEn}`,
            )}
            price="$18"
            issn="ISSN 2026-07"
            artwork={<EditorialPrintPlate variant={article.plateVariant} compact />}
          />
          <IssueCover
            publication={isVi ? "LƯU TRỮ CHẾ BẢN" : "PREPRESS ARCHIVE"}
            issueNumber="NO. 06"
            date={isVi ? "THU 2026" : "AUTUMN 2026"}
            title={isVi ? "Kỹ Thuật Lưới & Bản Vẽ Phổ" : "Drafting Grids & Prussian Ink"}
            subtitle={
              isVi
                ? "Bố cục 0px bo góc, lưới tọa độ hai tầng và dấu cắt xén chuẩn bản duyệt."
                : "Zero-radius drafting precision, two-tier coordinate grids, and browser print proofing."
            }
            coverLines={
              isVi
                ? [
                    "PrintPreview cô lập in @page đúng tỉ lệ mm",
                    "Vùng bleed ngoài mép cắt & safe area bên trong",
                    "Hệ phông IBM Plex Mono sắc nét",
                  ]
                : [
                    "Scoped @page PrintPreview with true mm ratios",
                    "Outer bleed vs. inner safe-area verification",
                    "Crisp IBM Plex Mono technical typesetting",
                  ]
            }
            price="OPEN"
            issn="MIT LICENSE"
          />
        </div>
      )}
    </section>
  );
}

function EditorialProductionDesk({
  locale,
  onOpenSlug,
}: {
  locale: Locale;
  onOpenSlug: (slug: string) => void;
}) {
  const isVi = locale === "vi";
  const [stage, setStage] = React.useState<"draft" | "proofing" | "press">("proofing");
  const [issueTitle, setIssueTitle] = React.useState(
    isVi ? "Số 07 — Giấy Giữ Mực & Chữ Việt Serif" : "Issue 07 — Paper That Remembers Ink",
  );
  const [copies, setCopies] = React.useState(250);
  const [rating, setRating] = React.useState(4.5);
  const [checkedIds, setCheckedIds] = React.useState<string[]>([]);
  const [actionMsg, setActionMsg] = React.useState("");

  const proofRows = [
    { id: "r1", title: isVi ? "Bản minh họa hai màu (Plate I)" : "Two-color lead plate (Plate I)" },
    { id: "r2", title: isVi ? "Trang đôi chữ Việt Source Serif 4" : "Vietnamese serif feature spread" },
    { id: "r3", title: isVi ? "Bản duyệt cắt xén A4 + 3mm bleed" : "A4 press proof with 3mm bleed" },
  ];

  const toggleRow = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
    setActionMsg("");
  };

  const tag = isVi ? "vi-VN" : "en-US";
  const usd = new Intl.NumberFormat(tag, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
  const runEstimate = Math.round(35 + copies * 2.8);

  return (
    <section
      id="production-desk"
      aria-labelledby="production-desk-heading"
      className="pt-8 sm:pt-10 border-t border-[var(--folio-border)] space-y-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            {isVi ? "BÀN BIÊN TẬP · ĐIỀU KHIỂN THỰC" : "PRODUCTION DESK · LIVE CONTROLS"}
          </span>
          <h2
            id="production-desk-heading"
            className="folio-font-display text-2xl sm:text-3xl font-bold text-[var(--folio-fg)] leading-tight"
          >
            {isVi ? "Tòa soạn tương tác ghép từ thành phần Folio" : "Editorial controls built for real workflows"}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs folio-font-mono">
          {ESSENTIAL_LINKS.slice(0, 5).map((entry) => (
            <a
              key={entry.slug}
              href={hrefForPath(`/docs/${entry.slug}`)}
              onClick={(e) => {
                if (isModifiedClick(e)) return;
                e.preventDefault();
                onOpenSlug(entry.slug);
              }}
              className="folio-focus text-[var(--folio-muted)] hover:text-[var(--folio-accent)] underline underline-offset-4"
            >
              {isVi ? entry.vi : entry.en}
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-b border-[var(--folio-rule)] py-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0">
        <div className="lg:col-span-7 lg:pr-8 lg:border-r lg:border-[var(--folio-rule)] min-w-0 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SegmentedControl
              size="sm"
              value={stage}
              onValueChange={setStage}
              ariaLabel={isVi ? "Giai đoạn chế bản" : "Edition stage"}
              options={[
                { value: "draft", label: isVi ? "Bản thảo" : "Draft" },
                { value: "proofing", label: isVi ? "Hiệu đính" : "Proofing" },
                { value: "press", label: isVi ? "Lên máy" : "On Press" },
              ]}
            />
            <InkStatusDot
              status={stage === "draft" ? "draft" : stage === "proofing" ? "proofing" : "approved"}
              label={
                stage === "draft"
                  ? isVi
                    ? "Đang soạn thảo"
                    : "Drafting"
                  : stage === "proofing"
                    ? isVi
                      ? "Đang hiệu đính"
                      : "Proofing"
                    : isVi
                      ? "Sẵn sàng in"
                      : "Ready for press"
              }
            />
          </div>

          <div className="space-y-1">
            <span className="block folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
              {isVi ? "Tiêu đề số báo (nhấn để sửa trực tiếp)" : "Issue headline (click to edit inline)"}
            </span>
            <InlineEdit
              as="h3"
              value={issueTitle}
              label={isVi ? "Tiêu đề số báo" : "Issue headline"}
              editHint={isVi ? "Sửa" : "Edit"}
              saveLabel={isVi ? "Lưu" : "Save"}
              cancelLabel={isVi ? "Hủy" : "Cancel"}
              onSave={setIssueTitle}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-5 py-4 border-y border-[var(--folio-rule)]">
            <div className="space-y-1.5">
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
                ]}
              />
            </div>

            <div className="space-y-1.5">
              <span className="block folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
                {isVi ? "Đánh giá bản in thử" : "Proof quality"}
              </span>
              <EditorialRating
                value={rating}
                onValueChange={setRating}
                allowHalf
                glyph="seal"
                label={isVi ? "Đánh giá bản in thử" : "Proof quality"}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <EditionStepper
              value={copies}
              min={50}
              max={1000}
              step={25}
              unit={isVi ? "bản" : "copies"}
              label={isVi ? "Số lượng ấn bản" : "Edition print run"}
              decrementLabel={isVi ? "Giảm số bản" : "Decrease copies"}
              incrementLabel={isVi ? "Tăng số bản" : "Increase copies"}
              onValueChange={setCopies}
            />
            <div className="text-right folio-num">
              <div className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
                {isVi ? "Ước tính xưởng in" : "Press estimate"}
              </div>
              <div className="folio-font-display text-2xl font-bold text-[var(--folio-accent)]">
                {usd.format(runEstimate)}
              </div>
            </div>
          </div>

          <MarginCallout variant="editorial" kicker={isVi ? "HIỆU ĐÍNH" : "PREPRESS"}>
            {isVi
              ? "Đánh dấu các tờ duyệt bên phải để mở thanh thao tác nhanh FloatingActionBar ở cạnh dưới."
              : "Tick proof sheets on the right to summon the FloatingActionBar bulk action strip."}
          </MarginCallout>
        </div>

        <div className="lg:col-span-5 lg:pl-8 min-w-0 space-y-5">
          <InkSparkline
            label={isVi ? "Sản lượng ấn bản 7 ngày" : "7-day press sheets"}
            unit={isVi ? "tờ" : "sheets"}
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

          <div className="space-y-3 pt-4 border-t border-[var(--folio-rule)]">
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

          <div className="pt-4 border-t border-[var(--folio-rule)] space-y-2">
            <span className="block folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
              {isVi ? "Danh sách tờ duyệt in" : "Proof approval checklist"}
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
              <p role="status" className="folio-font-mono text-xs text-[var(--folio-success)] pt-1">
                ✓ {actionMsg}
              </p>
            )}
          </div>
        </div>
      </div>

      <FloatingActionBar
        open={checkedIds.length > 0}
        count={checkedIds.length}
        position="fixed"
        onClear={() => setCheckedIds([])}
        clearLabel={isVi ? "Bỏ chọn" : "Clear"}
        countLabel={(n) => (isVi ? `Đã chọn ${n} tờ` : `${n} sheets selected`)}
        actions={[
          {
            id: "pdf",
            label: isVi ? "Đánh dấu sẵn sàng" : "Stage proofs",
            onSelect: () => {
              setActionMsg(
                isVi
                  ? `Đã đưa ${checkedIds.length} tờ vào khay duyệt.`
                  : `Staged ${checkedIds.length} proof sheets.`,
              );
              setCheckedIds([]);
            },
          },
          {
            id: "approve",
            label: isVi ? "Duyệt lên máy" : "Approve for press",
            variant: "accent",
            onSelect: () => {
              setActionMsg(
                isVi
                  ? `Đã duyệt ${checkedIds.length} tờ in.`
                  : `Approved ${checkedIds.length} sheets for press.`,
              );
              setCheckedIds([]);
            },
          },
        ]}
      />
    </section>
  );
}

export function HomePage({
  locale,
  onNavigate,
}: {
  locale: Locale;
  onNavigate: (route: RouteId, slug?: string) => void;
}) {
  const c = COPY[locale];
  const isVi = locale === "vi";
  const { theme, setTheme, playSound } = useFolio();
  const breakdown = React.useMemo(() => getCatalogBreakdown(SHOWCASE_ITEMS), []);

  const initialUrlState = React.useMemo(() => readArticleStateFromUrl(), []);
  const [articleSlug, setArticleSlug] = React.useState<ArticleSlug>(initialUrlState.article);
  const [readingView, setReadingView] = React.useState<ReadingView>(initialUrlState.view);
  const [quickQuery, setQuickQuery] = React.useState("");

  // Sync with browser Back / Forward navigation
  React.useEffect(() => {
    const onPopState = () => {
      const next = readArticleStateFromUrl();
      setArticleSlug(next.article);
      setReadingView(next.view);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const activeArticle =
    ISSUE_ARTICLES.find((a) => a.slug === articleSlug) ?? ISSUE_ARTICLES[0];

  const quickResults = React.useMemo(() => {
    if (!quickQuery.trim()) return [];
    return rankCatalogItems(SHOWCASE_ITEMS, quickQuery, locale).slice(0, 4);
  }, [quickQuery, locale]);

  const copyLabel = isVi ? "Sao chép" : "Copy";
  const copiedLabel = isVi ? "Đã chép ✓" : "Copied ✓";
  const wrapLabel = isVi ? "Xuống dòng" : "Wrap";

  const scrollToReadingRoom = () => {
    const el = document.getElementById("reading-room");
    if (el) {
      const reduceMotion =
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
  };

  const selectArticle = (
    nextSlug: ArticleSlug,
    nextView: ReadingView = "spread",
    shouldScroll = false,
  ) => {
    setArticleSlug(nextSlug);
    setReadingView(nextView);
    pushArticleUrl(nextSlug, nextView);
    playSound("page-turn", 0.25);
    if (shouldScroll) {
      window.requestAnimationFrame(scrollToReadingRoom);
    }
  };

  const handleViewChange = (nextView: ReadingView) => {
    setReadingView(nextView);
    pushArticleUrl(articleSlug, nextView);
    playSound("ink-click", 0.2);
  };

  const applyStock = (next: FolioTheme) => {
    setTheme(next);
    playSound("page-turn", 0.25);
  };

  const openSlug = (slug: string) => {
    playSound("page-turn", 0.2);
    onNavigate("doc-detail", slug);
  };

  return (
    <div className="space-y-10 sm:space-y-14 min-w-0">
      {/* ====================================================================
          FRONT PAGE — AUTHENTIC LITERARY PERIODICAL COVER & ASYMMETRIC GRID
         ==================================================================== */}
      <section aria-label={c.publicationName} className="space-y-3.5 sm:space-y-5">
        {/* Publication Masthead */}
        <div className="border-t-2 border-b border-[var(--folio-border)] py-2 sm:py-2.5">
          <div className="flex items-baseline justify-between gap-3">
            <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold whitespace-nowrap">
              {c.editionNumber}
            </span>
            <span
              className={`hidden sm:inline whitespace-nowrap folio-font-display text-2xl md:text-[1.75rem] font-bold tracking-[0.06em] text-[var(--folio-fg)] ${
                theme === "blueprint" ? "uppercase tracking-[0.14em] text-xl" : ""
              }`}
            >
              {c.publicationName}
            </span>
            <span className="folio-font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--folio-muted)] whitespace-nowrap">
              <span className="sm:hidden">{c.publicationName}</span>
              <span className="hidden lg:inline">{c.editionLocation}</span>
              <span className="hidden sm:inline lg:hidden">
                {isVi ? "5 CHẤT LIỆU IN" : "5 PRESS STOCKS"}
              </span>
            </span>
          </div>
        </div>

        {/* Asymmetric Broadsheet / Periodical Front-Page Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-0 items-start">
          {/* LEFT LEAD FEATURE (Cols 1–8) — dynamically reflects the open article from TOC/URL */}
          <div className="lg:col-span-8 lg:pr-8 min-w-0 space-y-4">
            <EditorialPrintPlate
              variant={activeArticle.plateVariant}
              plateLabel={isVi ? activeArticle.plateLabelVi : activeArticle.plateLabelEn}
              ariaLabel={isVi ? activeArticle.plateAriaVi : activeArticle.plateAriaEn}
            />

            <ArticleHeader
              as="h1"
              section={isVi ? activeArticle.sectionVi : activeArticle.sectionEn}
              issue={
                isVi
                  ? `TRANG ${activeArticle.pageStart}`
                  : `PAGE ${activeArticle.pageStart}`
              }
              headline={isVi ? activeArticle.headlineVi : activeArticle.headlineEn}
              standfirst={isVi ? activeArticle.standfirstVi : activeArticle.standfirstEn}
              author={{
                name: activeArticle.author.name,
                role: isVi ? activeArticle.author.roleVi : activeArticle.author.roleEn,
              }}
              coAuthors={activeArticle.coAuthors}
              location={isVi ? activeArticle.locationVi : activeArticle.locationEn}
              date={activeArticle.date}
              readingTime={isVi ? activeArticle.readingTimeVi : activeArticle.readingTimeEn}
              className="border-b-0 pb-0 pt-1 space-y-2.5 sm:space-y-3"
            />

            <div className="pt-0.5 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <Button
                size="md"
                onClick={() => {
                  if (readingView !== "spread") handleViewChange("spread");
                  scrollToReadingRoom();
                }}
              >
                {c.readEssay} <ArrowRightIcon size={15} />
              </Button>
              <Button
                size="md"
                variant="outline"
                onClick={() => {
                  playSound("page-turn", 0.2);
                  onNavigate("components");
                }}
              >
                {c.ctaCatalog}
              </Button>
              <a
                href={hrefForPath("/docs")}
                onClick={(e) => {
                  if (isModifiedClick(e)) return;
                  e.preventDefault();
                  playSound("ink-click", 0.18);
                  onNavigate("docs");
                }}
                className="folio-focus folio-touch-target px-1.5 py-1 text-sm font-medium text-[var(--folio-muted)] hover:text-[var(--folio-accent)] underline underline-offset-4"
              >
                {c.ctaDocs}
              </a>
            </div>
          </div>

          {/* RIGHT EDITORIAL RAIL (Cols 9–12, separated by crisp hairline rule) */}
          <aside className="lg:col-span-4 lg:pl-8 lg:border-l lg:border-[var(--folio-rule)] min-w-0 space-y-5">
            {/* 1. Interactive Issue Table of Contents (real multi-article switch + deep-link + Back) */}
            <div className="space-y-2">
              <div className="flex items-baseline justify-between border-b border-[var(--folio-border)] pb-1">
                <h2 className="folio-font-mono text-[11px] uppercase tracking-[0.14em] font-semibold text-[var(--folio-fg)]">
                  {c.tocTitle}
                </h2>
                <span className="folio-font-mono text-[11px] text-[var(--folio-muted)] folio-num">
                  04–16
                </span>
              </div>

              <ol className="divide-y divide-[var(--folio-rule)] list-none p-0 m-0">
                {ISSUE_ARTICLES.map((entry) => {
                  const isCurrent =
                    entry.slug === activeArticle.slug && readingView !== "cover";
                  const targetView: ReadingView =
                    entry.slug === "prepress-proofing" ? "proof" : "spread";
                  return (
                    <li key={entry.slug} className="py-2 first:pt-1">
                      <button
                        type="button"
                        onClick={() => selectArticle(entry.slug, targetView, false)}
                        aria-current={isCurrent ? "true" : undefined}
                        className="folio-focus group w-full text-left flex items-baseline gap-3 bg-transparent border-0 p-0 cursor-pointer"
                      >
                        <span
                          className={`folio-font-mono folio-num text-xs shrink-0 ${
                            isCurrent
                              ? "text-[var(--folio-accent)] font-bold"
                              : "text-[var(--folio-muted)]"
                          }`}
                        >
                          {entry.pageStart}
                        </span>
                        <span className="min-w-0 flex-1 space-y-0.5">
                          <span className="flex items-baseline justify-between gap-2">
                            <span
                              className={`folio-font-display text-base font-bold leading-snug transition-colors ${
                                isCurrent
                                  ? "text-[var(--folio-accent)]"
                                  : "text-[var(--folio-fg)] group-hover:text-[var(--folio-accent)]"
                              }`}
                            >
                              {isVi ? entry.headlineVi : entry.headlineEn}
                            </span>
                            {isCurrent && (
                              <span className="folio-font-mono text-[10px] uppercase tracking-wider text-[var(--folio-accent)] shrink-0">
                                {isVi ? "Đang đọc" : "Reading"}
                              </span>
                            )}
                          </span>
                          <span className="block text-xs text-[var(--folio-muted)] leading-snug">
                            {isVi ? entry.tocNoteVi : entry.tocNoteEn}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}

                {/* Page 16: Collectible Covers & Archive */}
                <li className="py-2">
                  <button
                    type="button"
                    onClick={() => selectArticle(activeArticle.slug, "cover", true)}
                    aria-current={readingView === "cover" ? "true" : undefined}
                    className="folio-focus group w-full text-left flex items-baseline gap-3 bg-transparent border-0 p-0 cursor-pointer"
                  >
                    <span
                      className={`folio-font-mono folio-num text-xs shrink-0 ${
                        readingView === "cover"
                          ? "text-[var(--folio-accent)] font-bold"
                          : "text-[var(--folio-muted)]"
                      }`}
                    >
                      16
                    </span>
                    <span className="min-w-0 flex-1 space-y-0.5">
                      <span
                        className={`block folio-font-display text-base font-bold leading-snug transition-colors ${
                          readingView === "cover"
                            ? "text-[var(--folio-accent)]"
                            : "text-[var(--folio-fg)] group-hover:text-[var(--folio-accent)]"
                        }`}
                      >
                        {isVi ? "Bìa Ấn Phẩm & Kho Lưu Trữ" : "Collectible Covers & Archive"}
                      </span>
                      <span className="block text-xs text-[var(--folio-muted)] leading-snug">
                        {isVi ? "Bìa số minh họa in hai màu" : "Two-color edition covers"}
                      </span>
                    </span>
                  </button>
                </li>
              </ol>
            </div>

            {/* 2. Live Press Stock Index — Desktop lg+ only (avoids duplicating Navbar stock picker on narrow mobile/tablet) */}
            <div className="hidden lg:block space-y-2.5 pt-2 border-t border-[var(--folio-rule)]">
              <div className="space-y-0.5">
                <h2 className="folio-font-mono text-[11px] uppercase tracking-[0.14em] font-semibold text-[var(--folio-fg)]">
                  {c.pressStocksTitle}
                </h2>
                <p className="text-xs text-[var(--folio-muted)] m-0">{c.pressStocksHint}</p>
              </div>

              <div
                role="group"
                aria-label={c.pressStocksTitle}
                className="divide-y divide-[var(--folio-rule)] border-t border-b border-[var(--folio-rule)]"
              >
                {FOLIO_THEMES.map((item) => {
                  const active = theme === item.id;
                  const meta = STOCK_DESCRIPTIONS[item.id];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => applyStock(item.id)}
                      className={`folio-focus w-full py-2 px-1.5 text-left flex items-start justify-between gap-2.5 cursor-pointer border-0 transition-colors ${
                        active
                          ? "bg-[var(--folio-surface-alt)]/80 text-[var(--folio-fg)]"
                          : "bg-transparent text-[var(--folio-fg)] hover:bg-[var(--folio-surface-alt)]/40"
                      }`}
                    >
                      <span className="flex items-start gap-2 min-w-0">
                        <span
                          aria-hidden="true"
                          className={`mt-1 inline-block h-2.5 w-2.5 shrink-0 ${
                            item.id === "blueprint" || item.id === "broadsheet"
                              ? "rounded-none"
                              : "rounded-full"
                          } border border-[var(--folio-muted)]/60`}
                          style={{ backgroundColor: SWATCH_COLORS[item.id] }}
                        />
                        <span className="min-w-0">
                          <span className="block text-xs font-semibold leading-tight">
                            {isVi ? item.nameVi : item.name}
                          </span>
                          <span className="block text-[11px] text-[var(--folio-muted)] leading-snug mt-0.5">
                            {isVi ? meta.vi : meta.en}
                          </span>
                        </span>
                      </span>
                      <span
                        className={`folio-font-mono text-[11px] shrink-0 folio-num ${
                          active ? "text-[var(--folio-accent)] font-bold" : "text-[var(--folio-muted)]"
                        }`}
                      >
                        {active ? "✓" : meta.spec}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Quiet Component Index Search */}
            <div className="space-y-2 pt-1">
              <label
                htmlFor="folio-front-search"
                className="block folio-font-mono text-[11px] uppercase tracking-[0.14em] font-semibold text-[var(--folio-fg)]"
              >
                {c.quickFindLabel}
              </label>
              <input
                id="folio-front-search"
                type="search"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && quickResults.length > 0) {
                    openSlug(quickResults[0].slug);
                  }
                }}
                placeholder={c.quickFindPlaceholder}
                className="folio-input folio-focus w-full h-9 px-2.5 text-sm bg-[var(--folio-surface)] text-[var(--folio-fg)] border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] placeholder:text-[var(--folio-muted)]"
              />
              {quickResults.length > 0 ? (
                <ul className="divide-y divide-[var(--folio-rule)] border border-[var(--folio-rule)] bg-[var(--folio-surface)] list-none p-0 m-0">
                  {quickResults.map((hit) => (
                    <li key={hit.slug}>
                      <a
                        href={hrefForPath(`/docs/${hit.slug}`)}
                        onClick={(e) => {
                          if (isModifiedClick(e)) return;
                          e.preventDefault();
                          openSlug(hit.slug);
                        }}
                        className="folio-focus flex items-center justify-between gap-2 px-2.5 py-2 text-xs text-[var(--folio-fg)] hover:bg-[var(--folio-surface-alt)] no-underline"
                      >
                        <span className="font-medium truncate">
                          {isVi ? hit.titleVi : hit.title}
                        </span>
                        <span className="folio-font-mono text-[11px] text-[var(--folio-accent)] shrink-0">
                          {hit.slug} →
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex flex-wrap gap-x-2.5 gap-y-1 text-[11px] folio-font-mono text-[var(--folio-muted)]">
                  {ESSENTIAL_LINKS.slice(0, 4).map((entry) => (
                    <a
                      key={entry.slug}
                      href={hrefForPath(`/docs/${entry.slug}`)}
                      onClick={(e) => {
                        if (isModifiedClick(e)) return;
                        e.preventDefault();
                        openSlug(entry.slug);
                      }}
                      className="folio-focus hover:text-[var(--folio-accent)] underline underline-offset-2"
                    >
                      {entry.slug}
                    </a>
                  ))}
                  <a
                    href={hrefForPath("/components")}
                    onClick={(e) => {
                      if (isModifiedClick(e)) return;
                      e.preventDefault();
                      onNavigate("components");
                    }}
                    className="folio-focus text-[var(--folio-accent)] font-semibold hover:underline"
                  >
                    {isVi ? "Tất cả →" : "All →"}
                  </a>
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>

      {/* ====================================================================
          LIVE READING ROOM (Open Spread · Press Proof · Issue Cover)
         ==================================================================== */}
      <IssueReadingRoom
        locale={locale}
        article={activeArticle}
        view={readingView}
        onSelectArticle={selectArticle}
        onViewChange={handleViewChange}
      />

      {/* ====================================================================
          PRODUCTION DESK (Real Interactive Folio Controls)
         ==================================================================== */}
      <EditorialProductionDesk locale={locale} onOpenSlug={openSlug} />

      {/* ====================================================================
          DEVELOPER COLOPHON (Commands, Real Taxonomy Counts & Registry)
         ==================================================================== */}
      <section
        id="colophon"
        aria-labelledby="colophon-heading"
        className="pt-8 sm:pt-10 border-t-2 border-[var(--folio-border)] space-y-6"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
              {isVi ? "COLOPHON · PHÁT HÀNH & CÀI ĐẶT" : "COLOPHON · REGISTRY & INSTALL"}
            </span>
            <h2
              id="colophon-heading"
              className="folio-font-display text-2xl sm:text-3xl font-bold text-[var(--folio-fg)]"
            >
              {c.colophonTitle}
            </h2>
            <p className="text-sm text-[var(--folio-muted)] leading-relaxed">
              {c.colophonSubtitle}
            </p>
          </div>

          <div className="folio-font-mono folio-num text-xs text-[var(--folio-muted)]">
            {isVi
              ? `${breakdown.total} mục registry (${breakdown.ui} UI · ${breakdown.blocks} khối · ${breakdown.studiosTemplates} xưởng/mẫu · ${breakdown.foundation} nền tảng) · ${FOLIO_ICON_NAMES.length} biểu tượng`
              : `${breakdown.total} registry items (${breakdown.ui} UI · ${breakdown.blocks} blocks · ${breakdown.studiosTemplates} studios/templates · ${breakdown.foundation} foundation) · ${FOLIO_ICON_NAMES.length} icons`}
          </div>
        </div>

        <EditorialGrid columns={3} divided>
          <EditorialColumn className="space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="folio-font-display text-lg font-bold">
                {isVi ? "1. shadcn Registry" : "1. shadcn Registry"}
              </h3>
              <span className="folio-font-mono text-[11px] uppercase text-[var(--folio-accent)] font-semibold">
                {isVi ? "Khuyên dùng" : "Primary"}
              </span>
            </div>
            <CopyField
              compact
              prefix="$"
              label={isVi ? "Cài provider & đầu bài" : "Add provider & article header"}
              value="npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/folio-provider.json"
              copyLabel={isVi ? "Chép" : "Copy"}
              copiedLabel={isVi ? "Đã chép" : "Copied"}
            />
            <CodeBlock
              filename="shadcn-add.sh"
              defaultWrap
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
              wrapLabel={wrapLabel}
              code={`npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/article-header.json\nnpx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/page-spread.json`}
            />
          </EditorialColumn>

          <EditorialColumn className="space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="folio-font-display text-lg font-bold">
                {isVi ? "2. Gói Scope & CLI" : "2. Scoped Package & CLI"}
              </h3>
              <span className="folio-font-mono text-[11px] uppercase text-[var(--folio-muted)]">
                GitHub / Tarball
              </span>
            </div>
            <CodeBlock
              filename="scoped-package.tsx"
              defaultWrap
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
              wrapLabel={wrapLabel}
              code={`import { FolioProvider, ArticleHeader, PageSpread } from "@trungtien-org/folio-ui";\nimport "@trungtien-org/folio-ui/styles.css";`}
            />
          </EditorialColumn>

          <EditorialColumn className="space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="folio-font-display text-lg font-bold">
                {isVi ? "3. Máy Chủ stdio MCP" : "3. Standalone stdio MCP"}
              </h3>
              <span className="folio-font-mono text-[11px] uppercase text-[var(--folio-muted)]">
                8 tools · 8 skills
              </span>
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
