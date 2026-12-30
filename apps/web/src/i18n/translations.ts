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
}[] = [
  { id: "home", path: "/", en: "Press Front", vi: "Trang Nhất" },
  { id: "components", path: "/components", en: "Components", vi: "Thành Phần" },
  { id: "blocks", path: "/blocks", en: "Blocks", vi: "Khối In" },
  { id: "studios", path: "/studios", en: "Studios", vi: "Xưởng In" },
  { id: "templates", path: "/templates", en: "Templates", vi: "Mẫu Ứng Dụng" },
  { id: "icons", path: "/icons", en: "Icons", vi: "Biểu Tượng" },
  { id: "skills", path: "/skills", en: "AI & MCP", vi: "AI & MCP" },
  { id: "docs", path: "/docs", en: "Docs", vi: "Tài Liệu" },
  { id: "releases", path: "/releases", en: "Releases", vi: "Phát Hành" },
] as const;

export const PAGE_TITLES: Record<
  Exclude<RouteId, "doc-detail">,
  { en: string; vi: string }
> = {
  home: {
    en: "Folio UI v2.4 — Tactile Print, Paper & Editorial UI",
    vi: "Folio UI v2.4 — Thư Viện UI Chất Liệu Giấy & In Ấn",
  },
  components: {
    en: "All 118 Live Components · Folio UI",
    vi: "Toàn Bộ 118 Thành Phần Sống · Folio UI",
  },
  blocks: {
    en: "50 Tactile Print Blocks & Studios · Folio UI",
    vi: "50 Khối In Ấn & Xưởng Tương Tác · Folio UI",
  },
  studios: {
    en: "Interactive Print Studios · Folio UI",
    vi: "Xưởng In Tương Tác · Folio UI",
  },
  templates: {
    en: "4 Full-App Print Templates · Folio UI",
    vi: "4 Mẫu Ứng Dụng In Ấn Hoàn Chỉnh · Folio UI",
  },
  icons: {
    en: "52 Editorial Ink Icons · Folio UI",
    vi: "52 Biểu Tượng Mực In · Folio UI",
  },
  skills: {
    en: "AI Skills & Standalone MCP Server · Folio UI",
    vi: "Kỹ Năng AI & Máy Chủ MCP · Folio UI",
  },
  docs: {
    en: "Documentation, Tokens & Guides · Folio UI",
    vi: "Tài Liệu Kỹ Thuật & Hướng Dẫn · Folio UI",
  },
  releases: {
    en: "Releases & Changelog (v2.4.0) · Folio UI",
    vi: "Lịch Sử Phát Hành (v2.4.0) · Folio UI",
  },
  "not-found": {
    en: "404 Page Not Found · Folio UI",
    vi: "404 Không Tìm Thấy Trang · Folio UI",
  },
};

export const COPY = {
  en: {
    editionTag: "EDITION 2.4 · 5 DISTINCT PHYSICAL PRINT MATERIALS",
    heroTitle: "Tactile print, paper craft & editorial UI for the modern web.",
    heroSubtitle:
      "One unified non-pixel React 19 component API transforming across 5 truly distinct paper & print artifacts — Risograph soy-ink overprint, Broadsheet newspaper press, Japanese Midori Notebook, Prussian Cyanotype Blueprint, and DIY Kraft Zine.",
    ctaCatalog: "Explore 118 Live Items",
    ctaStudios: "Open Print Studios",
    ctaTemplates: "4 Full-App Templates",
    materialsTitle: "Five Physical Print Artifacts, Not Five Color Swaps",
    materialsSubtitle:
      "Every card below renders as a distinct physical medium inside its own <FolioProvider target=\"self\"> stage — paper grain, borders, shadows, typography, and print ornaments all transform together.",
    typographyTitle: "Bilingual Editorial Typography (EN / VI Excellence)",
    typographySubtitle:
      "Verified four-voice font stack engineered so stacked Vietnamese diacritics (ế, ắ, ộ, ử) breathe effortlessly alongside classical Latin editorial serifs.",
    distributionTitle: "Working Registry-First Install & AI-Native Ecosystem",
    distributionSubtitle:
      "Install copy-owned components today via shadcn Registry JSON (zero relative import issues), or build the scoped @trungtien-org/folio-ui package & standalone MCP server from GitHub/tarball.",
    footerNote:
      "Folio UI v2.4.0 · Typeset in Fraunces, Newsreader, Source Serif 4, Be Vietnam Pro & IBM Plex Mono · MIT · trungtien-org/folio-ui",
    skipToContent: "Skip to main content",
  },
  vi: {
    editionTag: "ẤN BẢN 2.4 · 5 ẤN PHẨM GIẤY & KỸ THUẬT IN TÁCH BIỆT",
    heroTitle: "Thư viện UI chất liệu giấy, in ấn & biên tập thủ công cho web hiện đại.",
    heroSubtitle:
      "Một API React 19 thống nhất — tuyệt đối không pixel art — biến hóa toàn diện thành 5 ấn phẩm vật lý khác hẳn nhau: In Lụa Riso lệch bản in, Báo In Broadsheet kẻ đôi, Sổ Tay Midori băng keo washi, Bản Vẽ Cyanotype xanh Phổ và Tạp Chí Kraft Zine cắt dán.",
    ctaCatalog: "Khám Phá 118 Thành Phần Sống",
    ctaStudios: "Mở Xưởng In Tương Tác",
    ctaTemplates: "Xem 4 Mẫu Ứng Dụng",
    materialsTitle: "Năm Ấn Phẩm Vật Lý Khác Hẳn Nhau — Không Chỉ Đổi Màu",
    materialsSubtitle:
      "Mỗi thẻ bên dưới tự thể hiện nguyên bản một chất liệu in ấn trong sân khấu cô lập <FolioProvider target=\"self\"> — nhấn vào bất kỳ ấn phẩm nào để biến hình toàn bộ 118 component.",
    typographyTitle: "Kiểu Chữ Biên Tập Song Ngữ (Tối Ưu Dấu Tiếng Việt)",
    typographySubtitle:
      "Bộ 4 phông chữ đã kiểm chứng giúp các dấu thanh xếp tầng tiếng Việt (ế, ắ, ộ, ử, ơ, ư) thoáng nét, sang trọng như bản in chì cao cấp.",
    distributionTitle: "Cài Trực Tiếp Qua shadcn Registry & Hệ Sinh Thái AI-Native",
    distributionSubtitle:
      "Kéo mã nguồn component chạy thật ngay hôm nay bằng npx shadcn@latest add, hoặc dùng gói có scope @trungtien-org/folio-ui cùng CLI/MCP chạy độc lập từ GitHub/tarball.",
    footerNote:
      "Folio UI v2.4.0 · Sắp chữ bằng Fraunces, Newsreader, Source Serif 4, Be Vietnam Pro & IBM Plex Mono · MIT · trungtien-org/folio-ui",
    skipToContent: "Bỏ qua tới nội dung chính",
  },
} as const;
