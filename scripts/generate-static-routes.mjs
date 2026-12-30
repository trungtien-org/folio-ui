#!/usr/bin/env node
/**
 * Generates real static HTML entrypoints (HTTP 200 without SPA fallback)
 * for every public Folio UI route in apps/web/dist/:
 *   - / (updates dist/index.html)
 *   - /components, /blocks, /studios, /templates, /icons, /skills, /docs, /releases
 *   - /docs/<slug> for every item in apps/web/public/r/registry.json
 *
 * Emits both <route>.html and <route>/index.html so both extensionless
 * (/folio-ui/docs/button) and trailing-slash (/folio-ui/docs/button/)
 * requests return HTTP 200 on GitHub Pages and static servers, while
 * unknown routes genuinely return HTTP 404 via dist/404.html.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST_DIR = path.join(ROOT, "apps", "web", "dist");
const REGISTRY_PATH = path.join(ROOT, "apps", "web", "public", "r", "registry.json");

const SITE_ORIGIN = (
  process.env.FOLIO_REGISTRY_BASE_URL || "https://trungtien-org.github.io/folio-ui"
).replace(/\/+$/, "");

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeAttr(value) {
  return escapeHtml(value);
}

function replaceMeta(html, { title, description, canonical, bodyHtml }) {
  let out = html;
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeAttr(description)}" />`,
  );
  out = out.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapeAttr(canonical)}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeAttr(title)}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeAttr(description)}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapeAttr(canonical)}" />`,
  );
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeAttr(title)}" />`,
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeAttr(description)}" />`,
  );
  out = out.replace(
    /<div id="root"><\/div>/,
    `<div id="root">${bodyHtml}</div>`,
  );
  return out;
}

function buildStaticShell({ heading, kicker, description, baseHref, extraHtml = "" }) {
  return [
    `<main data-folio-static-shell="true" style="max-width:72rem;margin:0 auto;padding:2.5rem 1.5rem;font-family:var(--folio-font-sans,system-ui,sans-serif)">`,
    kicker
      ? `<p style="font-size:0.75rem;letter-spacing:0.12em;text-transform:uppercase;opacity:0.75;margin:0 0 0.5rem">${escapeHtml(kicker)}</p>`
      : "",
    `<h1 style="font-size:2rem;line-height:1.15;margin:0 0 0.75rem">${escapeHtml(heading)}</h1>`,
    `<p style="max-width:44rem;line-height:1.6;opacity:0.85;margin:0 0 1.25rem">${escapeHtml(description)}</p>`,
    extraHtml,
    `<nav aria-label="Primary" style="display:flex;flex-wrap:wrap;gap:1rem;font-size:0.875rem;margin-top:1.5rem">`,
    `<a href="${baseHref}">Home</a>`,
    `<a href="${baseHref}components">Components</a>`,
    `<a href="${baseHref}blocks">Blocks</a>`,
    `<a href="${baseHref}studios">Studios</a>`,
    `<a href="${baseHref}templates">Templates</a>`,
    `<a href="${baseHref}icons">Icons</a>`,
    `<a href="${baseHref}docs">Docs</a>`,
    `<a href="${baseHref}skills">AI &amp; MCP</a>`,
    `<a href="${baseHref}releases">Releases</a>`,
    `</nav>`,
    `</main>`,
  ].join("");
}

function writeRoute(routePath, html) {
  const clean = routePath.replace(/^\/+|\/+$/g, "");
  if (!clean) {
    fs.writeFileSync(path.join(DIST_DIR, "index.html"), html, "utf8");
    return;
  }

  // Write both <route>/index.html and <route>.html
  const dirTarget = path.join(DIST_DIR, clean);
  fs.mkdirSync(dirTarget, { recursive: true });
  fs.writeFileSync(path.join(dirTarget, "index.html"), html, "utf8");

  const fileTarget = path.join(DIST_DIR, `${clean}.html`);
  fs.mkdirSync(path.dirname(fileTarget), { recursive: true });
  fs.writeFileSync(fileTarget, html, "utf8");
}

function main() {
  const indexPath = path.join(DIST_DIR, "index.html");
  if (!fs.existsSync(indexPath)) {
    console.error(`[generate-static-routes] Missing ${indexPath}. Run vite build first.`);
    process.exit(1);
  }
  if (!fs.existsSync(REGISTRY_PATH)) {
    console.error(`[generate-static-routes] Missing ${REGISTRY_PATH}. Run build:registry first.`);
    process.exit(1);
  }

  const templateHtml = fs.readFileSync(indexPath, "utf8");
  const registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, "utf8"));
  const items = registry.items ?? [];
  const totalCount = items.length;
  const foundationNames = new Set(["folio-styles", "folio-provider", "folio-icons"]);
  const foundationCount = items.filter((i) => foundationNames.has(i.name)).length;
  const uiCount = items.filter((i) => i.type === "registry:ui" && !foundationNames.has(i.name)).length;
  const blockCount = items.filter((i) => i.type === "registry:block").length;

  const baseRaw = process.env.VITE_BASE_PATH || "/";
  const baseHref = baseRaw.endsWith("/") ? baseRaw : `${baseRaw}/`;

  const topRoutes = [
    {
      path: "/",
      title: `Folio UI — Tactile Print, Paper & Editorial Component Library`,
      kicker: `FOLIO UI · ${totalCount} REGISTRY ITEMS · 5 PRINT MATERIALS`,
      heading: "Tactile print, paper craft & editorial UI for the modern web.",
      description: `One unified non-pixel React 19 & Tailwind CSS v4 API across Risograph, Broadsheet, Notebook, Blueprint, and Zine in Light & Dark (${totalCount} registry items: ${foundationCount} foundation, ${uiCount} UI components, ${blockCount} editorial & print blocks/studios/templates).`,
    },
    {
      path: "/components",
      title: `Components Catalog (${totalCount} Registry Items) · Folio UI`,
      kicker: "CATALOG · LIVE INTERACTIVE PREVIEWS",
      heading: `Folio UI Catalog (${totalCount} Registry Items)`,
      description: `Browse ${foundationCount} foundation items, ${uiCount} UI components, and ${blockCount} editorial/print blocks, studios & templates with live previews and shadcn Registry install commands.`,
    },
    {
      path: "/blocks",
      title: `Editorial & Print Blocks (${blockCount} Items) · Folio UI`,
      kicker: "SIGNATURE PRINT & EDITORIAL BLOCKS",
      heading: `${blockCount} Editorial & Print Blocks`,
      description: `Explore ${blockCount} tactile print, editorial publishing, data, workspace, studio, and full-app template blocks across 5 physical paper materials.`,
    },
    {
      path: "/studios",
      title: "Interactive Print Studios · Folio UI",
      kicker: "PRINT STUDIOS",
      heading: "Interactive Print & Editorial Studios",
      description:
        "Compose 3-drum Risograph halftone separations, broadsheet/zine spreads, and custom rubber stamps or wax seals directly in the browser.",
    },
    {
      path: "/templates",
      title: "Full-App Editorial & Print Templates · Folio UI",
      kicker: "FULL-APP TEMPLATES",
      heading: "4 Interactive Print & Editorial Templates",
      description:
        "Four complete interactive templates: Print Studio & Risograph Portfolio, Digital Magazine, Field Notebook, and Indie Bookstore.",
    },
    {
      path: "/icons",
      title: "Editorial Ink SVG Icons · Folio UI",
      kicker: "INK ICON PACK",
      heading: "52 Custom Editorial & Printmaking Ink Icons",
      description:
        "Hand-crafted 24×24 editorial, printmaking, stationery, and architectural drafting SVG icons with instant JSX copy.",
    },
    {
      path: "/skills",
      title: "AI Skills & Standalone MCP Server · Folio UI",
      kicker: "AI-NATIVE ECOSYSTEM",
      heading: "Modular AI Skills & Standalone stdio MCP Server",
      description:
        "Bundle-ready CLI, 8 modular folio-* AI skills, llms.txt, and standalone stdio JSON-RPC 2.0 MCP server.",
    },
    {
      path: "/docs",
      title: "Documentation, Tokens & Print Manifesto · Folio UI",
      kicker: "DOCUMENTATION",
      heading: "Installation, Tailwind v4, Tokens, SSR & Accessibility",
      description:
        "Learn how to install Folio UI via shadcn Registry JSON, configure Tailwind CSS v4 tokens, switch 5 physical paper materials, and build accessible editorial interfaces.",
    },
    {
      path: "/releases",
      title: "Releases & Changelog · Folio UI",
      kicker: "RELEASE LEDGER",
      heading: "Releases & Changelog",
      description: `Version history and release notes for Folio UI (${registry.version}, ${totalCount} registry items).`,
    },
  ];

  let generated = 0;

  for (const r of topRoutes) {
    const canonical = r.path === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${r.path}`;
    const bodyHtml = buildStaticShell({
      heading: r.heading,
      kicker: r.kicker,
      description: r.description,
      baseHref,
    });
    const html = replaceMeta(templateHtml, {
      title: r.title,
      description: r.description,
      canonical,
      bodyHtml,
    });
    writeRoute(r.path, html);
    generated += 1;
  }

  for (const item of items) {
    const routePath = `/docs/${item.name}`;
    const canonical = `${SITE_ORIGIN}${routePath}`;
    const title = `${item.title} · Folio UI`;
    const description = item.description || `${item.title} component documentation and shadcn registry install guide for Folio UI.`;
    const installCmd = `npx shadcn@latest add ${SITE_ORIGIN}/r/${item.name}.json`;
    const extraHtml = `<pre style="padding:0.75rem 1rem;border:1px solid currentColor;overflow-x:auto;font-size:0.8125rem"><code>${escapeHtml(installCmd)}</code></pre>`;

    const bodyHtml = buildStaticShell({
      heading: item.title,
      kicker: `${item.type} · ${item.name}`,
      description,
      baseHref,
      extraHtml,
    });

    const html = replaceMeta(templateHtml, {
      title,
      description,
      canonical,
      bodyHtml,
    });
    writeRoute(routePath, html);
    generated += 1;
  }

  console.log(
    `[generate-static-routes] Emitted static HTTP 200 HTML entrypoints for ${generated} routes (${topRoutes.length} pages + ${items.length} /docs/:slug pages) into apps/web/dist/`,
  );
}

main();
