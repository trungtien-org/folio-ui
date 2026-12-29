import fs from "node:fs";
import path from "node:path";
import {
  DEFAULT_REGISTRY_URL,
  findLocalRegistryDir,
  loadSkillCatalogAsync,
  loadSkillContentAsync,
} from "./skill";

const MCP_PROTOCOL_VERSION = "2024-11-05";
const SERVER_INFO = {
  name: "folio-ui-mcp",
  version: "2.2.0",
};

type FramingMode = "ndjson" | "content-length";

interface JsonRpcRequest {
  jsonrpc: "2.0";
  id?: string | number | null;
  method: string;
  params?: Record<string, unknown>;
}

interface RegistryIndexItem {
  name: string;
  type: string;
  title?: string;
  description?: string;
}

interface RegistryItemPayload extends RegistryIndexItem {
  dependencies?: string[];
  registryDependencies?: string[];
  files?: { path: string; type: string; target?: string; content: string }[];
}

const RISO_PRESETS: Record<
  string,
  {
    motif: string;
    paperColor: string;
    inkA: string;
    inkB: string;
    inkC?: string;
    dotSpacing: number;
    angleA: number;
    angleB: number;
    offsetX: number;
    offsetY: number;
  }
> = {
  "botanical-duotone": {
    motif: "botanical",
    paperColor: "#FAF5EA",
    inkA: "#FF48B0",
    inkB: "#3255A4",
    dotSpacing: 7,
    angleA: 15,
    angleB: 75,
    offsetX: 3,
    offsetY: 2,
  },
  "sunflower-press": {
    motif: "editorial-sun",
    paperColor: "#F2ECE0",
    inkA: "#FFB511",
    inkB: "#F15060",
    inkC: "#3255A4",
    dotSpacing: 8,
    angleA: 15,
    angleB: 75,
    offsetX: 4,
    offsetY: 2,
  },
  "cyanotype-arch": {
    motif: "architecture",
    paperColor: "#EDF3F7",
    inkA: "#62A8E5",
    inkB: "#3255A4",
    dotSpacing: 6,
    angleA: 22,
    angleB: 72,
    offsetX: 2,
    offsetY: 2,
  },
};

async function readRegistryIndex(): Promise<RegistryIndexItem[]> {
  const dir = findLocalRegistryDir();
  if (dir) {
    const raw = fs.readFileSync(path.join(dir, "registry.json"), "utf8");
    const parsed = JSON.parse(raw) as { items?: RegistryIndexItem[] };
    return parsed.items ?? [];
  }
  try {
    const res = await fetch(`${DEFAULT_REGISTRY_URL}/registry.json`);
    if (!res.ok) return [];
    const parsed = (await res.json()) as { items?: RegistryIndexItem[] };
    return parsed.items ?? [];
  } catch {
    return [];
  }
}

async function readRegistryItem(name: string): Promise<RegistryItemPayload | null> {
  const clean = name.replace(/\.json$/, "");
  const dir = findLocalRegistryDir();
  if (dir) {
    const full = path.join(dir, `${clean}.json`);
    if (fs.existsSync(full)) {
      return JSON.parse(fs.readFileSync(full, "utf8")) as RegistryItemPayload;
    }
  }
  try {
    const res = await fetch(`${DEFAULT_REGISTRY_URL}/${clean}.json`);
    if (!res.ok) return null;
    return (await res.json()) as RegistryItemPayload;
  } catch {
    return null;
  }
}

const TOOLS = [
  {
    name: "list_components",
    description:
      "List Folio UI registry items (base styles/provider/icons, UI components, tactile print blocks, studios, and full-app templates).",
    inputSchema: {
      type: "object",
      properties: {
        type: {
          type: "string",
          enum: ["all", "registry:ui", "registry:block", "registry:style"],
        },
      },
    },
  },
  {
    name: "search_components",
    description: "Search Folio UI components and tactile print blocks by keyword.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string" },
      },
      required: ["query"],
    },
  },
  {
    name: "get_component",
    description: "Retrieve full registry JSON metadata and TSX/CSS source code for a Folio UI item.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string" },
      },
      required: ["name"],
    },
  },
  {
    name: "list_themes_and_tokens",
    description:
      "Return Folio UI's 5 tactile paper/print materials (risograph, broadsheet, notebook, blueprint, zine), core --folio-* CSS tokens, and bilingual Vietnamese editorial font stack.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "get_print_craft_guide",
    description:
      "Return tactile print, paper grain performance, Tufte margin notes, and Vietnamese editorial typography guidelines.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "generate_risograph_spec",
    description:
      "Generate a deterministic Risograph 2-to-3 soy ink halftone separation spec and ready-to-paste <RisographDuotoneCanvas /> JSX.",
    inputSchema: {
      type: "object",
      properties: {
        preset: {
          type: "string",
          enum: ["botanical-duotone", "sunflower-press", "cyanotype-arch"],
        },
      },
    },
  },
  {
    name: "list_skills",
    description: "List all modular Folio UI AI skills from skills/catalog.json.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "get_skill",
    description: "Read the SKILL.md guide for a Folio UI modular skill by slug or name.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string" },
      },
      required: ["slug"],
    },
  },
];

