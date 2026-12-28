/**
 * @registry
 * name="template-field-notebook"
 * type="block"
 * title="Template: Research Field-Notebook & AI Reader"
 * description="Interactive research notebook and AI reading companion with archival index card deck, dated field entries, washi highlights, and interactive citation synthesis."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { FieldNotebookEntry } from "./field-notebook-entry";
import { IndexCardDeck } from "./index-card";
import { WashiNote } from "./washi-note";
import { Button } from "../components/button";
import { Badge } from "../components/badge";
import { Input } from "../components/input";
import { useFolio } from "../provider/FolioProvider";

interface NoteRecord {
  id: string;
  date: string;
  weekday: string;
  location: string;
  title: string;
  highlight: string;
  body: string;
  tags: string[];
}

export function TemplateFieldNotebook({
  locale = "en",
  className,
}: {
  locale?: "en" | "vi";
  className?: string;
}) {
  const isVi = locale === "vi";
  const { playSound } = useFolio();
  const [notes, setNotes] = React.useState<NoteRecord[]>(() =>
    isVi
      ? [
          {
            id: "n1",
            date: "28.12",
            weekday: "T2",
            location: "Thư viện Khoa học Tổng hợp",
            title: "Ghi chép thực địa: Dấu thanh tiếng Việt trong chữ Serif",
            highlight: "Độ thoáng giữa dấu mũ (â, ê, ô) và dấu sắc/hỏi quyết định nhịp thở khi đọc dài.",
            body: "Khi đối chiếu Source Serif 4 và Fraunces trên khổ chữ 16px, chiều cao dòng 1.8 giúp các tổ hợp phức tạp như 'tiếng', 'nghiên', 'chuyển' không bị dính nét.",
            tags: ["typography", "vietnamese", "serif"],
          },
          {
            id: "n2",
            date: "26.12",
            weekday: "T7",
            location: "Xưởng in Thủ Đức",
            title: "Thử nghiệm chồng lớp mực Đậu Nành Hồng & Xanh",
            highlight: "Lệch trục 2.5px tạo hiệu ứng rung nhẹ đầy sức sống nhưng vẫn giữ chữ sắc nét.",
            body: "Sử dụng mix-blend-mode: multiply trên nền giấy kem #FAF5EA tái tạo sắc tím mận tự nhiên tại vùng giao nhau giữa Fluorescent Pink và Medium Blue.",
            tags: ["risograph", "color-study"],
          },
        ]
      : [
          {
            id: "n1",
            date: "28.12",
            weekday: "MON",
            location: "General Sciences Library",
            title: "Field Note: Stacked Vietnamese Diacritics in Editorial Serifs",
            highlight: "Optical breathing room between circumflexes and tone marks governs reading stamina.",
            body: "Comparing Source Serif 4 and Fraunces at 16px with 1.8 leading preserves crystal separation across dense clusters without vertical collision.",
            tags: ["typography", "vietnamese", "serif"],
          },
          {
            id: "n2",
            date: "26.12",
            weekday: "SAT",
            location: "Thu Duc Print Atelier",
            title: "Soy-Ink Overprint Test: Fluorescent Pink × Medium Blue",
            highlight: "A 2.5px registration offset adds physical warmth while keeping body copy razor sharp.",
            body: "CSS multiply blending on uncoated #FAF5EA stock yields authentic plum third-tones where translucent soy drums intersect.",
            tags: ["risograph", "color-study"],
          },
        ],
  );
  const [draftTitle, setDraftTitle] = React.useState("");
  const [draftBody, setDraftBody] = React.useState("");
  const [aiQuery, setAiQuery] = React.useState("");
  const [aiAnswer, setAiAnswer] = React.useState<string | null>(null);

  const addNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftTitle.trim()) return;
    playSound("pencil-tick", 0.35);
    setNotes((prev) => [
      {
        id: `n-${Date.now()}`,
        date: "28.12",
        weekday: isVi ? "HÔM NAY" : "TODAY",
        location: isVi ? "Bàn làm việc" : "Studio Desk",
        title: draftTitle.trim(),
        highlight: isVi ? "Ghi chú mới lưu vào sổ thực địa." : "Freshly logged field observation.",
        body: draftBody.trim() || (isVi ? "Đã lưu thẻ trích dẫn." : "Recorded in archival ledger."),
        tags: ["field-log"],
      },
      ...prev,
    ]);
    setDraftTitle("");
    setDraftBody("");
  };

  const runSynthesis = () => {
    playSound("page-turn", 0.3);
    const count = notes.length;
    setAiAnswer(
      isVi
        ? `Tổng hợp từ ${count} ghi chép thực địa: Chủ đề nổi bật là sự kết hợp giữa độ rõ dấu tiếng Việt (Source Serif 4 + Be Vietnam Pro) và chất liệu mực chồng lớp Riso (multiply trên giấy kem #FAF5EA). ${aiQuery ? `Trọng tâm câu hỏi "${aiQuery}" khớp trực tiếp với thẻ [CAT-01] và [CAT-02].` : ""}`
        : `Synthesized across ${count} field entries: Key consensus links Vietnamese editorial legibility (Source Serif 4 + Be Vietnam Pro) with multiply-blended soy ink overprints on uncoated cream stock. ${aiQuery ? `Your query "${aiQuery}" maps directly to archival cards [CAT-01] and [CAT-02].` : ""}`,
    );
  };

  return (
    <div className={cn("folio-sheet p-5 sm:p-7 space-y-6", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--folio-rule)]">
        <div>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            {isVi ? "MẪU ỨNG DỤNG · SỔ TAY NGHIÊN CỨU & ĐỌC AI" : "TEMPLATE · FIELD NOTEBOOK & AI READER"}
          </span>
          <h3 className="folio-font-display text-2xl font-bold text-[var(--folio-fg)] mt-1">
            {isVi ? "Sổ Tay Thực Địa & Trợ Lý Tổng Hợp Trích Dẫn" : "Archival Field Notebook & AI Reader"}
          </h3>
        </div>
        <Badge variant="ink2">{notes.length} {isVi ? "GHI CHÉP" : "ENTRIES"}</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Dated Field Entries + Quick Entry Form */}
        <div className="lg:col-span-7 space-y-5">
          <form onSubmit={addNote} className="folio-inset p-4 space-y-3">
            <div className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
              {isVi ? "+ Ghi nhanh vào sổ tay" : "+ Log New Field Observation"}
            </div>
            <Input
              variant="ruled"
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              placeholder={isVi ? "Tiêu đề ghi chép..." : "Observation headline..."}
            />
            <Input
              value={draftBody}
              onChange={(e) => setDraftBody(e.target.value)}
              placeholder={isVi ? "Nội dung trích dẫn hoặc nhận xét..." : "Notes, measurements, or citation..."}
            />
            <Button type="submit" size="sm">
              {isVi ? "Ghi vào sổ" : "Append Entry"}
            </Button>
          </form>

          <div className="space-y-4">
            {notes.map((n) => (
              <FieldNotebookEntry
                key={n.id}
                date={n.date}
                weekday={n.weekday}
                location={n.location}
                title={n.title}
                highlight={n.highlight}
                tags={n.tags}
              >
                <p>{n.body}</p>
              </FieldNotebookEntry>
            ))}
          </div>
        </div>

        {/* Right: Archival Index Deck + AI Synthesis Desk */}
        <div className="lg:col-span-5 space-y-5">
          <IndexCardDeck
            entries={[
              {
                id: "cat-1",
                tabLabel: "CAT-01",
                catalogNo: "TUFTE · 1990",
                title: isVi ? "Nguyên lý Chú thích Lề" : "Margin Sidenote Principle",
                content: isVi
                  ? "Đặt dẫn chứng và diễn giải ngay cạnh đoạn văn đang đọc giúp duy trì mạch tư duy liên tục."
                  : "Placing evidence directly adjacent to the prose eliminates visual jumps to bottom footnotes.",
              },
              {
                id: "cat-2",
                tabLabel: "CAT-02",
                catalogNo: "RISO · SOY",
                title: isVi ? "Bảng Mực Đậu Nành" : "Soy Ink Overprint Chart",
                content: isVi
                  ? "Fluorescent Pink (#FF48B0), Medium Blue (#3255A4), Sunflower (#FFB511), Hunter Green (#407060)."
                  : "Fluorescent Pink (#FF48B0), Medium Blue (#3255A4), Sunflower (#FFB511), Hunter Green (#407060).",
              },
              {
                id: "cat-3",
                tabLabel: "CAT-03",
                catalogNo: "PAPER · MD",
                title: isVi ? "Giấy Kem Midori" : "Midori MD Stock",
                content: isVi
                  ? "Sắc kem ấm #F5F2EB giảm chói mắt hơn trắng tinh #FFFFFF trong các phiên đọc nghiên cứu kéo dài."
                  : "Warm cream #F5F2EB softens screen glare compared to stark #FFFFFF during long reading sessions.",
              },
            ]}
          />

          <WashiNote label={isVi ? "TRỢ LÝ ĐỌC AI · TỔNG HỢP TRÍCH DẪN" : "AI READING ASSISTANT · CITATION SYNTHESIS"} tapeColor="ink2" tilt="none">
            <div className="space-y-3">
              <div className="flex gap-2">
                <Input
                  value={aiQuery}
                  onChange={(e) => setAiQuery(e.target.value)}
                  placeholder={isVi ? "Hỏi về ghi chép của bạn..." : "Ask across your field notes..."}
                />
                <Button size="sm" onClick={runSynthesis}>
                  {isVi ? "Tổng hợp" : "Synthesize"}
                </Button>
              </div>
              {aiAnswer && (
                <div className="p-3 folio-inset text-xs leading-relaxed text-[var(--folio-fg)]">
                  {aiAnswer}
                </div>
              )}
            </div>
          </WashiNote>
        </div>
      </div>
    </div>
  );
}
