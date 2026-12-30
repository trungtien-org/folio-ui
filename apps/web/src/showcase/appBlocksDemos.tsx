import * as React from "react";
import {
  AiAgentCard,
  AppShell,
  AudioArticlePlayer,
  AuthCard,
  Badge,
  Button,
  ControlCenter,
  DataFlow,
  DataTable,
  Editorial404,
  EditorialChart,
  ExecutionTrace,
  ExportPanel,
  FloatingDock,
  FocusTimer,
  FolderDeck,
  FullChat,
  KanbanBoard,
  Leaderboard,
  MarketingShowcase,
  NotificationCenter,
  PalettePicker,
  PressTerminal,
  PricingTable,
  ProjectChecklist,
  PromptLibrary,
  Questionnaire,
  StatBar,
  Timeline,
  UptimeHeatmap,
  WeatherAlmanac,
} from "@trungtien-org/folio-ui";
import type { ShowcaseEntry } from "./types";

interface PressLedgerRow {
  id: string;
  issue: string;
  material: string;
  copies: number;
  status: string;
}

const SAMPLE_LEDGER: PressLedgerRow[] = [
  { id: "r1", issue: "Issue #14 · Saigon Type", material: "Risograph 140gsm", copies: 500, status: "Press Ready" },
  { id: "r2", issue: "Issue #13 · Broadsheet", material: "Newsprint 90gsm", copies: 1200, status: "Published" },
  { id: "r3", issue: "Monograph · Cyanotype", material: "Blueprint 120gsm", copies: 300, status: "Proofing" },
  { id: "r4", issue: "Field Notes · Vol IV", material: "Midori MD 80gsm", copies: 850, status: "Published" },
  { id: "r5", issue: "Zine · Paper Craft", material: "Kraft 160gsm", copies: 400, status: "Binding" },
  { id: "r6", issue: "Index · Type Foundry", material: "Cotton 140gsm", copies: 650, status: "Published" },
];

