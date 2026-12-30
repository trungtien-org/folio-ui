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
  { id: "home", path: "/", en: "Home", vi: "Trang chủ", desktop: true },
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
    editionTag: "5 PRINT MATERIALS · REACT 19 + TAILWIND V4",
    heroTitle: "Tactile print, paper craft & editorial UI for the modern web.",
    heroSubtitle:
      "One React 19 API that shifts across five physical print artifacts — Risograph, Broadsheet, Midori Notebook, Cyanotype Blueprint, and Kraft Zine — with calm editorial typography and real shadcn Registry installs.",
    ctaCatalog: "Explore Catalog",
    ctaDocs: "Read Docs",
    ctaStudios: "Print Studios",
    materialsTitle: "Five Physical Print Artifacts, Not Five Color Swaps",
    materialsSubtitle:
      "Each specimen runs inside an isolated <FolioProvider target=\"self\"> stage — select any material to transform the entire showcase.",
    typographyTitle: "Bilingual Editorial Typography (EN / VI)",
    typographySubtitle:
      "Four-voice type stack engineered so stacked Vietnamese diacritics (ế, ắ, ộ, ử) sit effortlessly beside classical serif prose.",
    distributionTitle: "Registry-First Install & AI-Native Tooling",
    distributionSubtitle:
      "Install copy-owned components directly via shadcn Registry JSON, or use the scoped @trungtien-org/folio-ui package, CLI, and stdio MCP server.",
    footerNote:
      "Folio UI · Typeset in Fraunces, Newsreader, Source Serif 4, Be Vietnam Pro & IBM Plex Mono · MIT",
    skipToContent: "Skip to main content",
  },
  vi: {
    editionTag: "5 CHẤT LIỆU IN · REACT 19 + TAILWIND V4",
    heroTitle: "Giao diện chất liệu giấy, in ấn & biên tập tạp chí cho web hiện đại.",
    heroSubtitle:
      "Một API React 19 thống nhất chuyển hóa trọn vẹn qua 5 ấn phẩm vật lý — In Lụa Riso, Báo In Broadsheet, Sổ Tay Midori, Bản Vẽ Cyanotype và Kraft Zine — chữ tiếng Việt sắc nét và cài trực tiếp qua shadcn Registry.",
    ctaCatalog: "Khám phá danh mục",
    ctaDocs: "Đọc tài liệu",
    ctaStudios: "Xưởng in",
    materialsTitle: "Năm Ấn Phẩm Vật Lý — Không Chỉ Đổi Bảng Màu",
    materialsSubtitle:
      "Mỗi mẫu bên dưới chạy độc lập trong <FolioProvider target=\"self\"> — nhấn để áp dụng chất liệu cho toàn bộ trang.",
    typographyTitle: "Kiểu Chữ Biên Tập Song Ngữ (EN / VI)",
    typographySubtitle:
      "Bộ 4 phông chữ giúp dấu thanh xếp tầng tiếng Việt (ế, ắ, ộ, ử, ơ, ư) thoáng nét, cân đối bên cạnh phông serif cổ điển.",
    distributionTitle: "Cài Qua shadcn Registry & Hệ Công Cụ AI-Native",
    distributionSubtitle:
      "Kéo mã nguồn chạy thật bằng npx shadcn@latest add, hoặc dùng gói có scope @trungtien-org/folio-ui cùng CLI và máy chủ stdio MCP.",
    footerNote:
      "Folio UI · Sắp chữ bằng Fraunces, Newsreader, Source Serif 4, Be Vietnam Pro & IBM Plex Mono · MIT",
    skipToContent: "Bỏ qua tới nội dung chính",
  },
} as const;
