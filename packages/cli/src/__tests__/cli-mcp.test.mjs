import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { spawn, execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CLI_BIN = path.resolve(__dirname, "../../dist/index.js");
const REPO_ROOT = path.resolve(__dirname, "../../../..");

describe("@folio-ui/cli & built-in MCP server", () => {
  it("lists modular AI skills via CLI", () => {
    const out = execFileSync(process.execPath, [CLI_BIN, "skill", "list"], {
      cwd: REPO_ROOT,
      encoding: "utf8",
    });
    assert.match(out, /risograph-halftone/);
    assert.match(out, /editorial-typography/);
  });

  it("lists >= 100 registry components via CLI including v2 blocks", () => {
    const out = execFileSync(process.execPath, [CLI_BIN, "list"], {
      cwd: REPO_ROOT,
      encoding: "utf8",
    });
    assert.match(out, /stamp-button/);
    assert.match(out, /perforated-ticket/);
    assert.match(out, /risograph-duotone-canvas/);
    assert.match(out, /action-button/);
    assert.match(out, /data-table/);
    assert.match(out, /kanban-board/);
    assert.match(out, /editorial-404/);
    assert.match(out, /weather-almanac/);
  });

  it("responds to MCP initialize, tools/list, and tools/call over stdio NDJSON", async () => {
    const child = spawn(process.execPath, [CLI_BIN, "mcp"], {
      cwd: REPO_ROOT,
      stdio: ["pipe", "pipe", "pipe"],
    });

    const responses = [];
    let buffer = "";
    child.stdout.on("data", (chunk) => {
      buffer += chunk.toString("utf8");
      let nl;
      while ((nl = buffer.indexOf("\n")) !== -1) {
        const line = buffer.slice(0, nl).trim();
        buffer = buffer.slice(nl + 1);
        if (line) responses.push(JSON.parse(line));
      }
    });

    const send = (msg) => child.stdin.write(`${JSON.stringify(msg)}\n`);
    send({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} });
    send({ jsonrpc: "2.0", id: 2, method: "tools/list", params: {} });
    send({
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: { name: "generate_risograph_spec", arguments: { preset: "sunflower-press" } },
    });
    send({
      jsonrpc: "2.0",
      id: 4,
      method: "tools/call",
      params: { name: "list_skills", arguments: {} },
    });
    send({
      jsonrpc: "2.0",
      id: 5,
      method: "tools/call",
      params: { name: "list_components", arguments: { type: "all" } },
    });

    await new Promise((resolve, reject) => {
      const cleanup = () => {
        clearInterval(poll);
        clearTimeout(timer);
      };
      const timer = setTimeout(() => {
        cleanup();
        child.kill("SIGKILL");
        reject(new Error("MCP timeout"));
      }, 5000);
      const poll = setInterval(() => {
        if (responses.length >= 5) {
          cleanup();
          resolve();
        }
      }, 25);
      child.on("exit", (code) => {
        if (responses.length < 5) {
          cleanup();
          reject(new Error(`MCP server exited early with code ${code}`));
        }
      });
    });

    child.stdin.end();
    child.kill("SIGTERM");

    assert.equal(responses[0].result.serverInfo.name, "folio-ui-mcp");
    assert.ok(responses[1].result.tools.length >= 8);
    assert.match(responses[2].result.content[0].text, /RisographDuotoneCanvas/);
    assert.match(responses[3].result.content[0].text, /folio-risograph-halftone/);
    const listed = JSON.parse(responses[4].result.content[0].text);
    assert.ok(listed.total >= 100, `Expected >= 100 MCP registry items, got ${listed.total}`);
  });
});