function ExportPanelDemo() {
  const [payload, setPayload] = React.useState<{
    filename: string;
    mime: string;
    content: string;
    note?: string;
  } | null>(null);

  const handleExport = (cfg: { format: "PDF" | "PNG" | "JSX" | "JSON"; paper: string; dpi: number; cropMarks: boolean }) => {
    const base = "meridian-issue-07";
    if (cfg.format === "JSON") {
      setPayload({
        filename: `${base}.json`,
        mime: "application/json",
        content: JSON.stringify({ publication: base, ...cfg }, null, 2),
      });
    } else if (cfg.format === "JSX") {
      setPayload({
        filename: `${base}.tsx`,
        mime: "text/plain",
        content: `<PrintPreview title="${base}" bleedMm={${cfg.cropMarks ? 3 : 0}} defaultCropMarks={${cfg.cropMarks}}>\n  {/* ${cfg.paper} · ${cfg.dpi} DPI */}\n</PrintPreview>`,
      });
    } else {
      setPayload({
        filename: `${base}.${cfg.format.toLowerCase()}`,
        mime: "text/plain",
        content: `Local spec prepared for ${cfg.format}: ${cfg.paper} @ ${cfg.dpi} DPI (cropMarks=${cfg.cropMarks}).`,
        note: "Use PrintPreview for browser @page PDF printing or RisographDuotoneCanvas for real PNG download.",
      });
    }
  };

  const downloadBlob = () => {
    if (!payload) return;
    const blob = new Blob([payload.content], { type: payload.mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = payload.filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-3">
      <ExportPanel filename="meridian-issue-07" onExport={handleExport} />
      {payload && (
        <div role="status" className="folio-well p-3 space-y-2 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 folio-font-mono text-[11px]">
            <span className="font-semibold text-[var(--folio-fg)]">Generated: {payload.filename}</span>
            <div className="flex items-center gap-2">
              {(payload.filename.endsWith(".json") || payload.filename.endsWith(".tsx")) && (
                <Button size="sm" variant="outline" onClick={downloadBlob}>
                  Download file
                </Button>
              )}
              <button
                type="button"
                onClick={() => setPayload(null)}
                className="folio-focus text-[var(--folio-accent)] hover:underline bg-transparent border-0 p-0 cursor-pointer"
              >
                Clear
              </button>
            </div>
          </div>
          <pre className="m-0 p-2 bg-[var(--folio-surface)] border border-[var(--folio-rule)] folio-font-mono text-[11px] overflow-x-auto">
            {payload.content}
          </pre>
          {payload.note && <p className="m-0 text-[11px] text-[var(--folio-muted)]">{payload.note}</p>}
        </div>
      )}
    </div>
  );
}

function AuthCardDemo() {
  const [lastAuth, setLastAuth] = React.useState<string | null>(null);
  return (
    <div className="flex flex-col items-center gap-2.5">
      <AuthCard onAuthenticate={(p) => setLastAuth(`${p.mode === "signin" ? "Signed in" : "Issued card"} for ${p.email} (local demo only)`)} />
      <p role="status" className="m-0 folio-font-mono text-[11px] text-[var(--folio-muted)] text-center">
        {lastAuth ?? "Local UI demo only — synthetic reader state, no credentials transmitted."}
      </p>
    </div>
  );
}

function PricingTableDemo() {
  const [picked, setPicked] = React.useState<string | null>(null);
  return (
    <div className="space-y-3">
      <PricingTable
        onSelectTier={(tier, billing) =>
          setPicked(`Selected "${tier.name}" (${billing}, $${billing === "annual" ? tier.annual : tier.monthly}/mo) — local demo only, no payment processed.`)
        }
      />
      {picked && (
        <div role="status" className="folio-well px-3 py-2 flex flex-wrap items-center justify-between gap-2 folio-font-mono text-xs text-[var(--folio-fg)]">
          <span>{picked}</span>
          <button
            type="button"
            onClick={() => setPicked(null)}
            className="folio-focus text-[var(--folio-accent)] hover:underline bg-transparent border-0 p-0 cursor-pointer"
          >
            Reset
          </button>
        </div>
      )}
    </div>
  );
}

export const APP_BLOCKS_DEMOS: ShowcaseEntry[] = [
  // ================= DATA & OPS (8) =================
  {
    slug: "data-table",
    title: "Data Table",
    titleVi: "Bảng Sổ Cái (DataTable)",
    category: "data-ops",
    description: "Editorial ledger table with search, column sorting, row selection, and pagination.",
    descriptionVi: "Bảng số liệu sổ cái có tìm kiếm, sắp xếp cột, chọn dòng và phân trang.",
    wide: true,
    code: `<DataTable title="Press Ledger" columns={columns} data={rows} />`,
    render: () => (
      <DataTable
        title="Meridian Press Run Ledger"
        subtitle="Sort columns, search issues, and tick rows to stage press shipments"
        pageSize={4}
        columns={[
          { key: "issue", header: "Publication" },
          { key: "material", header: "Paper Stock" },
          { key: "copies", header: "Copies", align: "right" },
          {
            key: "status",
            header: "Status",
            render: (val) => (
              <Badge variant={val === "Published" ? "success" : val === "Proofing" ? "warning" : "accent"}>
                {String(val)}
              </Badge>
            ),
          },
        ]}
        data={SAMPLE_LEDGER}
      />
    ),
  },
  {
    slug: "data-flow",
    title: "Data Flow",
    titleVi: "Sơ Đồ Quy Trình Biên Tập",
    category: "data-ops",
    description: "Interactive editorial & press workflow node pipeline with stage inspection.",
    descriptionVi: "Sơ đồ quy trình xuất bản nối node có kiểm tra chi tiết từng công đoạn.",
    wide: true,
    code: `<DataFlow title="Editorial Publishing Pipeline" />`,
    render: () => <DataFlow />,
  },
  {
    slug: "kanban-board",
    title: "Kanban Board",
    titleVi: "Bảng Cột Tòa Soạn (Kanban)",
    category: "data-ops",
    description: "Newsroom Kanban board (Pitch → Copy Edit → Typesetting → Press Ready) with card movement.",
    descriptionVi: "Bảng tiến độ tòa soạn chuyển trạng thái bài viết và thêm ý tưởng trực tiếp.",
    wide: true,
    code: `<KanbanBoard />`,
    render: () => <KanbanBoard />,
  },
  {
    slug: "stat-bar",
    title: "Stat Bar",
    titleVi: "Dải Chỉ Số Biên Tập",
    category: "data-ops",
    description: "Broadsheet KPI strip with hairline column dividers and trend deltas.",
    descriptionVi: "Dải chỉ số phát hành kiểu báo in với vạch chia mảnh.",
    wide: true,
    code: `<StatBar />`,
    render: () => <StatBar />,
  },
  {
    slug: "editorial-chart",
    title: "Editorial Chart",
    titleVi: "Biểu Đồ Báo Chí (Tufte)",
    category: "data-ops",
    description: "NYT / Economist / Tufte SVG chart switching live between Bar, Line, and Sparkline modes.",
    descriptionVi: "Biểu đồ phong cách New York Times / Tufte chuyển đổi Cột, Đường và Sparkline.",
    code: `<EditorialChart defaultVariant="bar" />`,
    render: () => <EditorialChart />,
  },
  {
    slug: "uptime-heatmap",
    title: "Uptime Heatmap",
    titleVi: "Bản Đồ Nhiệt 90 Ngày Riso",
    category: "data-ops",
    description: "90-day Risograph halftone dot-screen activity & uptime grid with day inspection.",
    descriptionVi: "Lưới chấm halftone 90 ngày hiển thị tần suất in ấn kèm tooltip chi tiết.",
    code: `<UptimeHeatmap />`,
    render: () => <UptimeHeatmap />,
  },
  {
    slug: "timeline",
    title: "Timeline",
    titleVi: "Niên Biểu Xuất Bản",
    category: "data-ops",
    description: "Archival publication chronicle with hairline spine and expandable colophon notes.",
    descriptionVi: "Dòng thời gian xuất bản ấn phẩm kèm ghi chú mở rộng từng số báo.",
    code: `<Timeline title="Publication Chronicle" />`,
    render: () => <Timeline />,
  },
  {
    slug: "leaderboard",
    title: "Leaderboard",
    titleVi: "Bảng Xếp Hạng Ấn Phẩm",
    category: "data-ops",
    description: "Ranked edition leaderboard with Roman ordinal badges and ink coverage bars.",
    descriptionVi: "Bảng xếp hạng ấn phẩm bán chạy đánh số La Mã kèm thanh mực.",
    code: `<Leaderboard />`,
    render: () => <Leaderboard />,
  },

  // ================= AI & DEVELOPER (6) =================
  {
    slug: "ai-agent-card",
    title: "AI Agent Card",
    titleVi: "Thẻ Trợ Lý Biên Tập AI",
    category: "ai-dev",
    description: "Editorial AI assistant card cycling researching, citing, typesetting, and proof-ready states.",
    descriptionVi: "Thẻ trạng thái trợ lý AI tòa soạn kèm nguồn trích dẫn và thanh tiến độ.",
    code: `<AiAgentCard name="Scribe-04 Editorial Desk" initialState="citing" />`,
    render: () => <AiAgentCard />,
  },
  {
    slug: "execution-trace",
    title: "Execution Trace",
    titleVi: "Sổ Dấu Vết Thực Thi AI",
    category: "ai-dev",
    description: "Step-by-step trace ledger with timestamps, tool calls, token counts, and expandable logs.",
    descriptionVi: "Bản ghi từng bước xử lý của AI có dấu thời gian, số token và chi tiết công cụ.",
    code: `<ExecutionTrace />`,
    render: () => <ExecutionTrace />,
  },
  {
    slug: "full-chat",
    title: "Full Chat",
    titleVi: "Phòng Trao Đổi Tòa Soạn",
    category: "ai-dev",
    description: "Multi-channel newsroom & AI editorial chat with channel tabs, citations, and live composer.",
    descriptionVi: "Phòng chat đa kênh tòa soạn & trợ lý AI cho phép gửi tin nhắn thật.",
    wide: true,
    code: `<FullChat />`,
    render: () => <FullChat />,
  },
  {
    slug: "prompt-library",
    title: "Prompt Library",
    titleVi: "Tủ Phiếu Mẫu Prompt",
    category: "ai-dev",
    description: "Index-card prompt cabinet with category filtering, search, and one-click copy.",
    descriptionVi: "Tủ phiếu mẫu prompt dạng thẻ mục lục tìm nhanh và sao chép 1 chạm.",
    wide: true,
    code: `<PromptLibrary />`,
    render: () => <PromptLibrary />,
  },
  {
    slug: "press-terminal",
    title: "Press Terminal",
    titleVi: "Dòng Lệnh Xưởng In",
    category: "ai-dev",
    description: "Interactive press CLI console supporting help, status, proof, inks, theme, and clear.",
    descriptionVi: "Bảng dòng lệnh xưởng in tương tác chạy lệnh status, proof, inks trực tiếp.",
    code: `<PressTerminal />`,
    render: () => <PressTerminal />,
  },
  {
    slug: "notification-center",
    title: "Notification Center",
    titleVi: "Khay Thư Tín & Thông Báo",
    category: "ai-dev",
    description: "Correspondence & press alert tray with All/Unread filters and mark-read actions.",
    descriptionVi: "Khay thư tín tòa soạn lọc tin chưa đọc và đánh dấu đã xem.",
    code: `<NotificationCenter />`,
    render: () => <NotificationCenter />,
  },

  // ================= WORKSPACE & PRODUCTIVITY (8) =================
  {
    slug: "app-shell",
    title: "App Shell",
    titleVi: "Khung Ứng Dụng Tòa Soạn",
    category: "workspace",
    description: "Complete publishing workspace chrome: collapsible index sidebar, masthead, stage & colophon footer.",
    descriptionVi: "Khung bố cục ứng dụng hoàn chỉnh gồm thanh mục lục, măng-sét và chân trang.",
    wide: true,
    code: `<AppShell brand="MERIDIAN PRESS" issueTag="ISSUE 14" />`,
    render: () => <AppShell />,
  },
  {
    slug: "control-center",
    title: "Control Center",
    titleVi: "Bảng Chỉnh Chất Liệu Sống",
    category: "workspace",
    description: "Live press control deck wired to FolioProvider (materials, mode, paper grain, ink bleed, sound).",
    descriptionVi: "Bảng điều khiển trực tiếp 5 chất liệu giấy, hạt giấy, mực in và âm thanh.",
    wide: true,
    code: `<ControlCenter />`,
    render: () => <ControlCenter />,
  },
  {
    slug: "focus-timer",
    title: "Focus Timer",
    titleVi: "Đồng Hồ Viết Bài Pomodoro",
    category: "workspace",
    description: "Real working editorial Pomodoro chronometer with Writing/Break modes and session logbook.",
    descriptionVi: "Đồng hồ đếm ngược Pomodoro chạy thật kèm sổ nhật ký phiên viết bài.",
    code: `<FocusTimer />`,
    render: () => <FocusTimer />,
  },
  {
    slug: "project-checklist",
    title: "Project Checklist",
    titleVi: "Phiếu Kiểm Duyệt Bản In",
    category: "workspace",
    description: "Pre-press proofing checklist with pencil strikethrough marks and interactive PASS stamp.",
    descriptionVi: "Phiếu kiểm duyệt bản in trước khi xuất xưởng có gạch đầu dòng và đóng dấu PASS.",
    code: `<ProjectChecklist />`,
    render: () => <ProjectChecklist />,
  },
  {
    slug: "export-panel",
    title: "Export Panel",
    titleVi: "Bảng Xuất Bản In & Mã",
    category: "workspace",
    description: "Print & source export slip supporting PDF, PNG, JSX, and JSON with stock, DPI, and crop marks.",
    descriptionVi: "Bảng tùy chọn xuất tệp PDF, PNG, JSX, JSON kèm khổ giấy và độ phân giải DPI.",
    code: `<ExportPanel filename="meridian-issue-07" onExport={handleExport} />`,
    render: () => <ExportPanelDemo />,
  },
  {
    slug: "palette-picker",
    title: "Palette Picker",
    titleVi: "Bảng Mẫu Mực Đậu Nành Riso",
    category: "workspace",
    description: "Soy-ink duotone swatch picker with live multiply overprint preview and CSS token copy.",
    descriptionVi: "Bảng chọn 2 trục mực đậu nành Riso xem trước pha trộn multiply và sao chép CSS.",
    code: `<PalettePicker />`,
    render: () => <PalettePicker />,
  },
  {
    slug: "audio-article-player",
    title: "Audio Article Player",
    titleVi: "Trình Phát Báo Nói & Sóng Âm",
    category: "workspace",
    description: "Editorial narrated article player with scrubbable ink waveform and playback speed toggle.",
    descriptionVi: "Trình phát bản đọc báo / podcast biên tập kèm sóng âm tua trực tiếp.",
    code: `<AudioArticlePlayer />`,
    render: () => <AudioArticlePlayer />,
  },
  {
    slug: "questionnaire",
    title: "Questionnaire",
    titleVi: "Phiếu Khảo Sát Độc Giả",
    category: "workspace",
    description: "Multi-step reader survey card with progress rule and stamped filing receipt.",
    descriptionVi: "Phiếu khảo sát độc giả nhiều bước kèm biên nhận đóng dấu khi hoàn tất.",
    code: `<Questionnaire />`,
    render: () => <Questionnaire />,
  },

  // ================= SAAS, MARKETING & DELIGHT (7) =================
  {
    slug: "pricing-table",
    title: "Pricing Table",
    titleVi: "Bảng Gói Đăng Ký Ấn Phẩm",
    category: "saas-delight",
    description: "Subscription & SaaS pricing table with Monthly/Annual toggle and highlighted Patron tier.",
    descriptionVi: "Bảng giá gói đọc báo / SaaS chuyển đổi Tháng/Năm nổi bật gói ấn phẩm in.",
    wide: true,
    code: `<PricingTable onSelectTier={handleSelect} />`,
    render: () => <PricingTableDemo />,
  },
  {
    slug: "marketing-showcase",
    title: "Marketing Showcase",
    titleVi: "Trang Giới Thiệu Kiểu Báo Chí",
    category: "saas-delight",
    description: "Broadsheet feature showcase with numbered columns, pull quote, and install bar.",
    descriptionVi: "Trang bìa giới thiệu sản phẩm kiểu báo in chia cột đánh số và trích dẫn nổi bật.",
    wide: true,
    code: `<MarketingShowcase />`,
    render: () => <MarketingShowcase />,
  },
  {
    slug: "editorial-404",
    title: "Editorial 404",
    titleVi: "Trang 404 Thất Lạc Kho Lưu Trữ",
    category: "saas-delight",
    description: "Interactive 'Missing Folio Leaf' 404 sheet with drawer clues and errata rubber stamp.",
    descriptionVi: "Trang 404 'Trang báo bị thất lạc' có nút lật hồ sơ và đóng dấu báo thiếu tương tác.",
    wide: true,
    code: `<Editorial404 />`,
    render: () => <Editorial404 />,
  },
  {
    slug: "auth-card",
    title: "Auth Card",
    titleVi: "Thẻ Thư Viện Độc Giả (Auth)",
    category: "saas-delight",
    description: "Archival reader borrower card with Sign In / Issue Card toggle and stamp verification.",
    descriptionVi: "Thẻ đăng nhập / cấp thẻ thư viện độc giả có số hiệu lưu trữ.",
    code: `<AuthCard publication="MERIDIAN ARCHIVE LIBRARY" onAuthenticate={handleAuth} />`,
    render: () => <AuthCardDemo />,
  },
  {
    slug: "weather-almanac",
    title: "Weather Almanac",
    titleVi: "Niên Giám Thời Tiết Báo In",
    category: "saas-delight",
    description: "Classical newspaper almanac weather & barometric report with Saigon/Hanoi/Kyoto switcher.",
    descriptionVi: "Bản tin thời tiết kiểu niên giám báo in cổ điển kèm dự báo 5 ngày.",
    code: `<WeatherAlmanac />`,
    render: () => <WeatherAlmanac />,
  },
  {
    slug: "folder-deck",
    title: "Folder Deck",
    titleVi: "Tập Bìa Hồ Sơ Manila",
    category: "saas-delight",
    description: "Stacked Manila archival folders with clickable staggered index tabs and enclosed file list.",
    descriptionVi: "Tập bìa hồ sơ Manila có tai phân loại xếp tầng bấm mở từng tập tài liệu.",
    code: `<FolderDeck />`,
    render: () => <FolderDeck />,
  },
  {
    slug: "floating-dock",
    title: "Floating Dock",
    titleVi: "Thanh Văn Phòng Phẩm Nổi",
    category: "saas-delight",
    description: "Tactile stationery floating toolbar dock with pen, ruler, stamp, loupe, and soy-ink tools.",
    descriptionVi: "Thanh công cụ văn phòng phẩm nổi với bút máy, thước kẻ, con dấu và kính lúp.",
    code: `<FloatingDock />`,
    render: () => (
      <div className="flex justify-center py-3">
        <FloatingDock />
      </div>
    ),
  },
];
