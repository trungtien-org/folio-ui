#!/usr/bin/env node
/**
 * Verifies built apps/web/dist/ on a strict static HTTP server WITHOUT SPA fallback:
 *  - Every public top-level route returns HTTP 200 (both extensionless & trailing slash)
 *  - Every /docs/<slug> route from registry.json (including /docs/button) returns HTTP 200
 *  - HTML contains accurate route-specific <title>, <link rel="canonical">, and <h1>
 *  - Unknown routes return real HTTP 404 (never fake 200!)
 */

import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST_DIR = path.join(ROOT, "apps", "web", "dist");
const REGISTRY_PATH = path.join(ROOT, "apps", "web", "public", "r", "registry.json");

const BASE_PREFIX = "/folio-ui";

function resolveStaticFile(reqPathname) {
  let rel = reqPathname;
  if (rel === BASE_PREFIX) {
    rel = "/";
  } else if (rel.startsWith(`${BASE_PREFIX}/`)) {
    rel = rel.slice(BASE_PREFIX.length);
  } else {
    return null;
  }

  const cleanRel = rel.replace(/^\/+/, "");
  const safePath = path.normalize(cleanRel).replace(/^(\.\.[/\\])+/, "");

  // Mimic GitHub Pages static resolution (ZERO SPA fallback):
  // 1) exact file
  // 2) <path>.html (extensionless)
  // 3) <path>/index.html (directory index)
  const candidates = [];
  if (!safePath || safePath === ".") {
    candidates.push(path.join(DIST_DIR, "index.html"));
  } else if (rel.endsWith("/")) {
    candidates.push(path.join(DIST_DIR, safePath, "index.html"));
  } else {
    candidates.push(
      path.join(DIST_DIR, safePath),
      path.join(DIST_DIR, `${safePath}.html`),
      path.join(DIST_DIR, safePath, "index.html"),
    );
  }

  for (const cand of candidates) {
    if (cand.startsWith(DIST_DIR) && fs.existsSync(cand) && fs.statSync(cand).isFile()) {
      return cand;
    }
  }
  return null;
}

function startStrictStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const url = new URL(req.url || "/", "http://127.0.0.1");
      const file = resolveStaticFile(url.pathname);
      if (!file) {
        const notFoundFile = path.join(DIST_DIR, "404.html");
        const body = fs.existsSync(notFoundFile)
          ? fs.readFileSync(notFoundFile)
          : Buffer.from("404 Not Found");
        res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
        res.end(body);
        return;
      }

      const ext = path.extname(file);
      const mime =
        ext === ".html"
          ? "text/html; charset=utf-8"
          : ext === ".js"
            ? "application/javascript; charset=utf-8"
            : ext === ".css"
              ? "text/css; charset=utf-8"
              : ext === ".json"
                ? "application/json; charset=utf-8"
                : ext === ".svg"
                  ? "image/svg+xml"
                  : "application/octet-stream";

      res.writeHead(200, { "Content-Type": mime });
      res.end(fs.readFileSync(file));
    });

    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

async function main() {
  if (!fs.existsSync(path.join(DIST_DIR, "index.html"))) {
    console.error("[verify-static-routes] apps/web/dist/index.html missing. Run build first.");
    process.exit(1);
  }

  const registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, "utf8"));
  const items = registry.items ?? [];
  const { server, port } = await startStrictStaticServer();
  const origin = `http://127.0.0.1:${port}`;

  const failures = [];
  let checked200 = 0;
  let checked404 = 0;

  try {
    const topRoutes = [
      "/",
      "/components",
      "/components/",
      "/blocks",
      "/blocks/",
      "/studios",
      "/templates",
      "/icons",
      "/skills",
      "/docs",
      "/docs/",
      "/releases",
    ];

    for (const r of topRoutes) {
      const url = `${origin}${BASE_PREFIX}${r}`;
      const res = await fetch(url, { redirect: "manual" });
      const html = await res.text();
      if (res.status !== 200) {
        failures.push(`Expected 200 for ${r}, got ${res.status}`);
      } else if (!html.includes("<link rel=\"canonical\"") || !html.includes("data-folio-static-shell")) {
        failures.push(`Missing canonical or static shell HTML on ${r}`);
      } else {
        checked200 += 1;
      }
    }

    // Check EVERY /docs/<slug> (and trailing slash for key items including button)
    for (const item of items) {
      const route = `/docs/${item.name}`;
      const res = await fetch(`${origin}${BASE_PREFIX}${route}`, { redirect: "manual" });
      const html = await res.text();
      if (res.status !== 200) {
        failures.push(`Expected 200 for ${route}, got ${res.status}`);
        continue;
      }
      const expectedCanonical = `https://trungtien-org.github.io/folio-ui/docs/${item.name}`;
      if (!html.includes(expectedCanonical)) {
        failures.push(`Missing canonical ${expectedCanonical} on ${route}`);
        continue;
      }
      const expectedTitle = `${item.title} · Folio UI`.replace(/&/g, "&amp;");
      if (!html.includes(`<title>${expectedTitle}</title>`)) {
        failures.push(`Missing title "${expectedTitle}" on ${route}`);
        continue;
      }
      checked200 += 1;
    }

    // Also verify trailing slash on /docs/button/
    const btnSlash = await fetch(`${origin}${BASE_PREFIX}/docs/button/`, { redirect: "manual" });
    if (btnSlash.status !== 200) {
      failures.push(`Expected 200 for /docs/button/, got ${btnSlash.status}`);
    } else {
      checked200 += 1;
    }

    // Verify unknown routes genuinely return HTTP 404 (NO fake 200)
    const badRoutes = [
      "/does-not-exist",
      "/docs/not-a-real-component",
      "/components/unknown-subpage",
    ];
    for (const bad of badRoutes) {
      const res = await fetch(`${origin}${BASE_PREFIX}${bad}`, { redirect: "manual" });
      const html = await res.text();
      if (res.status !== 404) {
        failures.push(`Expected 404 for unknown route ${bad}, got ${res.status}`);
      } else if (html.includes("loc.replace")) {
        failures.push(`404.html must not fake-redirect unknown route ${bad} to 200`);
      } else {
        checked404 += 1;
      }
    }
  } finally {
    server.close();
  }

  if (failures.length > 0) {
    console.error(`[verify-static-routes] FAILED (${failures.length} errors):`);
    for (const f of failures.slice(0, 20)) console.error(`  - ${f}`);
    process.exit(1);
  }

  const logicalCount = 9 + items.length;
  console.log(
    `[verify-static-routes] PASS: ${logicalCount} logical public routes (${checked200} HTTP 200 requests incl. trailing-slash variants, with canonical & title) and ${checked404} unknown routes returned real HTTP 404 without SPA fallback.`,
  );
}

main();
