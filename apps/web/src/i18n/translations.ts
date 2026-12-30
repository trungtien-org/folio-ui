export type Locale = "en" | "vi";

export type RouteId =
  | "home"
  | "components"
  | "blocks"
  | "studios"
  | "templates"
  | "icons"
  | "skills"
  | "docs"
  | "doc-detail"
  | "releases"
  | "not-found";

export const NAV_ITEMS: readonly {
  id: Exclude<RouteId, "doc-detail" | "not-found">;
  path: string;
  en: string;
  vi: string;
  desktop?: boolean;
}[] = [
  { id: "home", path: "/", en: "Issue", vi: "Số báo", desktop: true },
  { id: "components", path: "/components", en: "Components", vi: "Thành phần", desktop: true },
  { id: "blocks", path: "/blocks", en: "Blocks", vi: "Khối in", desktop: true },
  { id: "studios", path: "/studios", en: "Studios", vi: "Xưởng in", desktop: true },
  { id: "templates", path: "/templates", en: "Templates", vi: "Mẫu app", desktop: true },
  { id: "icons", path: "/icons", en: "Icons", vi: "Biểu tượng", desktop: true },
  { id: "docs", path: "/docs", en: "Docs", vi: "Tài liệu", desktop: true },
  { id: "skills", path: "/skills", en: "AI & MCP", vi: "AI & MCP", desktop: true },
  { id: "releases", path: "/releases", en: "Releases", vi: "Phát hành", desktop: false },
] as const;

export const PAGE_TITLES: Record<
  Exclude<RouteId, "doc-detail">,
  { en: string; vi: string }
> = {
  home: {
    en: "Folio UI — Tactile Print, Paper & Editorial UI",
    vi: "Folio UI — Thư Viện UI Chất Liệu Giấy & In Ấn",
  },
  components: {
    en: "Catalog · Folio UI",
    vi: "Danh Mục · Folio UI",
  },
  blocks: {
    en: "Editorial & Print Blocks · Folio UI",
    vi: "Khối In Ấn & Biên Tập · Folio UI",
  },
  studios: {
    en: "Interactive Print Studios · Folio UI",
    vi: "Xưởng In Tương Tác · Folio UI",
  },
  templates: {
    en: "Full-App Editorial Templates · Folio UI",
    vi: "Mẫu Ứng Dụng In Ấn · Folio UI",
  },
  icons: {
    en: "Editorial Ink Icons · Folio UI",
    vi: "Biểu Tượng Mực In · Folio UI",
  },
  skills: {
    en: "AI Skills & Standalone MCP Server · Folio UI",
    vi: "Kỹ Năng AI & Máy Chủ MCP · Folio UI",
  },
  docs: {
    en: "Documentation & Tokens · Folio UI",
    vi: "Tài Liệu Kỹ Thuật & Token · Folio UI",
  },
  releases: {
    en: "Releases & Changelog · Folio UI",
    vi: "Lịch Sử Phát Hành · Folio UI",
  },
  "not-found": {
    en: "404 Page Not Found · Folio UI",
    vi: "404 Không Tìm Thấy Trang · Folio UI",
  },
};

export const PAGE_DESCRIPTIONS: Record<
  Exclude<RouteId, "doc-detail">,
  { en: string; vi: string }