async function handleToolCall(
  name: string,
  args: Record<string, unknown> = {},
): Promise<{
  content: { type: "text"; text: string }[];
  isError?: boolean;
}> {
  const ok = (payload: unknown) => ({
    content: [
      {
        type: "text" as const,
        text: typeof payload === "string" ? payload : JSON.stringify(payload, null, 2),
      },
    ],
  });

  switch (name) {
    case "list_components": {
      const items = await readRegistryIndex();
      const filterType = typeof args.type === "string" ? args.type : "all";
      const filtered =
        filterType === "all" ? items : items.filter((i) => i.type === filterType);
      return ok({ total: filtered.length, items: filtered });
    }

    case "search_components": {
      const q = String(args.query ?? "").toLowerCase();
      const items = (await readRegistryIndex()).filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          (i.title ?? "").toLowerCase().includes(q) ||
          (i.description ?? "").toLowerCase().includes(q),
      );
      return ok({ query: q, matches: items });
    }

    case "get_component": {
      const target = String(args.name ?? "");
      const item = await readRegistryItem(target);
      if (!item) {
        return {
          content: [{ type: "text", text: `Component "${target}" not found in registry.` }],
          isError: true,
        };
      }
      return ok(item);
    }

    case "list_themes_and_tokens":
      return ok({
        version: SERVER_INFO.version,
        attributes: {
          theme: "data-folio-theme (risograph | broadsheet | notebook | blueprint | zine)",
          mode: "data-folio-mode (light | dark)",
          grain: "data-folio-grain (true | false)",
          bleed: "data-folio-bleed (true | false)",
          reducedMotion: "data-folio-reduced-motion (true | false)",
        },
        materials: ["risograph", "broadsheet", "notebook", "blueprint", "zine"],
        tokens: [
          "--folio-bg",
          "--folio-surface",
          "--folio-surface-alt",
          "--folio-fg",
          "--folio-muted",
          "--folio-border",
          "--folio-rule",
          "--folio-accent",
          "--folio-accent-fg",
          "--folio-accent-2",
          "--folio-accent-3",
          "--folio-highlight",
          "--folio-shadow",
          "--folio-radius",
          "--folio-font-display",
          "--folio-font-serif",
          "--folio-font-sans",
          "--folio-font-mono",
        ],
        fonts: {
          display: "Fraunces, Newsreader",
          bodySerif: "Source Serif 4",
          uiSans: "Be Vietnam Pro",
          mono: "IBM Plex Mono",
        },
      });

    case "get_print_craft_guide":
      return ok(
        [
          "# Folio UI Print & Editorial Craft Guide (v2.2)",
          "- Zero pixel art: use hairline rules, optical serif typography, multiply soy-ink overprints, and tiled SVG paper grain.",
          "- GPU-safe grain: use a small 180x180 tiled SVG feTurbulence Data URI (numOctaves=2, stitchTiles=stitch), never live viewport filter: url(#...).",
          "- Vietnamese typography: Source Serif 4 body with leading >= 1.75 + Be Vietnam Pro UI labels.",
          "- Tufte sidenotes: wrap articles in <MarginNoteContainer> and insert <MarginNote number={1}> inline.",
          "- Install via shadcn: npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/<slug>.json",
        ].join("\n"),
      );

    case "generate_risograph_spec": {
      const presetKey =
        typeof args.preset === "string" && RISO_PRESETS[args.preset]
          ? args.preset
          : "botanical-duotone";
      const spec = RISO_PRESETS[presetKey];
      const jsx = `<RisographDuotoneCanvas motif="${spec.motif}" paperColor="${spec.paperColor}" inkA="${spec.inkA}" inkB="${spec.inkB}"${spec.inkC ? ` inkC="${spec.inkC}"` : ""} dotSpacing={${spec.dotSpacing}} offsetX={${spec.offsetX}} offsetY={${spec.offsetY}} showExport />`;
      return ok({ preset: presetKey, spec, jsx });
    }

    case "list_skills": {
      const catalog = await loadSkillCatalogAsync();
      return ok(catalog ?? { total: 0, skills: [] });
    }

    case "get_skill": {
      const slug = String(args.slug ?? "");
      const loaded = await loadSkillContentAsync(slug);
      if (!loaded) {
        return {
          content: [{ type: "text", text: `Skill "${slug}" not found.` }],
          isError: true,
        };
      }
      return ok(loaded.content);
    }

    default:
      return {
        content: [{ type: "text", text: `Unknown tool "${name}".` }],
        isError: true,
      };
  }
}

