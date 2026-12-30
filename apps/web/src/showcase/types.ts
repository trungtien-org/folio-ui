import type * as React from "react";
import type { Locale } from "../i18n/translations";

export type ShowcaseCategory =
  | "foundation"
  | "base"
  | "micro-craft"
  | "print"
  | "data-ops"
  | "ai-dev"
  | "workspace"
  | "saas-delight"
  | "studios-templates";

export interface ShowcaseEntry {
  slug: string;
  title: string;
  titleVi: string;
  category: ShowcaseCategory;
  description: string;
  descriptionVi: string;
  aliases?: readonly string[];
  wide?: boolean;
  code: string;
  render: (locale: Locale) => React.ReactNode;
}

export const SHOWCASE_CATEGORIES: readonly {
  id: ShowcaseCategory;
  en: string;
  vi: string;
}[] = [
  { id: "base", en: "Base UI", vi: "Base UI" },
  { id: "micro-craft", en: "Micro-Craft", vi: "Vi Tương Tác" },
  { id: "print", en: "Editorial & Print", vi: "Biên Tập & In Ấn" },
  { id: "data-ops", en: "Data & Ops", vi: "Dữ Liệu & Vận Hành" },
  { id: "ai-dev", en: "AI & Developer", vi: "AI & Lập Trình" },
  { id: "workspace", en: "Workspace", vi: "Không Gian Làm Việc" },
  { id: "saas-delight", en: "SaaS & Delight", vi: "SaaS & Tương Tác" },
  { id: "studios-templates", en: "Studios & Templates", vi: "Xưởng In & Mẫu App" },
  { id: "foundation", en: "Foundation", vi: "Nền Tảng" },
] as const;
