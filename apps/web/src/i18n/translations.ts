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
    editionTag: "EDITION 1.0 · REACT 19 + TAILWIND V4 + BASE UI",
    heroTitle: "Tactile print, paper craft & editorial UI for the modern web.",
    heroSubtitle:
      "One unified non-pixel React component API transforming across 5 physical paper & print materials — Risograph, Broadsheet, Notebook, Blueprint, and Zine — in Light & Dark modes.",
    ctaCatalog: "Explore 58 Registry Items",
    ctaStudios: "Open Print Studios",
    ctaTemplates: "Live Full-App Templates",
    materialsTitle: "Five Physical Materials, One Unified API",
    materialsSubtitle:
      "Each card below runs inside an isolated <FolioProvider target=\"self\"> stage — click any material to switch the entire publication live.",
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
    editionTag: "ẤN BẢN 1.0 · REACT 19 + TAILWIND V4 + BASE UI",
    heroTitle: "Thư viện UI chất liệu giấy, in ấn & biên tập thủ công cho web hiện đại.",
    heroSubtitle:
      "Một API React thống nhất — tuyệt đối không pixel art — chuyển đổi mượt qua 5 chất liệu giấy và in ấn: In Lụa Riso, Báo In Broadsheet, Sổ Tay Nhật Bản, Bản Vẽ Cyanotype và Tạp Chí Zine ở cả chế độ Sáng & Tối.",
    ctaCatalog: "Khám Phá 58 Registry Items",
    ctaStudios: "Mở Xưởng In Tương Tác",
    ctaTemplates: "Xem 3 Mẫu Ứng Dụng",
    materialsTitle: "Năm Chất Liệu Giấy, Một API Thống Nhất",
    materialsSubtitle:
      "Mỗi thẻ bên dưới chạy trong sân khấu cô lập <FolioProvider target=\"self\"> — nhấn vào bất kỳ chất liệu nào để áp dụng cho toàn bộ trang.",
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
