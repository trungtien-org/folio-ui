export type Locale = "en" | "vi";

export type RouteId =
  | "home"
  | "components"
  | "studios"
  | "templates"
  | "icons"
  | "skills"
  | "docs";

export const NAV_ITEMS: readonly { id: RouteId; en: string; vi: string }[] = [
  { id: "home", en: "Press Front", vi: "Trang Nhất" },
  { id: "components", en: "Components", vi: "Thành Phần" },
  { id: "studios", en: "Studios", vi: "Xưởng In" },
  { id: "templates", en: "Templates", vi: "Mẫu Ứng Dụng" },
  { id: "icons", en: "Icons", vi: "Biểu Tượng" },
  { id: "skills", en: "AI & MCP", vi: "AI & MCP" },
  { id: "docs", en: "Docs", vi: "Tài Liệu" },
] as const;

export const COPY = {
  en: {
    editionTag: "EDITION 2.1 · 5 DISTINCT PHYSICAL PRINT MATERIALS",
    heroTitle: "Tactile print, paper craft & editorial UI for the modern web.",
    heroSubtitle:
      "One unified non-pixel React component API transforming across 5 truly distinct paper & print artifacts — Risograph soy-ink overprint, Broadsheet newspaper press, Japanese Midori Notebook, Prussian Cyanotype Blueprint, and DIY Kraft Zine.",
    ctaCatalog: "Explore 105 Live Items",
    ctaStudios: "Open Print Studios",
    ctaTemplates: "Live Full-App Templates",
    materialsTitle: "Five Physical Print Artifacts, Not Five Color Swaps",
    materialsSubtitle:
      "Every card below renders as a distinct physical medium inside its own <FolioProvider target=\"self\"> stage — paper grain, borders, shadows, typography, and print ornaments all transform together.",
    typographyTitle: "Bilingual Editorial Typography (EN / VI Excellence)",
    typographySubtitle:
      "Verified four-voice font stack engineered so stacked Vietnamese diacritics (ế, ắ, ộ, ử) breathe effortlessly alongside classical Latin editorial serifs.",
    distributionTitle: "Dual Distribution & AI-Native Ecosystem",
    distributionSubtitle:
      "Install as a standalone npm package, scaffold copy-owned components via @folio-ui/cli or shadcn Registry JSON, or connect your AI agent directly to the built-in stdio MCP server.",
    footerNote:
      "Typeset in Fraunces, Source Serif 4, Be Vietnam Pro & IBM Plex Mono · Open-source MIT · trungtien-org/folio-ui",
  },
  vi: {
    editionTag: "ẤN BẢN 2.1 · 5 ẤN PHẨM GIẤY & KỸ THUẬT IN TÁCH BIỆT",
    heroTitle: "Thư viện UI chất liệu giấy, in ấn & biên tập thủ công cho web hiện đại.",
    heroSubtitle:
      "Một API React thống nhất — tuyệt đối không pixel art — biến hóa toàn diện thành 5 ấn phẩm vật lý khác hẳn nhau: In Lụa Riso lệch bản in, Báo In Broadsheet kẻ đôi, Sổ Tay Midori băng keo washi, Bản Vẽ Cyanotype xanh Phổ và Tạp Chí Kraft Zine cắt dán.",
    ctaCatalog: "Khám Phá 105 Thành Phần Sống",
    ctaStudios: "Mở Xưởng In Tương Tác",
    ctaTemplates: "Xem 3 Mẫu Ứng Dụng",
    materialsTitle: "Năm Ấn Phẩm Vật Lý Khác Hẳn Nhau — Không Chỉ Đổi Màu",
    materialsSubtitle:
      "Mỗi thẻ bên dưới tự thể hiện nguyên bản một chất liệu in ấn trong sân khấu cô lập <FolioProvider target=\"self\"> — nhấn vào bất kỳ ấn phẩm nào để biến hình toàn bộ 105 component.",
    typographyTitle: "Kiểu Chữ Biên Tập Song Ngữ (Tối Ưu Dấu Tiếng Việt)",
    typographySubtitle:
      "Bộ 4 phông chữ đã kiểm chứng giúp các dấu thanh xếp tầng tiếng Việt (ế, ắ, ộ, ử, ơ, ư) thoáng nét, sang trọng như bản in chì cao cấp.",
    distributionTitle: "Phân Phối Kép & Hệ Sinh Thái AI-Native",
    distributionSubtitle:
      "Cài trực tiếp qua gói npm độc lập, kéo mã nguồn từng component bằng @folio-ui/cli hoặc shadcn Registry JSON, hoặc kết nối AI agent vào máy chủ stdio MCP tích hợp sẵn.",
    footerNote:
      "Sắp chữ bằng Fraunces, Source Serif 4, Be Vietnam Pro & IBM Plex Mono · Mã nguồn mở MIT · trungtien-org/folio-ui",
  },
} as const;