function writeMessage(payload: Record<string, unknown>, framing: FramingMode) {
  const json = JSON.stringify(payload);
  if (framing === "content-length") {
    const bytes = Buffer.byteLength(json, "utf8");
    process.stdout.write(`Content-Length: ${bytes}\r\n\r\n${json}`);
  } else {
    process.stdout.write(`${json}\n`);
  }
}

export function runMcpServer(): void {
  let buffer = Buffer.alloc(0);
  let framing: FramingMode = "ndjson";

  const handleRequest = async (req: JsonRpcRequest) => {
    if (req.method === "notifications/initialized" || req.id === undefined) {
      return;
    }

    if (req.method === "initialize") {
      writeMessage(
        {
          jsonrpc: "2.0",
          id: req.id,
          result: {
            protocolVersion: MCP_PROTOCOL_VERSION,
            capabilities: { tools: {} },
            serverInfo: SERVER_INFO,
          },
        },
        framing,
      );
      return;
    }

    if (req.method === "ping") {
      writeMessage({ jsonrpc: "2.0", id: req.id, result: {} }, framing);
      return;
    }

    if (req.method === "tools/list") {
      writeMessage({ jsonrpc: "2.0", id: req.id, result: { tools: TOOLS } }, framing);
      return;
    }

    if (req.method === "tools/call") {
      const params = req.params ?? {};
      const toolName = String(params.name ?? "");
      const toolArgs = (params.arguments ?? {}) as Record<string, unknown>;
      const result = await handleToolCall(toolName, toolArgs);
      writeMessage({ jsonrpc: "2.0", id: req.id, result }, framing);
      return;
    }

    writeMessage(
      {
        jsonrpc: "2.0",
        id: req.id,
        error: { code: -32601, message: `Method not found: ${req.method}` },
      },
      framing,
    );
  };

  let queue: Promise<void> = Promise.resolve();
  const enqueue = (req: JsonRpcRequest) => {
    queue = queue.then(() => handleRequest(req)).catch(() => {});
  };

  const drain = () => {
    while (buffer.length > 0) {
      const asStr = buffer.toString("utf8");
      if (asStr.startsWith("Content-Length:")) {
        framing = "content-length";
        const sep = buffer.indexOf("\r\n\r\n");
        if (sep === -1) return;
        const header = buffer.subarray(0, sep).toString("utf8");
        const match = header.match(/Content-Length:\s*(\d+)/i);
        if (!match) {
          buffer = buffer.subarray(sep + 4);
          continue;
        }
        const len = Number(match[1]);
        const total = sep + 4 + len;
        if (buffer.length < total) return;
        const body = buffer.subarray(sep + 4, total).toString("utf8");
        buffer = buffer.subarray(total);
        try {
          enqueue(JSON.parse(body) as JsonRpcRequest);
        } catch {
          // ignore malformed frame
        }
      } else {
        const nl = buffer.indexOf("\n");
        if (nl === -1) return;
        const line = buffer.subarray(0, nl).toString("utf8").trim();
        buffer = buffer.subarray(nl + 1);
        if (!line) continue;
        try {
          enqueue(JSON.parse(line) as JsonRpcRequest);
        } catch {
          // ignore malformed line
        }
      }
    }
  };

  process.stdin.on("data", (chunk: Buffer) => {
    buffer = Buffer.concat([buffer, chunk]);
    drain();
  });
}
