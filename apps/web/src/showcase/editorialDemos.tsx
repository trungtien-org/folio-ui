import * as React from "react";
import {
  ArticleHeader,
  Byline,
  FootnoteList,
  FootnoteRef,
  IssueCover,
  PageSpread,
  PrintPreview,
  PullQuote,
  ReadingProgress,
  RisographDuotoneCanvas,
} from "@trungtien-org/folio-ui";
import type { ShowcaseEntry } from "./types";

function ReadingProgressDemo({ isVi }: { isVi: boolean }) {
  const [pct, setPct] = React.useState(62);
  return (
    <div className="space-y-3">
      <ReadingProgress
        value={pct}
        totalPages={12}
        chapter={isVi ? "Chương III · Giấy & Mực" : "Chapter III · Stock & Ink"}
        label={isVi ? "Tiến độ đọc" : "Reading progress"}
      />
      <div className="flex flex-wrap items-center gap-2">
        {[15, 42, 62, 100].map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setPct(v)}
            className={`folio-focus folio-font-mono folio-num text-[11px] px-2 py-1 border rounded-[var(--folio-radius-inner)] cursor-pointer ${
              pct === v
                ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                : "bg-[var(--folio-surface)] text-[var(--folio-muted)] border-[var(--folio-rule)]"
            }`}
          >
            {v}%
          </button>
        ))}
      </div>
    </div>
  );
}

