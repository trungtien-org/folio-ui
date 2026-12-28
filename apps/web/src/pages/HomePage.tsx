import {
  Badge,
  Button,
  CodeBlock,
  DropCapArticle,
  EditorialColumn,
  EditorialGrid,
  EditorialMasthead,
  FOLIO_THEMES,
  FolioProvider,
  MarginNote,
  MarginNoteContainer,
  PerforatedTicket,
  RisographDuotoneCanvas,
  StampButton,
  WashiNote,
  WaxSeal,
  ArrowRightIcon,
  useFolio,
} from "folio-ui";
import { COPY, type Locale, type RouteId } from "../i18n/translations";

export function HomePage({
  locale,
  onNavigate,
}: {
  locale: Locale;
  onNavigate: (route: RouteId) => void;
}) {
  const c = COPY[locale];
  const isVi = locale === "vi";
  const { theme, setTheme, mode, playSound } = useFolio();

  return (
    <div className="space-y-14">
      {/* Editorial Hero Press Front */}
      <section className="space-y-8">
        <EditorialMasthead
          publication={isVi ? "FOLIO UI · XƯỞNG IN & BIÊN TẬP" : "FOLIO UI · PRESS & EDITORIAL"}
          issue={c.editionTag}
          dateline={isVi ? "5 CHẤT LIỆU GIẤY × SÁNG / TỐI" : "5 PAPER MATERIALS × LIGHT / DARK"}
          edition="MIT OPEN SOURCE"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap gap-2">
              <Badge variant="accent">ZERO PIXEL ART</Badge>
              <Badge variant="outline">58 REGISTRY ITEMS</Badge>
              <Badge variant="ink2">CLI + STDIO MCP</Badge>
              <Badge variant="default">52 INK ICONS</Badge>
            </div>

            <h1 className="folio-font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.08] tracking-tight text-[var(--folio-fg)]">
              {c.heroTitle}
            </h1>

            <p className="folio-font-serif text-lg leading-relaxed text-[var(--folio-muted)] max-w-2xl">
              {c.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Button size="md" onClick={() => onNavigate("components")}>
                {c.ctaCatalog} <ArrowRightIcon size={15} />
              </Button>
              <Button size="md" variant="secondary" onClick={() => onNavigate("studios")}>
                {c.ctaStudios}
              </Button>
              <Button size="md" variant="outline" onClick={() => onNavigate("templates")}>
                {c.ctaTemplates}
              </Button>
            </div>

            {/* Interactive Micro-Playground Right in Hero */}
            <div className="folio-sheet p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--folio-rule)] pb-2.5">
                <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
                  {isVi ? "THỬ CHẠM CHẤT LIỆU NGAY" : "LIVE TACTILE SPECIMEN"}
                </span>
                <span className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
                  theme=&quot;{theme}&quot; · mode=&quot;{mode}&quot;
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <StampButton stampText={isVi ? "ĐÃ DUYỆT BẢN IN" : "PRESS APPROVED"}>
                  {isVi ? "Đóng dấu mộc thử" : "Press Rubber Stamp"}
                </StampButton>
                <WaxSeal monogram="FP" subtitle="EDITION 1.0" pigment="vermilion" size={68} />
              </div>
              <PerforatedTicket
                edition={isVi ? "VÉ XƯỞNG IN · XÉ THỬ CUỐNG VÉ" : "PRESS PASS · INTERACTIVE TEAR"}
                title={
                  isVi
                    ? "Triển Lãm Giấy & Chữ Biên Tập 2026"
                    : "Tactile Print & Editorial Craft Salon"
                }
                date="28 DEC · 19:00"
                seat="PRESS HALL A"
                price="OPEN"
                tearLabel={isVi ? "Xé cuống" : "Tear stub"}
                reattachLabel={isVi ? "Gắn lại" : "Re-attach"}
                className="w-full"
              />
            </div>
          </div>

          {/* Right Hero Visual Plate */}
          <div className="lg:col-span-5 space-y-5">
            <RisographDuotoneCanvas
              width={460}
              height={340}
              motif="botanical"
              inkA="#FF48B0"
              inkB="#3255A4"
              inkC="#FFB511"
              dotSpacing={7}
              offsetX={4}
              offsetY={2}
              caption={
                isVi
                  ? "Bản tách 3 trục mực Riso (Hồng × Xanh × Vàng)"
                  : "Live 3-Drum Risograph Halftone (Pink × Blue × Sunflower)"
              }
              showExport
              className="w-full"
            />
            <WashiNote
              label={isVi ? "NGUYÊN LÝ THỦ CÔNG" : "TACTILE MANIFESTO"}
              tapeColor="ink2"
              tilt="right"
            >
              {isVi
                ? "Hạt giấy SVG 180×180 lặp tile siêu nhẹ không lag GPU, kết hợp âm thanh lật giấy & đóng mộc Web Audio không cần tệp MP3 ngoài."
                : "GPU-safe 180×180 tiled SVG paper grain paired with procedural Web Audio paper-turn, stamp-thud, and perforation-tear synthesis."}
            </WashiNote>
          </div>
        </div>
      </section>

      {/* Five Physical Materials Isolated Stage Gallery */}
      <section className="space-y-5">
        <div className="border-b border-[var(--folio-border)] pb-3 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
              {isVi ? "01 · NĂM BẢN SẮC CHẤT LIỆU" : "01 · FIVE MATERIAL IDENTITIES"}
            </span>
            <h2 className="folio-font-display text-2xl sm:text-3xl font-bold text-[var(--folio-fg)] mt-1">
              {c.materialsTitle}
            </h2>
          </div>
          <p className="text-sm text-[var(--folio-muted)] max-w-xl">{c.materialsSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {FOLIO_THEMES.map((mat) => {
            const isActive = theme === mat.id;
            return (
              <FolioProvider
                key={mat.id}
                target="self"
                defaultTheme={mat.id}
                defaultMode={mat.id === "blueprint" ? "dark" : mode}
                defaultSound={false}
                className="folio-paper rounded-[var(--folio-radius)] border border-[var(--folio-border)] p-4 flex flex-col justify-between gap-4 min-h-[250px]"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="folio-font-mono text-[10px] uppercase tracking-widest text-[var(--folio-accent)] font-semibold">
                      {mat.id}
                    </span>
                    <div className="flex gap-1">
                      {mat.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="h-3 w-3 rounded-full border border-black/25"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>

                  <h3 className="folio-font-display text-xl font-bold text-[var(--folio-fg)]">
                    {isVi ? mat.nameVi : mat.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--folio-muted)]">
                    {isVi ? mat.taglineVi : mat.tagline}
                  </p>
                </div>

                <div className="space-y-2 pt-3 border-t border-[var(--folio-rule)]">
                  <div className="folio-font-mono text-[10px] text-[var(--folio-muted)]">
                    {mat.paperStock}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setTheme(mat.id);
                      playSound("page-turn", 0.3);
                    }}
                    className="folio-focus folio-press w-full py-1.5 px-3 text-xs folio-font-mono font-semibold border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] cursor-pointer"
                  >
                    {isActive
                      ? isVi
                        ? "✓ Đang dùng"
                        : "✓ Active Material"
                      : isVi
                        ? "Áp dụng chất liệu"
                        : "Apply Material"}
                  </button>
                </div>
              </FolioProvider>
            );
          })}
        </div>
      </section>

      {/* Bilingual Vietnamese Editorial Typography Specimen */}
      <section className="folio-sheet p-6 sm:p-8 space-y-6">
        <div className="border-b border-[var(--folio-rule)] pb-4">
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            {isVi ? "02 · KIỂU CHỮ BIÊN TẬP TIẾNG VIỆT" : "02 · EDITORIAL TYPOGRAPHY SPECIMEN"}
          </span>
          <h2 className="folio-font-display text-2xl sm:text-3xl font-bold text-[var(--folio-fg)] mt-1">
            {c.typographyTitle}
          </h2>
          <p className="text-sm text-[var(--folio-muted)] mt-1.5 max-w-2xl">
            {c.typographySubtitle}
          </p>
        </div>

        <MarginNoteContainer>
          <DropCapArticle
            kicker={isVi ? "MẪU SẮP CHỮ · FRAUNCES + SOURCE SERIF 4" : "TYPE SPECIMEN · FRAUNCES + SOURCE SERIF 4"}
            headline={
              isVi
                ? "Nghệ thuật xếp chữ tiếng Việt trên nền giấy không tráng phủ"
                : "Tiếng Việt & English Literary Craft on Uncoated Stock"
            }
            byline="Fraunces · Source Serif 4 · Be Vietnam Pro · IBM Plex Mono"
            readingTime="65ch measure · 1.82 leading"
          >
            <p>
              Tiếng Việt mang những tổ hợp dấu thanh xếp tầng đầy nhạc tính như{" "}
              <span className="folio-highlight">tiếng nghiêng nắng chiều</span>,{" "}
              <em>chuyển nhịp giữa thớ giấy ấm</em> và những khoảng trắng lặng lẽ ở lề trang.
              <MarginNote number={1}>
                {isVi
                  ? "Source Serif 4 giữ khoảng thở giữa dấu mũ và dấu thanh sắc/hỏi/ngã hoàn hảo ngay cả ở cỡ chữ 15–16px."
                  : "Source Serif 4 preserves clear separation between circumflexes and tone marks even at 15–16px body sizes."}
              </MarginNote>
            </p>
            <p>
              Alongside classical English book prose, every headline, badge, table numeral, and
              margin note shares one calm typographic rhythm without visual fatigue across all ten
              material palettes.
            </p>
          </DropCapArticle>
        </MarginNoteContainer>
      </section>

      {/* Dual Distribution & AI-Native Strip */}
      <section className="space-y-5">
        <div className="border-b border-[var(--folio-border)] pb-3">
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            {isVi ? "03 · PHÂN PHỐI KÉP & AI-NATIVE" : "03 · DUAL DISTRIBUTION & AI-NATIVE"}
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
            <h3 className="folio-font-display text-lg font-bold">1. Standalone npm</h3>
            <CodeBlock
              filename="npm"
              code={`npm install folio-ui\n\nimport { FolioProvider, StampButton } from "folio-ui";\nimport "folio-ui/styles.css";`}
            />
          </EditorialColumn>

          <EditorialColumn className="space-y-3">
            <h3 className="folio-font-display text-lg font-bold">2. CLI &amp; shadcn Registry</h3>
            <CodeBlock
              filename="registry"
              code={`npx @folio-ui/cli init\nnpx @folio-ui/cli add stamp-button margin-note\nnpx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/perforated-ticket.json`}
            />
          </EditorialColumn>

          <EditorialColumn className="space-y-3">
            <h3 className="folio-font-display text-lg font-bold">3. Built-in stdio MCP</h3>
            <CodeBlock
              filename="mcp.json"
              code={`{\n  "mcpServers": {\n    "folio-ui": {\n      "command": "npx",\n      "args": ["-y", "@folio-ui/cli", "mcp"]\n    }\n  }\n}`}
            />
          </EditorialColumn>
        </EditorialGrid>
      </section>
    </div>
  );
}