> = {
  home: {
    en: "Tactile print, paper craft & editorial component library for React 19 and Tailwind CSS v4 across 5 physical materials.",
    vi: "Thư viện UI chất liệu giấy, in ấn & biên tập cho React 19 và Tailwind CSS v4 trên 5 ấn phẩm vật lý.",
  },
  components: {
    en: "Browse live interactive previews of Folio UI foundation tokens, UI components, editorial blocks, studios & templates.",
    vi: "Khám phá trực tiếp nền tảng token, thành phần UI, khối biên tập, xưởng in và mẫu ứng dụng của Folio UI.",
  },
  blocks: {
    en: "Tactile print, magazine editorial, data, workspace, studio, and full-app template blocks.",
    vi: "Các khối in ấn đặc trưng, bố cục tạp chí, dữ liệu, xưởng in và mẫu ứng dụng hoàn chỉnh.",
  },
  studios: {
    en: "Interactive browser studios for Risograph drum separation, editorial layouts, and custom stamps or wax seals.",
    vi: "Ba xưởng chế tác trực tiếp trên trình duyệt: tách màu Riso, dàn trang báo in và khắc dấu mộc/sáp.",
  },
  templates: {
    en: "Four full-app editorial and print templates built with Folio UI components.",
    vi: "Bốn mẫu ứng dụng in ấn và biên tập hoàn chỉnh xây bằng Folio UI.",
  },
  icons: {
    en: "Hand-crafted 24×24 editorial, printmaking, stationery, and drafting SVG ink icons.",
    vi: "Bộ biểu tượng SVG nét mực 24×24 dành riêng cho biên tập, in ấn, văn phòng phẩm và bản vẽ.",
  },
  skills: {
    en: "Standalone CLI, modular folio-* AI skills, llms.txt, and stdio JSON-RPC 2.0 MCP server.",
    vi: "CLI chạy độc lập, bộ kỹ năng AI folio-*, llms.txt và máy chủ stdio MCP.",
  },
  docs: {
    en: "Installation via shadcn Registry JSON, Tailwind CSS v4 setup, material tokens, SSR, and accessibility notes.",
    vi: "Hướng dẫn cài đặt qua shadcn Registry JSON, cấu hình Tailwind CSS v4, token chất liệu, SSR và khả năng truy cập.",
  },
  releases: {
    en: "Version ledger and release notes for Folio UI.",
    vi: "Nhật ký phiên bản và lịch sử nâng cấp của Folio UI.",
  },
  "not-found": {
    en: "Requested Folio UI route was not found.",
    vi: "Đường dẫn Folio UI yêu cầu không tồn tại.",
  },
};

export const COPY = {
  en: {
    publicationName: "FOLIO REVIEW",
    editionNumber: "ISSUE NO. 07 · WINTER 2026",
    editionLocation: "SAIGON — KYOTO · FIVE PRESS STOCKS",
    leadSection: "LEAD ESSAY · PAPER & SOFTWARE",
    leadHeadline: "Paper That Remembers Ink",
    leadStandfirst:
      "Uncoated cotton fibers, crisp hairline rules, and unhurried typographic measure turn web interfaces into publications worth reading.",
    readEssay: "Read the spread",
    ctaCatalog: "Browse catalog",
    ctaDocs: "Documentation",
    tocTitle: "In This Issue",
    pressStocksTitle: "Press Stocks",
    pressStocksHint: "Switch stock to re-typeset this issue live",
    quickFindLabel: "Component index",
    quickFindPlaceholder: "Find button, footnote, print-preview...",
    colophonTitle: "Colophon & Developer Install",
    colophonSubtitle:
      "Install copy-owned components via shadcn Registry JSON, or work with the scoped @trungtien-org/folio-ui package, CLI, and stdio MCP server.",
    footerNote:
      "Folio UI · Typeset in Fraunces, Newsreader, Source Serif 4, Be Vietnam Pro & IBM Plex Mono · MIT",
    skipToContent: "Skip to main content",
  },
  vi: {
    publicationName: "TẠP CHÍ FOLIO",
    editionNumber: "SỐ 07 · ĐÔNG 2026",
    editionLocation: "SÀI GÒN — KYOTO · NĂM CHẤT LIỆU IN",
    leadSection: "BÀI CHỦ LỰC · GIẤY & PHẦN MỀM",
    leadHeadline: "Giấy Giữ Mực",
    leadStandfirst:
      "Thớ cotton không tráng phủ, đường kẻ mảnh tiết chế và nhịp chữ chuẩn mực biến giao diện web thành một ấn phẩm thực sự đáng đọc.",
    readEssay: "Đọc trang đôi",
    ctaCatalog: "Danh mục",
    ctaDocs: "Tài liệu",
    tocTitle: "Mục Lục Số 07",
    pressStocksTitle: "Chọn Chất Liệu In",
    pressStocksHint: "Đổi chất liệu để thấy cùng bài viết dàn trang khác ngay lập tức",
    quickFindLabel: "Tra cứu thành phần",
    quickFindPlaceholder: "Tìm button, footnote, print-preview...",
    colophonTitle: "Bản Quyền In & Cài Đặt Cho Lập Trình Viên",
    colophonSubtitle:
      "Kéo mã nguồn chạy thật bằng npx shadcn@latest add, hoặc dùng gói @trungtien-org/folio-ui cùng CLI và máy chủ stdio MCP.",
    footerNote:
      "Folio UI · Sắp chữ bằng Fraunces, Newsreader, Source Serif 4, Be Vietnam Pro & IBM Plex Mono · MIT",
    skipToContent: "Bỏ qua tới nội dung chính",
  },
} as const;
