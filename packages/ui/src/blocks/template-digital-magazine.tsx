/**
 * @registry
 * name="template-digital-magazine"
 * type="block"
 * title="Template: Digital Magazine"
 * description="Full-app interactive bilingual digital broadsheet & literary magazine with issue selector, drop caps, Tufte margin notes, bookmark ribbon, and reader colophon."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { EditorialColumn, EditorialGrid, EditorialMasthead } from "./editorial-grid";
import { Colophon, DropCapArticle, PullQuote } from "./drop-cap-article";
import { MarginNote, MarginNoteContainer } from "./margin-note";
import { BookmarkRibbon } from "./bookmark-ribbon";
import { RisographDuotoneCanvas } from "./risograph-duotone-canvas";
import { WashiNote } from "./washi-note";
import { Badge } from "../components/badge";
import { useFolio } from "../provider/FolioProvider";

interface MagIssue {
  id: string;
  issueNo: string;
  titleEn: string;
  titleVi: string;
  kickerEn: string;
  kickerVi: string;
  standfirstEn: string;
  standfirstVi: string;
  motif: "botanical" | "architecture" | "editorial-sun";
  inkA: string;
  inkB: string;
}

const ISSUES: readonly MagIssue[] = [
  {
    id: "winter-26",
    issueNo: "NO. 14 · WINTER",
    titleEn: "The Quiet Return of Slow Digital Publishing",
    titleVi: "Sự Trở Lại Lặng Lẽ Của Xuất Bản Số Chậm Rãi",
    kickerEn: "COVER ESSAY · PRINT & WEB",
    kickerVi: "TIỂU LUẬN TRANG BÌA · IN ẤN & WEB",
    standfirstEn:
      "How independent studios in Saigon, Kyoto, and Zurich are trading algorithmic feeds for finite editions, wide margins, and enduring typography.",
    standfirstVi:
      "Cách các xưởng biên tập độc lập tại Sài Gòn, Kyoto và Zurich rời bỏ dòng tin vô tận để quay về với ấn bản hữu hạn, lề rộng và chữ serif bền vững.",
    motif: "botanical",
    inkA: "#FF48B0",
    inkB: "#3255A4",
  },
  {
    id: "autumn-26",
    issueNo: "NO. 13 · AUTUMN",
    titleEn: "Paper Architecture & Cyanotype Blueprints",
    titleVi: "Kiến Trúc Giấy & Bản Vẽ Xanh Cyanotype",
    kickerEn: "MONOGRAPH · DRAFTING",
    kickerVi: "CHUYÊN KHẢO · KỸ THUẬT VẼ",
    standfirstEn:
      "From Anna Atkins' 1843 botanical sun-prints to contemporary architectural interfaces bathed in Prussian blue.",
    standfirstVi:
      "Từ những bản in thực vật phơi nắng năm 1843 của Anna Atkins đến giao diện kiến trúc mang sắc xanh Phổ sâu thẳm.",
    motif: "architecture",
    inkA: "#62A8E5",
    inkB: "#3255A4",
  },
  {
    id: "summer-26",
    issueNo: "NO. 12 · SUMMER",
    titleEn: "Two Drums, One Zine: Risograph Collective Notes",
    titleVi: "Hai Trục Mực, Một Cuốn Zine: Nhật Ký Xưởng In Riso",
    kickerEn: "FIELD DISPATCH · RISOGRAPH",
    kickerVi: "PHÓNG SỰ THỰC ĐỊA · IN LỤA RISO",
    standfirstEn:
      "Inside an alley printshop where Fluorescent Pink meets Sunflower soy ink at 120 copies per minute.",
    standfirstVi:
      "Bên trong con hẻm nhỏ nơi mực Hồng Huỳnh Quang chồng lớp lên Vàng Hướng Dương với tốc độ 120 bản mỗi phút.",
    motif: "editorial-sun",
    inkA: "#FFB511",
    inkB: "#F15060",
  },
];

export function TemplateDigitalMagazine({
  locale = "en",
  className,
}: {
  locale?: "en" | "vi";
  className?: string;
}) {
  const isVi = locale === "vi";
  const { playSound } = useFolio();
  const [issueIdx, setIssueIdx] = React.useState(0);
  const [bookmarked, setBookmarked] = React.useState(true);
  const issue = ISSUES[issueIdx];

  return (
    <div className={cn("folio-sheet relative p-5 sm:p-8 space-y-6 overflow-hidden", className)}>
      {/* Hanging Bookmark Ribbon */}
      <div className="absolute top-0 right-6 z-10">
        <BookmarkRibbon
          label={issue.issueNo.split("·")[0].trim()}
          progress={68}
          bookmarked={bookmarked}
          onToggle={setBookmarked}
        />
      </div>

      {/* Issue Switcher Bar */}
      <div className="flex flex-wrap items-center gap-2 pr-20">
        <span className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
          {isVi ? "Số phát hành:" : "Archive Issues:"}
        </span>
        {ISSUES.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setIssueIdx(idx);
              playSound("page-turn", 0.25);
            }}
            className={cn(
              "folio-focus folio-font-mono text-[11px] px-2.5 py-1 border rounded-[var(--folio-radius-sm)] cursor-pointer",
              idx === issueIdx
                ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                : "bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border-[var(--folio-rule)]",
            )}
          >
            {item.issueNo}
          </button>
        ))}
      </div>

      <EditorialMasthead
        publication={isVi ? "TẠP CHÍ KINH TUYẾN" : "THE MERIDIAN PRESS"}
        issue={issue.issueNo}
        dateline={isVi ? "SÀI GÒN · KYOTO · ZURICH" : "SAIGON · KYOTO · ZURICH"}
        edition={isVi ? "ẤN BẢN ĐẶC BIỆT" : "QUARTERLY JOURNAL"}
        tagline={
          isVi
            ? "Chuyên san về nghệ thuật in ấn, kiểu chữ & văn hóa đọc đương đại"
            : "A quarterly journal of printmaking, typography & deliberate digital craft"
        }
      />

      <EditorialGrid columns={3} divided>
        <EditorialColumn span={2} className="space-y-6">
          <MarginNoteContainer>
            <DropCapArticle
              kicker={isVi ? issue.kickerVi : issue.kickerEn}
              headline={isVi ? issue.titleVi : issue.titleEn}
              standfirst={isVi ? issue.standfirstVi : issue.standfirstEn}
              byline={isVi ? "Trần Hải Đăng · Ban Biên Tập" : "Hai Dang Tran · Senior Editor"}
              readingTime={isVi ? "7 phút đọc" : "7 min read"}
            >
              <p>
                {isVi
                  ? "Mỗi sáng thứ Bảy tại xưởng in nhỏ bên kênh Nhiêu Lộc, mùi mực đậu nành và giấy cotton không tráng phủ đánh thức một nhịp sống hoàn toàn khác với sự vội vã của màn hình điện thoại."
                  : "Every Saturday morning inside a narrow print studio overlooking the canal, the scent of soy ink and uncoated cotton paper sets a cadence altogether removed from algorithmic urgency."}
                <MarginNote number={1}>
                  {isVi
                    ? "Giấy không tráng phủ 140gsm hấp thụ mực tự nhiên, tạo chiều sâu tương phản dễ chịu cho mắt đọc lâu."
                    : "Uncoated 140gsm cotton stock absorbs soy ink cleanly, producing velvety matte contrast ideal for extended reading."}
                </MarginNote>
              </p>

              <PullQuote
                quote={
                  isVi
                    ? "Một giao diện đáng nhớ không gào thét để giành sự chú ý — nó mời gọi bạn ngồi xuống và lật giở từng trang."
                    : "A memorable interface never shouts for attention—it invites you to sit down and turn the page."
                }
                attribution={isVi ? "Kinh Tuyến Số 14" : "Meridian Press, Issue 14"}
              />

              <p>
                {isVi
                  ? "Khi các nguyên lý của báo in khổ lớn gặp công nghệ trình duyệt hiện đại, người đọc vừa có cảm giác trầm tĩnh của trang sách, vừa hưởng sự linh hoạt của chế độ Sáng/Tối và chú thích lề tương tác."
                  : "When broadsheet layout discipline meets modern web standards, readers inherit both the calm focus of a bound volume and the responsiveness of live materials and interactive sidenotes."}
              </p>
            </DropCapArticle>
          </MarginNoteContainer>
        </EditorialColumn>

        <EditorialColumn className="space-y-5">
          <RisographDuotoneCanvas
            width={340}
            height={270}
            motif={issue.motif}
            inkA={issue.inkA}
            inkB={issue.inkB}
            caption={isVi ? "Minh họa Riso 2 lớp" : "2-Drum Riso Plate"}
            className="w-full"
          />

          <WashiNote label={isVi ? "BẢN TIN XƯỞNG IN" : "PRESS DISPATCH"} tapeColor="ink3">
            {isVi
              ? "Bộ chữ Source Serif 4 kết hợp Be Vietnam Pro đảm bảo dấu thanh tiếng Việt rõ nét ở mọi cỡ chữ."
              : "Typeset in Fraunces, Source Serif 4, Be Vietnam Pro, and IBM Plex Mono for crisp bilingual clarity."}
          </WashiNote>

          <div className="flex flex-wrap gap-1.5">
            <Badge variant="accent">RISO 140GSM</Badge>
            <Badge variant="outline">TUFTE GRID</Badge>
            <Badge variant="ink2">EN / VI</Badge>
          </div>

          <Colophon
            title={isVi ? "Thông tin xuất bản" : "Issue Colophon"}
            entries={[
              { label: isVi ? "Giấy nền" : "Stock", value: "Cotton Uncoated 140gsm" },
              { label: isVi ? "Số lượng" : "Edition", value: "500 numbered copies" },
              { label: isVi ? "Chữ hiển thị" : "Display", value: "Fraunces Variable" },
              { label: isVi ? "Chữ nội dung" : "Body", value: "Source Serif 4" },
            ]}
          />
        </EditorialColumn>
      </EditorialGrid>
    </div>
  );
}
