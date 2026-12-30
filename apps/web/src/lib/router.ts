import type * as React from "react";
import type { RouteId } from "../i18n/translations";

export type ParsedRoute =
  | { id: Exclude<RouteId, "doc-detail" | "not-found">; slug?: undefined; rawPath: string }
  | { id: "doc-detail"; slug: string; rawPath: string }
  | { id: "not-found"; slug?: undefined; rawPath: string };

const SIMPLE_ROUTES: Record<string, Exclude<RouteId, "doc-detail" | "not-found">> = {
  "/": "home",
  "/components": "components",
  "/blocks": "blocks",
  "/studios": "studios",
  "/templates": "templates",
  "/icons": "icons",
  "/skills": "skills",
  "/docs": "docs",
  "/releases": "releases",
};

export function getBasePath(): string {
  const base = import.meta.env.BASE_URL || "/";
  return base.endsWith("/") ? base : `${base}/`;
}

export function stripBasePath(pathname: string): string {
  const base = getBasePath();
  let stripped = pathname;
  if (base !== "/" && pathname.startsWith(base.slice(0, -1))) {
    stripped = pathname.slice(base.length - 1) || "/";
  }
  if (!stripped.startsWith("/")) stripped = `/${stripped}`;
  if (stripped.length > 1 && stripped.endsWith("/")) {
    stripped = stripped.slice(0, -1);
  }
  if (stripped.endsWith("/index.html")) {
    stripped = stripped.slice(0, -"/index.html".length) || "/";
  } else if (stripped.endsWith(".html")) {
    stripped = stripped.slice(0, -".html".length) || "/";
  }
  return stripped;
}

export function parseLocation(pathname: string, hash = "", search = ""): ParsedRoute {
  // Support legacy ?page= and #/route URLs gracefully
  const params = new URLSearchParams(search);
  const queryPage = params.get("page");
  if (queryPage && SIMPLE_ROUTES[`/${queryPage}`]) {
    return { id: SIMPLE_ROUTES[`/${queryPage}`], rawPath: `/${queryPage}` };
  }

  const hashPath = hash.replace(/^#/, "");
  if (hashPath.startsWith("/")) {
    const cleanHash = hashPath.length > 1 && hashPath.endsWith("/") ? hashPath.slice(0, -1) : hashPath;
    if (SIMPLE_ROUTES[cleanHash]) {
      return { id: SIMPLE_ROUTES[cleanHash], rawPath: cleanHash };
    }
    if (cleanHash.startsWith("/docs/")) {
      const slug = decodeURIComponent(cleanHash.slice("/docs/".length));
      if (slug) return { id: "doc-detail", slug, rawPath: cleanHash };
    }
  }

  const rel = stripBasePath(pathname);
  if (SIMPLE_ROUTES[rel]) {
    return { id: SIMPLE_ROUTES[rel], rawPath: rel };
  }
  if (rel.startsWith("/docs/")) {
    const slug = decodeURIComponent(rel.slice("/docs/".length));
    if (slug && !slug.includes("/")) {
      return { id: "doc-detail", slug, rawPath: rel };
    }
  }

  return { id: "not-found", rawPath: rel };
}

export function routeToPath(route: RouteId, slug?: string): string {
  switch (route) {
    case "home":
      return "/";
    case "doc-detail":
      return slug ? `/docs/${encodeURIComponent(slug)}` : "/docs";
    case "not-found":
      return "/404";
    default:
      return `/${route}`;
  }
}

export function hrefForPath(relPath: string): string {
  const base = getBasePath();
  const clean = relPath.startsWith("/") ? relPath.slice(1) : relPath;
  return `${base}${clean}`;
}

export function isModifiedClick(e: React.MouseEvent): boolean {
  return e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;
}
