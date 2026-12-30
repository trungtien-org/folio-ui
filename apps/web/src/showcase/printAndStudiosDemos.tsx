import {
  BlueprintFrame,
  BookmarkRibbon,
  DropCapArticle,
  EditorialColumn,
  EditorialGrid,
  EditorialLayoutComposer,
  EditorialMasthead,
  FieldNotebookEntry,
  FolioThemeSwitcher,
  IndexCardDeck,
  MarginNote,
  MarginNoteContainer,
  PerforatedTicket,
  ReceiptSlip,
  RisographDuotoneCanvas,
  RisographStudio,
  StampAndSealStudio,
  StampButton,
  TemplateDigitalMagazine,
  TemplateFieldNotebook,
  TemplateIndieBookstore,
  TemplatePrintStudioPortfolio,
  WashiNote,
  WaxSeal,
} from "@trungtien-org/folio-ui";
import type { ShowcaseEntry } from "./types";

export const PRINT_AND_STUDIOS_DEMOS: ShowcaseEntry[] = [
  // ================= SIGNATURE PRINT (14) =================
  {
    slug: "blueprint-frame",
    title: "Blueprint Frame",
    titleVi: "Khung Bản Vẽ Cyanotype",
    category: "print",
    description: "Architectural cyanotype drafting frame with corner crop marks and title block.",
    descriptionVi: "Khung bản vẽ kỹ thuật có dấu cắt góc crop marks và khung tên kiến trúc.",
    code: `<BlueprintFrame title="GRID ELEVATION" drawingNo="DWG-04" scale="1:10">\n  Drafting content\n</BlueprintFrame>`,
    render: () => (
      <BlueprintFrame title="EDITORIAL GRID ELEVATION" drawingNo="DWG-04" scale="1:10" revision="REV 2.0">
        <p className="folio-font-serif text-sm text-[var(--folio-fg)]">
          Corner crop marks, drafting coordinate margin, and technical title block.
        </p>
      </BlueprintFrame>
    ),
  },
  {
    slug: "bookmark-ribbon",
    title: "Bookmark Ribbon",
    titleVi: "Ruy-Băng Đánh Dấu Trang",
    category: "print",
    description: "Interactive satin bookmark ribbon with swallowtail cut and reading progress.",
    descriptionVi: "Dải ruy-băng đánh dấu trang cắt đuôi én hiển thị tiến độ đọc.",
    code: `<BookmarkRibbon label="P. 42" progress={75} />`,
    render: () => (
      <div className="folio-inset relative min-h-[110px] p-4 flex items-center justify-between overflow-hidden">
        <div className="max-w-[70%] space-y-1">
          <div className="folio-font-display text-base font-bold">Chapter IV · On Paper Grain</div>
          <p className="text-xs text-[var(--folio-muted)]">Click the silk ribbon to mark your reading place.</p>
        </div>
        <div className="absolute top-0 right-5">
          <BookmarkRibbon label="P. 42" progress={75} />
        </div>
      </div>
    ),
  },
  {
    slug: "drop-cap-article",
    title: "Drop Cap Article",
    titleVi: "Bài Viết Chữ Hoa Đầu Dòng",
    category: "print",
    aliases: ["pullquote", "pull-quote", "colophon", "article", "editorial"],
    description: "Literary editorial article container with illuminated serif drop cap, PullQuote, and Colophon.",
    descriptionVi: "Khung bài báo in với chữ hoa đầu dòng lớn, trích dẫn PullQuote và bảng ghi chú Colophon.",
    code: `<DropCapArticle kicker="ESSAY" headline="The Quiet Tactility of Paper"><p>Uncoated stock...</p></DropCapArticle>`,
    render: () => (
      <DropCapArticle
        kicker="SPECIMEN · LITERARY"
        headline="The Quiet Tactility of Uncoated Cotton"
        byline="Minh Anh · 4 min read"
      >
        <p>
          Typography breathes differently when set against warm cream paper fibers rather than
          harsh clinical white pixels.
        </p>
      </DropCapArticle>
    ),
  },
  {
    slug: "editorial-grid",
    title: "Editorial Grid",
    titleVi: "Lưới Báo In & Măng-Sét",
    category: "print",
    aliases: ["masthead", "newspaper-grid", "columns", "broadsheet"],
    description: "Broadsheet masthead & multi-column editorial grid with hairline vertical dividers.",
    descriptionVi: "Khung măng-sét báo chí kèm hệ lưới cột chia đường kẻ mảnh.",
    wide: true,
    code: `<EditorialMasthead publication="THE MERIDIAN PRESS" />\n<EditorialGrid columns={3} divided>...</EditorialGrid>`,
    render: () => (
      <div className="space-y-4">
        <EditorialMasthead
          publication="THE MERIDIAN PRESS"
          issue="VOL. II · NO. 14"
          dateline="SAIGON · 28 DEC 2026"
          edition="PRINT EDITION"
        />
        <EditorialGrid columns={3} divided>
          <EditorialColumn>
            <h4 className="folio-font-display font-bold text-sm mb-1">Column I</h4>
            <p className="text-xs text-[var(--folio-muted)]">Hairline column rules guide long-form scanning.</p>
          </EditorialColumn>
          <EditorialColumn>
            <h4 className="folio-font-display font-bold text-sm mb-1">Column II</h4>
            <p className="text-xs text-[var(--folio-muted)]">Balanced measure prevents reader fatigue.</p>
          </EditorialColumn>
          <EditorialColumn>
            <h4 className="folio-font-display font-bold text-sm mb-1">Column III</h4>
            <p className="text-xs text-[var(--folio-muted)]">Responsive collapse on mobile viewports.</p>
          </EditorialColumn>
        </EditorialGrid>
      </div>
    ),
  },
  {
    slug: "field-notebook-entry",
    title: "Field Notebook Entry",
    titleVi: "Trang Sổ Tay Khâu Chỉ",
    category: "print",
    description: "Midori-inspired stitched-spine notebook entry with date margin, highlight, and tags.",
    descriptionVi: "Trang ghi chép sổ tay gáy khâu chỉ kèm lề ngày tháng và bút dạ quang.",
    code: `<FieldNotebookEntry date="28.12" weekday="MON" title="Mill Log" tags={["midori"]}>...</FieldNotebookEntry>`,
    render: () => (
      <FieldNotebookEntry
        date="28.12"
        weekday="MON"
        location="Saigon"
        title="Paper Mill Inspection"
        highlight="140gsm cotton holds soy ink cleanly."
        tags={["midori", "proof"]}
      >
        <p>Stitched spine binds daily field sketches and colophon observations.</p>
      </FieldNotebookEntry>
    ),
  },
  {
    slug: "folio-theme-switcher",
    title: "Folio Theme Switcher",
    titleVi: "Bộ Chuyển 5 Chất Liệu Giấy",
    category: "print",
    description: "Live interactive bar for switching the 5 paper materials and Light/Dark mode.",
    descriptionVi: "Thanh chọn nhanh 5 chất liệu giấy in và chế độ Sáng/Tối.",
    wide: true,
    code: `<FolioThemeSwitcher />`,
    render: () => <FolioThemeSwitcher />,
  },
  {
    slug: "index-card",
    title: "Index Card Deck",
    titleVi: "Tủ Phiếu Mục Lục",
    category: "print",
    description: "Tabbed archival library index-card deck with ruled lines and catalog numbers.",
    descriptionVi: "Bộ phiếu mục lục thư viện có tai phân loại bấm lật trực tiếp.",
    code: `<IndexCardDeck entries={[{ id: "1", tabLabel: "RISO", title: "Pink × Blue", content: "..." }]} />`,
    render: () => (
      <IndexCardDeck
        entries={[
          {
            id: "ic1",
            tabLabel: "RISO",
            catalogNo: "INK-01",
            title: "Fluorescent Pink × Blue",
            content: "Two translucent soy drums overprinting into deep archival violet.",
          },
          {
            id: "ic2",
            tabLabel: "TUFTE",
            catalogNo: "GRID-02",
            title: "Margin Notes",
            content: "Sidenotes sit beside prose so the reader's eye never jumps to a footer.",
          },
        ]}
      />
    ),
  },
  {
    slug: "margin-note",
    title: "Margin Note",
    titleVi: "Chú Thích Lề Kiểu Tufte",
    category: "print",
    aliases: ["sidenote", "tufte", "annotation", "footnote"],
    description: "Edward Tufte-style inline numbered sidenotes that expand gracefully on compact screens.",
    descriptionVi: "Chú thích lề đánh số kiểu Edward Tufte nằm ngay bên cạnh câu văn.",
    code: `<MarginNoteContainer><p>Prose<MarginNote number={1}>Sidenote detail.</MarginNote></p></MarginNoteContainer>`,
    render: () => (
      <MarginNoteContainer>
        <p className="folio-font-serif text-sm leading-7 text-[var(--folio-fg)]">
          Good editorial interfaces place scholarly references right beside the sentence they illuminate.
          <MarginNote number={1}>
            Click the numbered marker [1] to toggle this sidenote on narrow viewports.
          </MarginNote>
        </p>
      </MarginNoteContainer>
    ),
  },
  {
    slug: "perforated-ticket",
    title: "Perforated Ticket",
    titleVi: "Vé Đục Lỗ Xé Cuống",
    category: "print",
    description: "Admission press pass with semicircular notches and interactive tear-off stub.",
    descriptionVi: "Vé sự kiện in ấn có rãnh răng cưa và nút xé cuống kèm tiếng xé giấy.",
    code: `<PerforatedTicket title="Risograph Salon" price="$15" />`,
    render: () => (
      <PerforatedTicket
        title="Risograph & Poetry Salon"
        subtitle="Click Tear stub to detach"
        price="$15"
        className="w-full"
      />
    ),
  },
  {
    slug: "receipt-slip",
    title: "Receipt Slip",
    titleVi: "Hóa Đơn Xưởng In",
    category: "print",
    description: "Thermal/letterpress studio receipt slip with serrated edge and PAID ink stamp.",
    descriptionVi: "Phiếu thu xưởng in mép răng cưa kèm dấu mộc đã thanh toán.",
    code: `<ReceiptSlip items={[{ label: "Zine #14", qty: 1, amount: "$18.00" }]} total="$18.00" paidStamp="PAID" />`,
    render: () => (
      <ReceiptSlip
        items={[
          { label: "Riso Print #14", qty: 1, amount: "$24.00" },
          { label: "Midori Notebook", qty: 2, amount: "$18.00" },
        ]}
        total="$42.00"
        paidStamp="PAID"
      />
    ),
  },
  {
    slug: "risograph-duotone-canvas",
    title: "Risograph Duotone Canvas",
    titleVi: "Khung In Lụa 2-3 Trục Mực",
    category: "print",
    description: "Deterministic HTML5 canvas halftone separation engine with misregistration offset and PNG export.",
    descriptionVi: "Động cơ tách chấm halftone Riso 2-3 trục mực đậu nành có nút xuất ảnh PNG.",
    wide: true,
    code: `<RisographDuotoneCanvas motif="waves" inkA="#FFB511" inkB="#3255A4" showExport />`,
    render: () => (
      <RisographDuotoneCanvas
        width={620}
        height={220}
        motif="waves"
        inkA="#FFB511"
        inkB="#3255A4"
        caption="Live 2-Drum Halftone Waves Separation"
        showExport
        className="w-full"
      />
    ),
  },
  {
    slug: "stamp-button",
    title: "Stamp Button",
    titleVi: "Nút Đóng Dấu Mộc Cao Su",
    category: "print",
    description: "Rubber-stamp trigger that thuds with Web Audio and leaves a tilted ink impression.",
    descriptionVi: "Nút đóng mộc để lại vệt mực nghiêng tự nhiên kèm tiếng đóng dấu.",
    code: `<StampButton stampText="APPROVED">Stamp Proof</StampButton>`,
    render: () => (
      <div className="flex flex-wrap gap-3">
        <StampButton stampText="PRESS APPROVED">Stamp Sheet</StampButton>
        <StampButton inkColor="ink2" stampText="ARCHIVED">File Edition</StampButton>
      </div>
    ),
  },
  {
    slug: "washi-note",
    title: "Washi Note",
    titleVi: "Ghi Chú Dán Băng Keo Washi",
    category: "print",
    description: "Pinned archival note strip secured with translucent patterned Japanese washi tape.",
    descriptionVi: "Giấy ghi chú đính băng keo washi họa tiết Nhật bán trong suốt.",
    code: `<WashiNote label="PROOF NOTE" tapePattern="stripes" tilt="left">Warm cream stock.</WashiNote>`,
    render: () => (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <WashiNote label="STRIPED WASHI" tapePattern="stripes" tapeColor="accent" tilt="left">
          Midori MD cream stock softens glare during long reading sessions.
        </WashiNote>
        <WashiNote label="DOTTED WASHI" tapePattern="dots" tapeColor="ink2" tilt="right">
          Translucent tape lets the underlying paper grain breathe cleanly.
        </WashiNote>
      </div>
    ),
  },
  {
    slug: "wax-seal",
    title: "Wax Seal",
    titleVi: "Con Dấu Sáp Nổi (WaxSeal)",
    category: "print",
    description: "Embossed scalloped wax seal badge with monogram, pigment tones, and press sound.",
    descriptionVi: "Con dấu sáp niêm phong chữ lồng nổi có nhiều sắc sáp truyền thống.",
    code: `<WaxSeal monogram="FP" subtitle="EDITION 2.0" pigment="vermilion" size={76} />`,
    render: () => (
      <div className="flex flex-wrap items-center gap-4">
        <WaxSeal monogram="FP" subtitle="FIRST EDITION" pigment="vermilion" size={72} />
        <WaxSeal monogram="VN" subtitle="SAIGON PRESS" pigment="forest" size={72} />
        <WaxSeal monogram="II" subtitle="ARCHIVE" pigment="prussian" size={72} />
      </div>
    ),
  },

  // ================= STUDIOS & TEMPLATES (6) =================
  {
    slug: "studio-risograph",
    title: "Risograph Layer Studio",
    titleVi: "Xưởng Tách Màu In Lụa Riso",
    category: "studios-templates",
    description: "Interactive 2-to-3 drum soy-ink halftone composer with angle, offset, and PNG export.",
    descriptionVi: "Xưởng chỉnh lớp mực Riso, độ lệch bản in và tải ảnh PNG trực tiếp.",
    wide: true,
    code: `<RisographStudio />`,
    render: () => <RisographStudio />,
  },
  {
    slug: "studio-layout-composer",
    title: "Editorial Layout Composer",
    titleVi: "Xưởng Dàn Trang Báo & Zine",
    category: "studios-templates",
    description: "Live Zine & Broadsheet layout composer with column grid, drop-cap, and JSX export.",
    descriptionVi: "Xưởng dàn trang báo in và tạp chí tự chỉnh cột và xuất mã JSX.",
    wide: true,
    code: `<EditorialLayoutComposer />`,
    render: () => <EditorialLayoutComposer />,
  },
  {
    slug: "studio-stamp-seal",
    title: "Stamp & Wax Seal Studio",
    titleVi: "Xưởng Khắc Dấu Mộc & Sáp",
    category: "studios-templates",
    description: "Interactive rubber stamp and scalloped wax seal maker with live press testing.",
    descriptionVi: "Xưởng tự thiết kế chữ lồng dấu sáp và dấu mộc cao su.",
    wide: true,
    code: `<StampAndSealStudio />`,
    render: () => <StampAndSealStudio />,
  },
  {
    slug: "template-digital-magazine",
    title: "Template: Digital Magazine",
    titleVi: "Mẫu App: Tạp Chí Kinh Tuyến",
    category: "studios-templates",
    description: "Full interactive bilingual broadsheet magazine with Tufte margin notes and issue reader.",
    descriptionVi: "Ứng dụng tạp chí biên tập song ngữ hoàn chỉnh kèm chú thích lề.",
    wide: true,
    code: `<TemplateDigitalMagazine locale="en" />`,
    render: (locale) => <TemplateDigitalMagazine locale={locale} />,
  },
  {
    slug: "template-field-notebook",
    title: "Template: Field Notebook",
    titleVi: "Mẫu App: Sổ Tay Nghiên Cứu",
    category: "studios-templates",
    description: "Interactive Midori-style archival field notebook with AI reading companion.",
    descriptionVi: "Ứng dụng sổ tay nghiên cứu giấy kem Midori tích hợp ghi chú nhanh.",
    wide: true,
    code: `<TemplateFieldNotebook locale="en" />`,
    render: (locale) => <TemplateFieldNotebook locale={locale} />,
  },
  {
    slug: "template-indie-bookstore",
    title: "Template: Indie Bookstore",
    titleVi: "Mẫu App: Hiệu Sách Độc Lập",
    category: "studios-templates",
    description: "Tactile print bookshop with cart receipt slip and rubber-stamp checkout.",
    descriptionVi: "Cửa hàng ấn phẩm độc lập với hóa đơn xưởng in và đóng mộc thanh toán.",
    wide: true,
    code: `<TemplateIndieBookstore locale="en" />`,
    render: (locale) => <TemplateIndieBookstore locale={locale} />,
  },
  {
    slug: "template-print-studio",
    title: "Template: Print Studio & Risograph Portfolio",
    titleVi: "Mẫu App: Xưởng In Riso & Thiệp Thủ Công",
    category: "studios-templates",
    description: "Risograph print studio portfolio & greeting card press room with live 2-color halftone separation preview and print run estimator.",
    descriptionVi: "Trang portfolio xưởng in Risograph & thiệp thủ công với xem trước tách màu 2 trục trực tiếp và bảng tính báo giá đặt in.",
    wide: true,
    code: `<TemplatePrintStudioPortfolio locale="en" />`,
    render: (locale) => <TemplatePrintStudioPortfolio locale={locale} />,
  },
];