export const EDITORIAL_WAVE7_DEMOS: ShowcaseEntry[] = [
  {
    slug: "byline",
    title: "Byline",
    titleVi: "Dòng Tác Giả (Byline)",
    category: "base",
    aliases: ["author", "contributor", "article-meta", "dateline"],
    description:
      "Editorial author & contributor byline with monogram avatars, editorial beat, dateline, date, and reading time.",
    descriptionVi:
      "Thanh thông tin tác giả biên tập gồm chữ lồng đại diện, vai trò, địa danh, ngày đăng và thời lượng đọc.",
    code: `<Byline\n  author={{ name: "Minh Anh", role: "Typography Desk" }}\n  coAuthors={["Quốc Bảo"]}\n  location="Saigon"\n  date="30 Dec 2026"\n  readingTime="6 min read"\n/>`,
    render: (locale) => {
      const isVi = locale === "vi";
      return (
        <div className="space-y-4">
          <Byline
            author={{ name: "Minh Anh", role: isVi ? "Ban Chữ & Giấy" : "Typography Desk" }}
            coAuthors={["Quốc Bảo"]}
            location={isVi ? "Sài Gòn" : "Saigon"}
            date="30 Dec 2026"
            readingTime={isVi ? "6 phút đọc" : "6 min read"}
          />
          <div className="pt-3 border-t border-[var(--folio-rule)]">
            <Byline
              variant="compact"
              author="Lan Chi"
              location="Kyoto"
              date="28 Dec 2026"
              readingTime={isVi ? "3 phút" : "3 min"}
            />
          </div>
        </div>
      );
    },
  },
  {
    slug: "footnote",
    title: "Footnote",
    titleVi: "Chú Thích Cuối Trang (Footnote)",
    category: "base",
    aliases: ["endnote", "citation", "reference", "note"],
    description:
      "Accessible superscript footnote references with inline disclosure preview and bidirectional endnote jump-back list.",
    descriptionVi:
      "Dấu chú thích chỉ số trên có thể mở xem nhanh tại chỗ kèm danh sách cuối bài nhảy ngược hai chiều.",
    code: `<p>\n  Soy inks absorb into cotton stock.\n  <FootnoteRef id="soy" number={1} preview="Uncoated 140gsm stock avoids glare." />\n</p>\n<FootnoteList entries={[{ id: "soy", number: 1, text: "Uncoated 140gsm stock." }]} />`,
    render: (locale) => {
      const isVi = locale === "vi";
      return (
        <div className="space-y-4">
          <p className="folio-font-serif text-sm leading-relaxed text-[var(--folio-fg)]">
            {isVi
              ? "Mực đậu nành thấm dịu vào sợi giấy cotton không tráng phủ, tạo chiều sâu thị giác mà màn hình phẳng khó sao chép."
              : "Soy-based inks settle into uncoated cotton fibers, giving print surfaces a quiet depth that glossy screens rarely achieve."}
            <FootnoteRef
              id="demo-cotton"
              number={1}
              preview={
                isVi
                  ? "Giấy cotton 140gsm giữ độ tương phản chữ cao mà không gây chói."
                  : "Uncoated 140gsm cotton preserves high ink contrast with low glare."
              }
            />
          </p>
          <FootnoteList
            title={isVi ? "Chú thích" : "Footnotes"}
            backLabel={isVi ? "Quay lại đoạn văn" : "Back to text"}
            entries={[
              {
                id: "demo-cotton",
                number: 1,
                text: isVi
                  ? "Giấy cotton 140gsm không tráng phủ giữ nét chữ thanh mảnh."
                  : "Uncoated 140gsm cotton preserves crisp hairline serif strokes.",
                source: "Folio Press Notes, 2026",
              },
            ]}
          />
        </div>
      );
    },
  },
  {
    slug: "reading-progress",
    title: "Reading Progress",
    titleVi: "Thanh Tiến Độ Đọc",
    category: "base",
    aliases: ["scroll-progress", "progress-bar", "folio-counter", "reader"],
    description:
      "Editorial reading progress hairline and folio page counter supporting controlled or scroll-linked tracking.",
    descriptionVi:
      "Thanh tiến độ đọc dạng kẻ mảnh kèm bộ đếm số trang folio hỗ trợ đồng bộ cuộn trang hoặc điều khiển trực tiếp.",
    code: `<ReadingProgress value={62} totalPages={12} chapter="Chapter III · Stock & Ink" />`,
    render: (locale) => <ReadingProgressDemo isVi={locale === "vi"} />,
  },
  {
    slug: "article-header",
    title: "Article Header",
    titleVi: "Đầu Bài Tạp Chí (ArticleHeader)",
    category: "print",
    aliases: ["feature-header", "editorial-header", "story-header", "headline"],
    description:
      "Magazine feature opener combining section kicker, display headline, standfirst deck, byline, and optional print plate.",
    descriptionVi:
      "Khung mở đầu bài báo tạp chí gồm chuyên mục, tiêu đề lớn, đoạn dẫn standfirst và thanh tác giả.",
    wide: true,
    code: `<ArticleHeader\n  section="PRINT CRAFT"\n  issue="ISSUE NO. 07"\n  headline="Why Uncoated Paper Still Teaches Us Interface Restraint"\n  standfirst="Whitespace, crisp rules, and clear hierarchy outlast every visual trend."\n  author={{ name: "Minh Anh", role: "Editorial Director" }}\n  date="30 Dec 2026"\n  readingTime="5 min read"\n/>`,
    render: (locale) => {
      const isVi = locale === "vi";
      return (
        <ArticleHeader
          as="h2"
          section={isVi ? "CHUYÊN ĐỀ IN ẤN" : "PRINT CRAFT"}
          issue={isVi ? "SỐ 07 · MÙA ĐÔNG" : "ISSUE NO. 07"}
          headline={
            isVi
              ? "Giấy không tráng phủ dạy gì cho thiết kế giao diện web?"
              : "Why Uncoated Paper Still Teaches Us Interface Restraint"
          }
          standfirst={
            isVi
              ? "Khoảng trắng thoáng, đường kẻ mảnh và thứ bậc chữ rõ ràng luôn bền vững hơn mọi hiệu ứng trang trí ồn ào."
              : "Generous whitespace, crisp hairline rules, and deliberate typographic hierarchy outlast every passing visual effect."
          }
          author={{ name: "Minh Anh", role: isVi ? "Giám đốc Biên tập" : "Editorial Director" }}
          location={isVi ? "Sài Gòn" : "Saigon"}
          date="30 Dec 2026"
          readingTime={isVi ? "5 phút đọc" : "5 min read"}
        />
      );
    },
  },
  {
    slug: "issue-cover",
    title: "Issue Cover",
    titleVi: "Bìa Số Tạp Chí (IssueCover)",
    category: "print",
    aliases: ["magazine-cover", "journal-cover", "cover", "edition-cover"],
    description:
      "Collectible print magazine cover card with masthead nameplate, issue metadata, artwork plate, cover lines, and colophon.",
    descriptionVi:
      "Khung bìa ấn phẩm tạp chí với tên ấn bản, số phát hành, mảng minh họa, dòng tiêu điểm và thông số ISSN.",
    code: `<IssueCover\n  publication="FOLIO REVIEW"\n  issueNumber="NO. 07"\n  date="WINTER 2026"\n  title="The Tactile Web"\n  coverLines={["Five Physical Print Materials", "Vietnamese Serif Craft"]}\n  price="$18"\n  issn="ISSN 2026-07"\n/>`,
    render: (locale) => {
      const isVi = locale === "vi";
      return (
        <IssueCover
          publication={isVi ? "TẠP CHÍ FOLIO" : "FOLIO REVIEW"}
          issueNumber="NO. 07"
          date={isVi ? "ĐÔNG 2026" : "WINTER 2026"}
          title={isVi ? "Nghệ Thuật Tĩnh Tại Của Trang In" : "The Quiet Craft of Digital Print"}
          subtitle={
            isVi
              ? "Khi kỹ thuật sắp chữ cổ điển gặp gỡ giao diện React 19."
              : "Where classical editorial typography meets interactive React 19 primitives."
          }
          coverLines={
            isVi
              ? ["Năm ấn phẩm vật lý trên một API", "Dấu tiếng Việt trong Newsreader & Source Serif 4", "Tách màu Riso trực tiếp trên trình duyệt"]
              : ["Five physical print materials on one API", "Vietnamese diacritic rhythm in Newsreader", "Live browser Risograph drum separation"]
          }
          price="$18"
          issn="ISSN 2026-07"
          artwork={
            <RisographDuotoneCanvas
              width={360}
              height={130}
              motif="botanical"
              inkA="#FF48B0"
              inkB="#3255A4"
              dotSpacing={8}
              frameless
              className="w-full"
            />
          }
        />
      );
    },
  },
  {
    slug: "page-spread",
    title: "Page Spread",
    titleVi: "Trang Đôi Tạp Chí (PageSpread)",
    category: "print",
    aliases: ["spread", "two-page", "magazine-spread", "verso-recto", "book-spread"],
    description:
      "Authentic two-page open magazine/book spread with verso & recto running headers, binding gutter, and folio numbering.",
    descriptionVi:
      "Bố cục trang đôi mở phẳng gồm trang trái verso, gáy sách giữa, trang phải recto và đánh số folio.",
    wide: true,
    code: `<PageSpread\n  versoHeader="FOLIO REVIEW"\n  rectoHeader="ON PAPER & INK"\n  versoPage="04"\n  rectoPage="05"\n  verso={<p>Left page essay...</p>}\n  recto={<PullQuote quote="Restraint makes typography sing." />}\n/>`,
    render: (locale) => {
      const isVi = locale === "vi";
      return (
        <PageSpread
          versoHeader={isVi ? "TẠP CHÍ FOLIO · SỐ 07" : "FOLIO REVIEW · NO. 07"}
          rectoHeader={isVi ? "NGHỆ THUẬT SẮP CHỮ" : "ON PAPER & TYPE"}
          versoPage="04"
          rectoPage="05"
          verso={
            <div className="space-y-3">
              <h4 className="folio-font-display text-lg font-bold text-[var(--folio-fg)]">
                {isVi ? "I. Nhịp thở của khoảng trắng" : "I. The Rhythm of Unprinted Space"}
              </h4>
              <p className="folio-font-serif text-sm leading-relaxed text-[var(--folio-fg)]">
                {isVi
                  ? "Một trang báo đẹp dành ít nhất một phần ba diện tích cho lề và khoảng thở. Kỹ thuật in ấn chỉ thực sự tỏa sáng khi được đặt đúng chỗ trong khung minh họa."
                  : "A refined editorial spread gives at least a third of its area to quiet margins. Print texture shines brightest when reserved for focal plates rather than competing with body prose."}
              </p>
            </div>
          }
          recto={
            <PullQuote
              className="my-0"
              quote={
                isVi
                  ? "Tiết chế nền trang để từng con chữ và bản in mẫu trở thành nhân vật chính."
                  : "Calm the reading page so every headline and live print specimen takes center stage."
              }
              attribution={isVi ? "Ghi chú xưởng in Folio" : "Folio Press Notes"}
            />
          }
        />
      );
    },
  },
  {
    slug: "print-preview",
    title: "Print Preview",
    titleVi: "Xem Trước Bản In (PrintPreview)",
    category: "print",
    aliases: ["press-proof", "proof", "print-sheet", "crop-marks", "bleed"],
    description:
      "Isolated browser print-proof previewer with real paper aspect ratios (A5/A4/Letter/Broadsheet), outer bleed (0/3/6mm) vs. inner safe area, trim crop marks, grayscale check, and scoped @page printing.",
    descriptionVi:
      "Khung duyệt bản in thử cô lập đúng tỉ lệ khổ giấy A5/A4/Letter/Broadsheet, phân biệt vùng bleed ngoài mép cắt (0/3/6mm) với safe area bên trong, dấu cắt xén, kiểm tra đen trắng và in cô lập qua @page.",
    wide: true,
    code: `<PrintPreview title="Issue 07 Proof" defaultPaperSize="A4" bleedMm={3} safeAreaMm={8}>\n  <article>Isolated browser proof sheet</article>\n</PrintPreview>`,
    render: (locale) => {
      const isVi = locale === "vi";
      return (
        <PrintPreview
          title={isVi ? "Bản In Thử · Số 07" : "Press Proof · Issue 07"}
          defaultPaperSize="A5"
          bleedMm={3}
          safeAreaMm={8}
          printLabel={isVi ? "In cô lập" : "Print proof"}
          browserNote={
            isVi
              ? "In thử CSS @page trên trình duyệt (RGB / đen trắng), cô lập đúng khung này; không phải tách màu CMYK / PDF/X-4."
              : undefined
          }
        >
          <div className="space-y-2">
            <div className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
              {isVi ? "BẢN DUYỆT MÀU · 140GSM" : "PRESS PROOF · 140GSM COTTON"}
            </div>
            <h4 className="folio-font-display text-xl font-bold text-[var(--folio-fg)]">
              {isVi ? "Kiểm tra dấu cắt xén, bleed ngoài mép cắt & safe area" : "Inspect Trim Crop Marks, Outer Bleed & Safe Area"}
            </h4>
            <p className="folio-font-serif text-sm text-[var(--folio-muted)] leading-relaxed">
              {isVi
                ? "Thử chuyển 0mm / 3mm / 6mm, đổi khổ A5/A4/Letter/Broadsheet, bật B&W hoặc bấm In cô lập để chỉ in đúng bản này."
                : "Switch 0mm / 3mm / 6mm bleed, compare A5/A4/Letter/Broadsheet ratios, toggle B&W, or print only this isolated proof."}
            </p>
          </div>
        </PrintPreview>
      );
    },
  },
];
