import { describe, expect, it } from "vitest";
import { getCatalogBreakdown, rankCatalogItems } from "../lib/catalog-search";
import { parseLocation } from "../lib/router";
import type { ShowcaseEntry } from "../showcase/types";

const SAMPLE_ITEMS: ShowcaseEntry[] = [
  {
    slug: "dialog",
    title: "Dialog",
    titleVi: "Hộp Thoại",
    category: "base",
    aliases: ["modal", "popup"],
    description: "Editorial modal dialog with a close button.",
    descriptionVi: "Hộp thoại có nút đóng.",
    code: "<Dialog />",
    render: () => null,
  },
  {
    slug: "stamp-button",
    title: "Stamp Button",
    titleVi: "Nút Đóng Dấu",
    category: "print",
    description: "Rubber-stamp button impression.",
    descriptionVi: "Nút đóng mộc cao su.",
    code: "<StampButton />",
    render: () => null,
  },
  {
    slug: "action-button",
    title: "Action Button",
    titleVi: "Nút Thao Tác",
    category: "base",
    description: "Async button with loading spinner.",
    descriptionVi: "Nút bất đồng bộ.",
    code: "<ActionButton />",
    render: () => null,
  },
  {
    slug: "button",
    title: "Button",
    titleVi: "Nút Bấm Giấy (Button)",
    category: "base",
    aliases: ["btn", "cta"],
    description: "Tactile mechanical paper-press button.",
    descriptionVi: "Nút bấm giấy in.",
    code: "<Button />",
    render: () => null,
  },
  {
    slug: "drop-cap-article",
    title: "Drop Cap Article",
    titleVi: "Bài Viết Chữ Hoa Đầu Dòng",
    category: "print",
    aliases: ["pullquote", "pull-quote", "colophon"],
    description: "Literary article container.",
    descriptionVi: "Khung bài báo in.",
    code: "<DropCapArticle />",
    render: () => null,
  },
  {
    slug: "folio-styles",
    title: "Folio Styles",
    titleVi: "Hệ Thống Token",
    category: "foundation",
    description: "Core tokens.",
    descriptionVi: "Token nền tảng.",
    code: "",
    render: () => null,
  },
  {
    slug: "studio-risograph",
    title: "Risograph Studio",
    titleVi: "Xưởng In Riso",
    category: "studios-templates",
    description: "Interactive 3-drum studio.",
    descriptionVi: "Xưởng tách màu.",
    code: "",
    render: () => null,
  },
];

describe("Catalog search ranking (exact > near > alias > group > description)", () => {
  it("ranks exact slug/title match #1 ahead of near name matches and description matches", () => {
    const ranked = rankCatalogItems(SAMPLE_ITEMS, "button", "en");
    expect(ranked[0].slug).toBe("button");
    const slugs = ranked.map((i) => i.slug);
    expect(slugs.indexOf("button")).toBe(0);
    expect(slugs.indexOf("stamp-button")).toBeLessThan(slugs.indexOf("dialog"));
    expect(slugs.indexOf("action-button")).toBeLessThan(slugs.indexOf("dialog"));
  });

  it("matches aliases such as pullquote and modal accurately", () => {
    expect(rankCatalogItems(SAMPLE_ITEMS, "pullquote", "en")[0]?.slug).toBe("drop-cap-article");
    expect(rankCatalogItems(SAMPLE_ITEMS, "modal", "en")[0]?.slug).toBe("dialog");
    expect(rankCatalogItems(SAMPLE_ITEMS, "btn", "en")[0]?.slug).toBe("button");
  });

  it("computes honest taxonomy breakdown without double-counting", () => {
    const b = getCatalogBreakdown(SAMPLE_ITEMS);
    expect(b.foundation).toBe(1);
    expect(b.ui).toBe(3);
    expect(b.blocks).toBe(2);
    expect(b.studiosTemplates).toBe(1);
    expect(b.foundation + b.ui + b.blocks + b.studiosTemplates).toBe(b.total);
  });
});

describe("Router location parsing for direct static routes", () => {
  it("parses direct paths, trailing slashes, .html paths, and returns not-found for unknown paths", () => {
    expect(parseLocation("/docs/button")).toEqual({
      id: "doc-detail",
      slug: "button",
      rawPath: "/docs/button",
    });
    expect(parseLocation("/docs/button/")).toEqual({
      id: "doc-detail",
      slug: "button",
      rawPath: "/docs/button",
    });
    expect(parseLocation("/docs/button.html")).toEqual({
      id: "doc-detail",
      slug: "button",
      rawPath: "/docs/button",
    });
    expect(parseLocation("/components")).toEqual({
      id: "components",
      rawPath: "/components",
    });
    expect(parseLocation("/unknown/route")).toEqual({
      id: "not-found",
      rawPath: "/unknown/route",
    });
  });
});
