import {
  Badge,
  BlueprintFrame,
  Button,
  CodeBlock,
  DropCapArticle,
  EditorialColumn,
  EditorialGrid,
  EditorialMasthead,
  FieldNotebookEntry,
  FolioProvider,
  MarginNote,
  MarginNoteContainer,
  PerforatedTicket,
  ReceiptSlip,
  RisographDuotoneCanvas,
  StampButton,
  WashiNote,
  WaxSeal,
  ArrowRightIcon,
  useFolio,
  type FolioTheme,
} from "folio-ui";
import { COPY, type Locale, type RouteId } from "../i18n/translations";

/**
 * Hero Right-Side Material Specimen Plate:
 * Transforms completely into the authentic signature physical artifact of whichever
 * material is active (Riso print, Broadsheet column, Midori journal, Cyanotype drawing, or Kraft Zine).
 */
function HeroMaterialPlate({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const { theme } = useFolio();

  if (theme === "broadsheet") {
    return (
      <div className="space-y-4">
        <div className="folio-sheet p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[var(--folio-border)] pb-2 folio-font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--folio-accent)] font-semibold">
            <span>{isVi ? "CHUYÊN MỤC · ẤN BẢN ĐẶC BIỆT" : "FRONT PAGE · SPECIAL EDITION"}</span>
            <span>NO. 21</span>
          </div>
          <DropCapArticle
            kicker={isVi ? "BÁO IN EDITORIAL · KHÔNG BÓNG ĐỔ · KẺ ĐÔI" : "ARCHIVAL NEWSPRINT · ZERO SHADOW · DOUBLE RULES"}
            headline={
              isVi
                ? "Sự tĩnh tại của con chữ Serif trên nền giấy báo không tráng phủ"
                : "The quiet authority of broadsheet typography on archival stock"
            }
            byline={isVi ? "Ban Biên Tập Folio · Sài Gòn & London" : "Folio Press Desk · Saigon & London"}
            readingTime="0px radius"
          >
            <p className="text-sm leading-relaxed">
              {isVi
                ? "Mọi hộp thoại và nút bấm đều tuân thủ kỷ luật lưới báo in: kẻ đôi 4px double phía trên, đường kẻ mảnh hairline chia cột và hoàn toàn không đổ bóng."
                : "Every surface obeys print broadsheet discipline: double-rule top headers, hairline column dividers, generous serif leading, and strictly zero drop shadows."}
            </p>
          </DropCapArticle>
        </div>
        <div className="border-t-2 border-b border-[var(--folio-border)] py-3 px-1 flex items-center justify-between folio-font-serif italic text-xs text-[var(--folio-muted)]">
          <span>{isVi ? "“Bố cục báo chí, không phải thẻ SaaS.”" : "“Editorial newspaper columns, never generic SaaS boxes.”"}</span>
          <span className="folio-font-mono not-italic text-[10px] uppercase tracking-widest">90 GSM</span>
        </div>
      </div>
    );
  }

  if (theme === "notebook") {
    return (
      <div className="space-y-5">
        <FieldNotebookEntry
          date="29 DEC"
          weekday="TUE"
          location="MIDORI MD · 24PX GRID"
          title={isVi ? "Ghi chép xưởng giấy Nhật Bản" : "Japanese Stationery Field Entry"}
          highlight={isVi ? "Lưới chấm 24px · Lề đỏ dọc · Gáy khâu chỉ" : "24px Dot-Grid · Red Margin Rule · Stitched Spine"}
          tags={["dot-grid", "washi", "margin-rule"]}
        >
          {isVi
            ? "Trang giấy kem với lưới chấm 24px, đường kẻ lề đỏ dọc bên trái, gáy khâu chỉ và vệt bút dạ quang dịu mắt giúp ghi chú kỹ thuật ấm áp như sổ tay Hobonichi."
            : "Warm cream stock with a true 24px dot-grid, vertical red margin rule, stitched spine seam, and translucent highlighter sweeps inspired by Midori MD & Hobonichi Techo."}
        </FieldNotebookEntry>
        <WashiNote
          label={isVi ? "BĂNG KEO WASHI THỦ CÔNG" : "TRANSLUCENT WASHI TAPE"}
          tapeColor="ink2"
          tilt="right"
        >
          <span className="folio-highlight font-semibold">
            {isVi ? "Bút dạ quang + băng keo sọc chéo" : "Highlighter sweep + diagonal washi tape"}
          </span>{" "}
          {isVi
            ? "được tích hợp trực tiếp vào hệ thống thẻ và tiêu đề của chế độ Notebook."
            : "are woven natively into every card, badge, and masthead across Notebook mode."}
        </WashiNote>
      </div>
    );
  }

  if (theme === "blueprint") {
    return (
      <BlueprintFrame
        drawingNo="DWG-001"
        title={isVi ? "BẢN VẼ KỸ THUẬT FOLIO SYSTEM" : "FOLIO COMPONENT ARCHITECTURE SHEET"}
        scale="1:1"
        revision="REV 2.1"
        architect="CYANOTYPE LAB"
      >
        <div className="space-y-4">
          {/* Technical SVG Architectural Schematic */}
          <div className="border border-[var(--folio-border)] p-3 bg-[var(--folio-bg)]/45">
            <svg
              viewBox="0 0 360 165"
              className="w-full h-auto text-[var(--folio-fg)]"
              role="img"
              aria-label="Blueprint architectural drafting diagram"
            >
              {/* Dimension lines */}
              <line x1="24" y1="22" x2="336" y2="22" stroke="currentColor" strokeOpacity="0.45" strokeDasharray="4 3" />
              <line x1="24" y1="16" x2="24" y2="28" stroke="currentColor" strokeWidth="1.5" />
              <line x1="336" y1="16" x2="336" y2="28" stroke="currentColor" strokeWidth="1.5" />
              <text x="180" y="17" textAnchor="middle" fill="currentColor" fontSize="9" fontFamily="IBM Plex Mono, monospace">
                312.0 MM · 2-TIER GRID (16PX / 80PX)
              </text>

              {/* Outer technical frame */}
              <rect x="24" y="36" width="312" height="106" fill="none" stroke="currentColor" strokeWidth="1.5" />
              {/* Internal architectural elevation */}
              <rect x="44" y="54" width="118" height="70" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <line x1="44" y1="74" x2="162" y2="74" stroke="currentColor" strokeOpacity="0.6" />
              <circle cx="103" cy="99" r="18" fill="none" stroke="var(--folio-accent)" strokeWidth="1.5" />
              <line x1="80" y1="99" x2="126" y2="99" stroke="var(--folio-accent)" strokeWidth="1" strokeDasharray="3 2" />
              <line x1="103" y1="76" x2="103" y2="122" stroke="var(--folio-accent)" strokeWidth="1" strokeDasharray="3 2" />

              {/* Spec callouts */}
              <rect x="180" y="54" width="136" height="30" fill="none" stroke="currentColor" strokeOpacity="0.8" />
              <text x="190" y="73" fill="currentColor" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                CORNER CROP: 4× L-MARK
              </text>
              <rect x="180" y="94" width="136" height="30" fill="none" stroke="var(--folio-accent)" strokeWidth="1.2" />
              <text x="190" y="113" fill="var(--folio-accent)" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                RADIUS: 0PX · 100% MONO
              </text>

              <text x="24" y="156" fill="currentColor" fillOpacity="0.7" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
                PROJ: FOLIO-UI V2.1
              </text>
              <text x="336" y="156" textAnchor="end" fill="var(--folio-accent)" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
                PRUSSIAN CYANOTYPE #0A3666
              </text>
            </svg>
          </div>
          <p className="folio-font-mono text-xs leading-relaxed text-[var(--folio-muted)]">
            {isVi
              ? "Lưới tọa độ kiến trúc 2 tầng (16px + 80px), 4 dấu cắt góc L-mark ở mọi thẻ và 100% chữ kỹ thuật monospace IBM Plex Mono."
              : "Two-tier architectural drafting grid (16px + 80px), 4 L-shaped corner crop marks on every card, and 100% IBM Plex Mono drafting typography."}
          </p>
        </div>
      </BlueprintFrame>
    );
  }

  if (theme === "zine") {
    return (
      <div className="space-y-5">
        <div className="folio-sheet folio-zine-tilt-right p-5 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="inline-block bg-[var(--folio-fg)] text-[var(--folio-surface)] px-2 py-0.5 folio-font-mono text-[10px] font-bold uppercase tracking-widest">
                {isVi ? "PHOTOCOPY CUT & PASTE" : "DIY PHOTOCOPY COLLAGE"}
              </span>
              <h3 className="folio-font-display text-2xl font-extrabold uppercase mt-2 leading-tight">
                {isVi ? "Xưởng In Zine Thủ Công #05" : "Underground Kraft Press #05"}
              </h3>
            </div>
            <span className="folio-rubber-stamp text-[10px] text-[var(--folio-accent)] rotate-6 shrink-0">
              STAMP · OK
            </span>
          </div>

          <div className="folio-perforated-line" />

          <p className="text-xs leading-relaxed text-[var(--folio-muted)]">
            {isVi
              ? "Giấy kraft tái chế có hạt thô, viền mực đen dày 2.5px, bóng cắt dán cứng offset 5px, độ nghiêng thủ công nhẹ và dấu mộc cao su đỏ."
              : "Coarse recycled kraft stock, heavy 2.5px black photocopy ink borders, hard 5px offset shadows, subtle hand-cut tilt, perforated tear seams, and vermilion rubber stamps."}
          </p>
        </div>

        <ReceiptSlip
          storeName="FOLIO DIY ZINE DISTRO"
          items={[
            { label: "Kraft Cover 160gsm", qty: 1, amount: "$4.00" },
            { label: "Perforated Ticket Stub", qty: 2, amount: "$2.50" },
          ]}
          total="$6.50"
          paidStamp="ZINE STAMP"
          className="w-full"
        />
      </div>
    );
  }

  // Default: Risograph 3-Drum Plate
  return (
    <div className="space-y-5">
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
            ? "Bản tách 3 trục mực Riso (Hồng #FF48B0 × Xanh #3255A4 × Vàng #FFB511)"
            : "Live 3-Drum Risograph Halftone (Pink #FF48B0 × Blue #3255A4 × Sunflower)"
        }
        showExport
        className="w-full"
      />
      <WashiNote
        label={isVi ? "NGUYÊN LÝ IN LỤA RISO" : "RISOGRAPH REGISTRATION CRAFT"}
        tapeColor="accent"
        tilt="right"
      >
        {isVi
          ? "Bóng lệch bản in 2 lớp thật (Xanh +5px / Hồng -2.5px), dải chấm bi halftone và hạt giấy SVG 180×180 siêu nhẹ không lag GPU."
          : "True dual-layer soy-ink registration offset (+5px Medium Blue / -2.5px Fluorescent Pink), halftone screens, and GPU-safe 180×180 tiled SVG paper grain."}
      </WashiNote>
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
  const { theme, setTheme, mode, setMode, playSound } = useFolio();

  const applyMaterial = (next: FolioTheme, preferredMode?: "light" | "dark") => {
    setTheme(next);
    if (preferredMode) {
      setMode(preferredMode);
    }
    playSound("page-turn", 0.3);
  };

  return (
    <div className="space-y-14">
      {/* Editorial Hero Press Front */}
      <section className="space-y-8">
        <EditorialMasthead
          publication={
            theme === "blueprint"
              ? isVi
                ? "FOLIO UI · BẢN VẼ KỸ THUẬT"
                : "FOLIO UI · TECHNICAL DRAFTING"
              : theme === "broadsheet"
                ? isVi
                  ? "NHẬT BÁO FOLIO · ẤN BẢN IN"
                  : "THE FOLIO BROADSHEET"
                : theme === "notebook"
                  ? isVi
                    ? "SỔ TAY FOLIO · MIDORI STUDIO"
                    : "FOLIO FIELD NOTEBOOK"
                  : theme === "zine"
                    ? isVi
                      ? "TẠP CHÍ ZINE FOLIO · DIY PRESS"
                      : "FOLIO DIY KRAFT ZINE"
                    : isVi
                      ? "FOLIO UI · XƯỞNG IN RISO"
                      : "FOLIO UI · RISOGRAPH PRESS"
          }
          issue={c.editionTag}
          dateline={isVi ? "5 ẤN PHẨM GIẤY × SÁNG / TỐI" : "5 PRINT ARTIFACTS × LIGHT / DARK"}
          edition="MIT OPEN SOURCE"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap gap-2">
              <Badge variant="accent">ZERO PIXEL ART</Badge>
              <Badge variant="outline">105 LIVE ITEMS</Badge>
              <Badge variant="ink2">5 DISTINCT ARTIFACTS</Badge>
              <Badge variant="default">52 INK ICONS</Badge>
            </div>

            <h1 className="folio-font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold leading-[1.08] tracking-tight text-[var(--folio-fg)]">
              {c.heroTitle}
            </h1>

            <p className="folio-font-serif text-lg leading-relaxed text-[var(--folio-muted)] max-w-2xl">
              {c.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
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
                <WaxSeal monogram="FP" subtitle="EDITION 2.1" pigment="vermilion" size={68} />
              </div>
              <PerforatedTicket
                edition={isVi ? "VÉ XƯỞNG IN · XÉ THỬ CUỐNG VÉ" : "PRESS PASS · INTERACTIVE TEAR"}
                title={
                  isVi
                    ? "Triển Lãm Giấy & Chữ Biên Tập 2026"
                    : "Tactile Print & Editorial Craft Salon"
                }
                date="29 DEC · 19:00"
                seat="PRESS HALL A"
                price="OPEN"
                tearLabel={isVi ? "Xé cuống" : "Tear stub"}
                reattachLabel={isVi ? "Gắn lại" : "Re-attach"}
                className="w-full"
              />
            </div>
          </div>

          {/* Right Hero Material-Adaptive Specimen Plate */}
          <div className="lg:col-span-5">
            <HeroMaterialPlate locale={locale} />
          </div>
        </div>
      </section>

      {/* ====================================================================
          01 · FIVE DISTINCT PHYSICAL MATERIAL CARDS (NO COLOR-ONLY SWAPS!)
          Each card is crafted as a totally different physical printed medium
          inside its own isolated <FolioProvider target="self">.
         ==================================================================== */}
      <section id="five-materials" className="space-y-6">
        <div className="border-b-2 border-[var(--folio-border)] pb-3 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
              {isVi ? "01 · NĂM ẤN PHẨM GIẤY & IN ẤN ĐỘC BẢN" : "01 · FIVE PHYSICAL PRINT ARTIFACTS"}
            </span>
            <h2 className="folio-font-display text-2xl sm:text-3xl font-bold text-[var(--folio-fg)] mt-1">
              {c.materialsTitle}
            </h2>
          </div>
          <p className="text-sm text-[var(--folio-muted)] max-w-xl">{c.materialsSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6 items-stretch pt-2">
          {/* ----------------------------------------------------------------
              CARD 01: RISOGRAPH — Soy-Ink 2-Layer Registration Offset + Halftone
             ---------------------------------------------------------------- */}
          <FolioProvider
            target="self"
            defaultTheme="risograph"
            defaultMode="light"
            defaultSound={false}
            className="flex"
          >
            <div className="folio-card folio-material-specimen w-full flex flex-col justify-between overflow-hidden">
              {/* Halftone Ink Drum Top Strip */}
              <div
                aria-hidden="true"
                className="h-5 w-full border-b-2 border-[#3255A4]"
                style={{
                  backgroundColor: "#FAF4E6",
                  backgroundImage:
                    "radial-gradient(#FF48B0 2px, transparent 2px), radial-gradient(#3255A4 1.5px, transparent 1.5px)",
                  backgroundSize: "8px 8px, 8px 8px",
                  backgroundPosition: "0 0, 4px 4px",
                }}
              />

              <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="folio-font-mono text-[10px] font-bold uppercase tracking-[0.14em] px-1.5 py-0.5 bg-[#FF48B0] text-[#FFFDF7] border border-[#3255A4]">
                      01 · RISOGRAPH
                    </span>
                    <span className="folio-font-mono text-[10px] text-[#3255A4] font-bold">
                      ⊕ +4PX
                    </span>
                  </div>

                  {/* Live Soy-Ink Overprint Registration Mini Plate */}
                  <div className="relative h-14 border border-[#3255A4]/40 bg-[#FFFDF7] flex items-center justify-center overflow-hidden">
                    <span
                      aria-hidden="true"
                      className="h-9 w-9 rounded-full bg-[#FF48B0]/80 -mr-3 mix-blend-multiply"
                    />
                    <span
                      aria-hidden="true"
                      className="h-9 w-9 rounded-full bg-[#3255A4]/80 -mr-3 translate-y-1 mix-blend-multiply"
                    />
                    <span
                      aria-hidden="true"
                      className="h-8 w-8 rounded-full bg-[#FFB511]/85 -translate-y-1 mix-blend-multiply"
                    />
                  </div>

                  <div>
                    <h3
                      className="folio-font-display text-xl font-extrabold text-[#1D1824] leading-tight"
                      style={{
                        textShadow: "2px 1.5px 0 rgba(255, 72, 176, 0.35), -1px -1px 0 rgba(50, 85, 164, 0.25)",
                      }}
                    >
                      {isVi ? "In Lụa Riso" : "Risograph"}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#5A4E61] mt-1">
                      {isVi
                        ? "Lệch bản in 2 lớp Hồng/Xanh thật, nền cotton kem & dải chấm halftone đậu nành."
                        : "True 2-layer Pink/Blue registration offset, cotton cream stock & soy-ink halftones."}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 pt-2.5 border-t border-[#3255A4]/25">
                  <div className="flex items-center justify-between folio-font-mono text-[9px] text-[#3255A4] font-semibold">
                    <span>COTTON 140GSM</span>
                    <span>MULTIPLY</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => applyMaterial("risograph", "light")}
                    className="folio-btn folio-focus folio-press w-full py-2 px-3 text-xs folio-font-mono font-bold bg-[#D41C7D] text-[#FFFDF7] cursor-pointer"
                  >
                    {theme === "risograph"
                      ? isVi
                        ? "✓ Đang dùng Riso"
                        : "✓ Active Riso"
                      : isVi
                        ? "Áp dụng Riso"
                        : "Apply Riso"}
                  </button>
                </div>
              </div>
            </div>
          </FolioProvider>

          {/* ----------------------------------------------------------------
              CARD 02: BROADSHEET — Newspaper Double Rule, Zero Shadow, Drop-Cap Serif
             ---------------------------------------------------------------- */}
          <FolioProvider
            target="self"
            defaultTheme="broadsheet"
            defaultMode="light"
            defaultSound={false}
            className="flex"
          >
            <div className="folio-card folio-material-specimen w-full p-4 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                {/* Newspaper Masthead Dateline */}
                <div className="border-b border-[#181613] pb-1.5 flex items-center justify-between folio-font-mono text-[9px] uppercase tracking-[0.18em] text-[#524D44]">
                  <span className="text-[#9B1D22] font-bold">02 · BROADSHEET</span>
                  <span>NO. IV</span>
                </div>

                {/* Editorial Serif Headline */}
                <div className="border-b border-[#181613]/25 pb-2">
                  <h3 className="folio-font-display text-2xl font-bold text-[#12110F] leading-none tracking-tight">
                    {isVi ? "Báo In Editorial" : "Broadsheet"}
                  </h3>
                  <div className="folio-font-mono text-[9px] uppercase tracking-[0.16em] text-[#524D44] mt-1">
                    {isVi ? "CHUYÊN MỤC · 0PX · KHÔNG BÓNG ĐỔ" : "SECTION A · 0PX · ZERO SHADOW"}
                  </div>
                </div>

                {/* Authentic Drop-Cap Newspaper Column Excerpt */}
                <p className="folio-drop-cap folio-font-serif text-xs leading-[1.55] text-[#2B2823]">
                  {isVi
                    ? "Kẻ đôi trên-dưới chuẩn báo in NYT, cột chữ Serif trang trọng và ghi chú lề Tufte tĩnh tại."
                    : "Archival ivory newsprint, double-rule headers, hairline column dividers, and timeless serif prose."}
                </p>
              </div>

              <div className="space-y-2.5 pt-2.5 border-t-2 border-double border-[#181613]">
                <div className="flex items-center justify-between folio-font-mono text-[9px] uppercase tracking-[0.14em] text-[#524D44]">
                  <span>NEWSPRINT 90GSM</span>
                  <span>SERIF</span>
                </div>
                <button
                  type="button"
                  onClick={() => applyMaterial("broadsheet", "light")}
                  className="folio-btn folio-focus folio-press w-full py-2 px-3 text-[11px] bg-[#12110F] text-[#FDFCF9] border border-[#12110F] cursor-pointer"
                >
                  {theme === "broadsheet"
                    ? isVi
                      ? "✓ Đang dùng Báo In"
                      : "✓ Active Broadsheet"
                    : isVi
                      ? "Áp dụng Báo In"
                      : "Apply Broadsheet"}
                </button>
              </div>
            </div>
          </FolioProvider>

          {/* ----------------------------------------------------------------
              CARD 03: NOTEBOOK — Midori Dot-Grid, Red Margin Rule, Washi Tape & Highlighter
             ---------------------------------------------------------------- */}
          <FolioProvider
            target="self"
            defaultTheme="notebook"
            defaultMode="light"
            defaultSound={false}
            className="flex"
          >
            <div className="folio-card folio-material-specimen w-full p-4 pl-7 flex flex-col justify-between gap-4 relative">
              {/* Diagonal-Striped Translucent Washi Tape Strip Pinned on Top */}
              <div
                aria-hidden="true"
                className="folio-washi-strip absolute -top-2.5 left-1/2 -translate-x-1/2 -rotate-2 h-5 w-24 z-10"
              />

              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="folio-highlight folio-font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#1D2A38]">
                    03 · NOTEBOOK
                  </span>
                  <span className="folio-font-mono text-[9px] text-[#C04430] font-semibold">
                    24px GRID
                  </span>
                </div>

                <div>
                  <h3 className="folio-font-display text-xl font-bold text-[#1D2A38] leading-tight">
                    {isVi ? "Sổ Tay Midori" : "Midori Notebook"}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#566371] mt-1">
                    {isVi
                      ? "Giấy kem chấm dot-grid 24px, lề đỏ dọc, gáy khâu chỉ, băng keo washi & bút dạ quang."
                      : "Midori cream 24px dot-grid, red vertical margin rule, stitched spine, washi tape & highlighter."}
                  </p>
                </div>

                {/* Mini Stationery Ruled Checklist */}
                <div className="space-y-1 pt-1 text-[11px] text-[#1D2A38]">
                  <div className="flex items-center gap-1.5 border-b border-[#72869C]/30 pb-1">
                    <span className="text-[#2F6E57] font-bold">✓</span>
                    <span className="folio-highlight">{isVi ? "Băng keo washi sọc chéo" : "Striped washi tape"}</span>
                  </div>
                  <div className="flex items-center gap-1.5 border-b border-[#72869C]/30 pb-1">
                    <span className="text-[#C04430] font-bold">│</span>
                    <span>{isVi ? "Lề đỏ + gáy chỉ khâu" : "Red margin + stitched spine"}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-dashed border-[#8B96A4]">
                <div className="flex items-center justify-between folio-font-mono text-[9px] text-[#566371]">
                  <span>MIDORI MD 80GSM</span>
                  <span>6PX SOFT</span>
                </div>
                <button
                  type="button"
                  onClick={() => applyMaterial("notebook", "light")}
                  className="folio-btn folio-focus folio-press w-full py-2 px-3 text-xs folio-font-sans font-semibold bg-[#2F6E57] text-[#FDFAF2] border border-[#1D2A38]/40 cursor-pointer"
                >
                  {theme === "notebook"
                    ? isVi
                      ? "✓ Đang dùng Sổ Tay"
                      : "✓ Active Notebook"
                    : isVi
                      ? "Áp dụng Sổ Tay"
                      : "Apply Notebook"}
                </button>
              </div>
            </div>
          </FolioProvider>

          {/* ----------------------------------------------------------------
              CARD 04: BLUEPRINT — Deep Prussian Cyanotype #0A3666 + 4 Crop Marks + Title Block
             ---------------------------------------------------------------- */}
          <FolioProvider
            target="self"
            defaultTheme="blueprint"
            defaultMode="dark"
            defaultSound={false}
            className="flex"
          >
            <div className="folio-card folio-material-specimen folio-blueprint-crops w-full p-4 flex flex-col justify-between gap-3.5 text-[#F2F8FF]">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between border-b border-[#E0F1FF]/40 pb-1.5 folio-font-mono text-[9px] uppercase tracking-[0.16em]">
                  <span className="text-[#7DE2FF] font-bold">04 · BLUEPRINT</span>
                  <span className="text-[#A6D1F7]">#0A3666</span>
                </div>

                {/* Mini Architectural Schematic Wireframe */}
                <div className="border border-[#E0F1FF]/55 p-2 bg-[#082B52]/65">
                  <svg
                    viewBox="0 0 180 56"
                    className="w-full h-11 text-[#F2F8FF]"
                    role="img"
                    aria-label="Cyanotype schematic preview"
                  >
                    <rect x="10" y="10" width="66" height="36" fill="none" stroke="currentColor" strokeWidth="1.2" />
                    <line x1="10" y1="28" x2="76" y2="28" stroke="#7DE2FF" strokeDasharray="3 2" />
                    <circle cx="43" cy="28" r="10" fill="none" stroke="#7DE2FF" strokeWidth="1.2" />
                    <line x1="88" y1="16" x2="170" y2="16" stroke="currentColor" strokeOpacity="0.65" />
                    <line x1="88" y1="30" x2="156" y2="30" stroke="currentColor" strokeOpacity="0.65" />
                    <text x="88" y="45" fill="#7DE2FF" fontSize="8" fontFamily="IBM Plex Mono, monospace">
                      16PX / 80PX GRID
                    </text>
                  </svg>
                </div>

                <div>
                  <h3 className="folio-font-mono text-lg font-bold uppercase tracking-wider text-[#F2F8FF] leading-tight">
                    {isVi ? "BẢN VẼ CYANOTYPE" : "CYANOTYPE"}
                  </h3>
                  <p className="folio-font-mono text-[11px] leading-relaxed text-[#B6D9F8] mt-1">
                    {isVi
                      ? "Xanh Phổ sâu, lưới tọa độ 2 tầng, 4 dấu cắt góc L-mark & 100% monospace."
                      : "Prussian blue cyanotype, 2-tier drafting grid, 4 corner crop marks & 100% mono."}
                  </p>
                </div>
              </div>

              {/* Authentic Engineering Title Block */}
              <div className="space-y-2.5">
                <div className="grid grid-cols-3 border border-[#E0F1FF]/65 folio-font-mono text-[8.5px] uppercase text-center">
                  <div className="py-1 px-1 border-r border-[#E0F1FF]/45">
                    <div className="text-[#A6D1F7]">DWG NO.</div>
                    <div className="font-bold text-[#FFFFFF]">DWG-04</div>
                  </div>
                  <div className="py-1 px-1 border-r border-[#E0F1FF]/45">
                    <div className="text-[#A6D1F7]">SCALE</div>
                    <div className="font-bold text-[#7DE2FF]">1:1</div>
                  </div>
                  <div className="py-1 px-1">
                    <div className="text-[#A6D1F7]">REV</div>
                    <div className="font-bold text-[#FFFFFF]">2.1</div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => applyMaterial("blueprint", "dark")}
                  className="folio-btn folio-focus folio-press w-full py-2 px-3 text-[11px] font-bold bg-[#7DE2FF] text-[#062140] border border-[#FFFFFF] cursor-pointer"
                >
                  {theme === "blueprint"
                    ? isVi
                      ? "✓ ĐANG DÙNG BLUEPRINT"
                      : "✓ ACTIVE BLUEPRINT"
                    : isVi
                      ? "ÁP DỤNG CYANOTYPE"
                      : "APPLY CYANOTYPE"}
                </button>
              </div>
            </div>
          </FolioProvider>

          {/* ----------------------------------------------------------------
              CARD 05: ZINE — Recycled Kraft, Heavy 2.5px Ink, Tilt, Perforated Edge & Red Stamp
             ---------------------------------------------------------------- */}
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
                  <span className="inline-block bg-[#14100C] text-[#FAF4E6] px-2 py-0.5 folio-font-mono text-[10px] font-bold uppercase tracking-widest">
                    05 · ZINE
                  </span>
                  <span className="folio-rubber-stamp text-[9px] text-[#C4241B] rotate-6 shrink-0">
                    STAMP
                  </span>
                </div>

                <div>
                  <h3 className="folio-font-display text-2xl font-extrabold uppercase text-[#14100C] leading-none tracking-tight">
                    {isVi ? "TẠP CHÍ ZINE" : "KRAFT ZINE"}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#4C3F31] mt-1.5">
                    {isVi
                      ? "Giấy kraft tái chế thô, viền đen dày 2.5px, bóng cắt dán cứng, nghiêng thủ công & dấu mộc đỏ."
                      : "Recycled kraft stock, thick 2.5px ink border, hard collage shadow, handmade tilt & red stamp."}
                  </p>
                </div>

                {/* Collage Cut-Out Tape Strip */}
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  <span className="px-1.5 py-0.5 bg-[#F4C642] text-[#14100C] border border-[#14100C] folio-font-mono text-[9px] font-bold uppercase -rotate-1">
                    CUT &amp; PASTE
                  </span>
                  <span className="px-1.5 py-0.5 bg-[#FAF4E6] text-[#C4241B] border border-[#C4241B] folio-font-mono text-[9px] font-bold uppercase rotate-2">
                    PHOTOCOPY
                  </span>
                </div>
              </div>

              {/* Perforated Tear Edge + Stub Button */}
              <div className="space-y-2.5 pt-1">
                <div className="folio-perforated-line" />
                <div className="flex items-center justify-between folio-font-mono text-[9px] font-bold text-[#524436]">
                  <span>✂ KRAFT 160GSM</span>
                  <span>2.5PX INK</span>
                </div>
                <button
                  type="button"
                  onClick={() => applyMaterial("zine", "light")}
                  className="folio-btn folio-focus folio-press w-full py-2 px-3 text-xs folio-font-mono font-bold bg-[#C4241B] text-[#FAF4E6] cursor-pointer"
                >
                  {theme === "zine"
                    ? isVi
                      ? "✓ ĐANG DÙNG ZINE"
                      : "✓ ACTIVE ZINE"
                    : isVi
                      ? "ÁP DỤNG ZINE"
                      : "APPLY ZINE"}
                </button>
              </div>
            </div>
          </FolioProvider>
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
