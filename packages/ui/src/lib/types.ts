export type FolioTheme =
  | "risograph"
  | "broadsheet"
  | "notebook"
  | "blueprint"
  | "zine";

export type FolioMode = "light" | "dark";

export type FolioSoundKind =
  | "page-turn"
  | "stamp-thud"
  | "paper-tear"
  | "pencil-tick"
  | "ink-click"
  | "wax-seal";

export interface FolioThemeMeta {
  id: FolioTheme;
  name: string;
  nameVi: string;
  tagline: string;
  taglineVi: string;
  paperStock: string;
  swatches: [string, string, string];
}

export const FOLIO_THEMES: readonly FolioThemeMeta[] = [
  {
    id: "risograph",
    name: "Risograph",
    nameVi: "In Lụa Riso",
    tagline: "Soy-ink overprint, halftone dot screens & micro-registration",
    taglineVi: "Mực đậu nành chồng lớp, chấm halftone & lệch bản in có chủ đích",
    paperStock: "Uncoated Warm Cotton 140gsm",
    swatches: ["#FAF5EA", "#D82482", "#2B4EA2"],
  },
  {
    id: "broadsheet",
    name: "Broadsheet",
    nameVi: "Báo In Editorial",
    tagline: "Hairline rules, literary serif hierarchy & Tufte margin notes",
    taglineVi: "Lưới cột đường mảnh, chữ serif báo chí & chú thích lề kiểu Tufte",
    paperStock: "Fine Archival Newsprint 90gsm",
    swatches: ["#FBF9F4", "#141311", "#A6262C"],
  },
  {
    id: "notebook",
    name: "Notebook",
    nameVi: "Sổ Tay Nhật Bản",
    tagline: "Midori cream stock, subtle 5mm grid, washi tape & highlighter",
    taglineVi: "Giấy kem Midori, lưới kẻ tinh tế, băng keo washi & bút dạ quang",
    paperStock: "Midori MD Cream 80gsm",
    swatches: ["#F5F2EB", "#1E2A38", "#B84432"],
  },
  {
    id: "blueprint",
    name: "Blueprint",
    nameVi: "Bản Vẽ Cyanotype",
    tagline: "Prussian cyanotype drafting grid, technical scale & title blocks",
    taglineVi: "Bản vẽ kỹ thuật xanh Phổ, lưới toạ độ & khung tên kiến trúc",
    paperStock: "Diazo Cyanotype Cotton 120gsm",
    swatches: ["#082038", "#68CCF8", "#EAF3FA"],
  },
  {
    id: "zine",
    name: "Zine",
    nameVi: "Tạp Chí Cắt Dán",
    tagline: "Recycled kraft stock, perforated stubs & vermilion ink stamps",
    taglineVi: "Giấy kraft tái chế, mép xé răng cưa & dấu mộc đỏ thủ công",
    paperStock: "Recycled Kraft Press 160gsm",
    swatches: ["#EBE1CE", "#181410", "#C42F26"],
  },
] as const;

export const FOLIO_THEME_IDS: readonly FolioTheme[] = FOLIO_THEMES.map((t) => t.id);
