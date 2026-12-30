import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { spawn, execFileSync } from "node:child_process";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CLI_BIN = path.resolve(__dirname, "../../dist/index.js");
const REPO_ROOT = path.resolve(__dirname, "../../../..");
const TMP_CWD = os.tmpdir();

async function runMcpSession(cwd, requests) {
  const child = spawn(process.execPath, [CLI_BIN, "mcp"], {
    cwd,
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

  for (const msg of requests) {
    child.stdin.write(`${JSON.stringify(msg)}\n`);
  }

  await new Promise((resolve, reject) => {
    const cleanup = () => {
      clearInterval(poll);
      clearTimeout(timer);
    };
    const timer = setTimeout(() => {
      cleanup();
      child.kill("SIGKILL");
      reject(new Error(`MCP timeout in ${cwd} (got ${responses.length}/${requests.length})`));
    }, 5000);
    const poll = setInterval(() => {
      if (responses.length >= requests.length) {
        cleanup();
        resolve();
      }
    }, 25);
    child.on("exit", (code) => {
      if (responses.length < requests.length) {
        cleanup();
        reject(new Error(`MCP server exited early with code ${code}`));
      }
    });
  });

  child.stdin.end();
  child.kill("SIGTERM");
  return responses;
}

describe("@trungtien-org/folio-ui-cli & built-in MCP server", () => {
  it("lists modular AI skills via CLI inside repo", () => {
    const out = execFileSync(process.execPath, [CLI_BIN, "skill", "list"], {
      cwd: REPO_ROOT,
      encoding: "utf8",
    });
    assert.match(out, /risograph-halftone/);
    assert.match(out, /editorial-typography/);
  });

  it("lists >= 125 registry items via CLI including Wave 7 editorial publishing items", () => {
    const out = execFileSync(process.execPath, [CLI_BIN, "list"], {
      cwd: REPO_ROOT,
      encoding: "utf8",
    });
    assert.match(out, /v2\.4\.0/);
    assert.match(out, /stamp-button/);
    assert.match(out, /perforated-ticket/);
    assert.match(out, /template-print-studio/);
    assert.match(out, /segmented-control/);
    assert.match(out, /floating-action-bar/);
    assert.match(out, /editorial-404/);
    assert.match(out, /article-header/);
    assert.match(out, /byline/);
    assert.match(out, /footnote/);
    assert.match(out, /issue-cover/);
    assert.match(out, /page-spread/);
    assert.match(out, /print-preview/);
    assert.match(out, /reading-progress/);
  });

  it("runs CLI list & skill commands standalone from outside the monorepo (/tmp)", () => {
    const listOut = execFileSync(process.execPath, [CLI_BIN, "list"], {
      cwd: TMP_CWD,
      encoding: "utf8",
    });
    const countMatch = listOut.match(/\((\d+) items\)/);
    assert.ok(countMatch && Number(countMatch[1]) >= 125, `Expected >= 125 items, got: ${countMatch?.[0]}`);
    assert.match(listOut, /template-print-studio/);
    assert.match(listOut, /article-header/);

    const skillListOut = execFileSync(process.execPath, [CLI_BIN, "skill", "list"], {
      cwd: TMP_CWD,
      encoding: "utf8",
    });
    assert.match(skillListOut, /\(8 skills\)/);
    assert.match(skillListOut, /risograph-halftone/);

    const skillInfoOut = execFileSync(
      process.execPath,
      [CLI_BIN, "skill", "info", "risograph-halftone"],
      {
        cwd: TMP_CWD,
        encoding: "utf8",
      },
    );
    assert.match(skillInfoOut, /Risograph/i);
  });

  it("runs stdio MCP server standalone from /tmp with >= 118 components and 8 skills", async () => {
    const responses = await runMcpSession(TMP_CWD, [
      { jsonrpc: "2.0", id: 1, method: "initialize", params: {} },
      { jsonrpc: "2.0", id: 2, method: "tools/list", params: {} },
      {
        jsonrpc: "2.0",
        id: 3,
        method: "tools/call",
        params: { name: "list_components", arguments: { type: "all" } },
      },
      {
        jsonrpc: "2.0",
        id: 4,
        method: "tools/call",
        params: { name: "list_skills", arguments: {} },
      },
      {
        jsonrpc: "2.0",
        id: 5,
        method: "tools/call",
        params: { name: "get_component", arguments: { name: "stamp-button" } },
      },
    ]);

    assert.equal(responses[0].result.serverInfo.name, "folio-ui-mcp");
    assert.equal(responses[0].result.serverInfo.version, "2.4.0");
    assert.ok(responses[1].result.tools.length >= 8);

    const listed = JSON.parse(responses[2].result.content[0].text);
    assert.ok(listed.total >= 125, `Expected >= 125 MCP registry items from /tmp, got ${listed.total}`);

    const skills = JSON.parse(responses[3].result.content[0].text);
    assert.equal(skills.total, 8, `Expected 8 MCP skills from /tmp, got ${skills.total}`);

    const stamp = JSON.parse(responses[4].result.content[0].text);
    assert.equal(stamp.name, "stamp-button");
    assert.ok(stamp.files[0].content.includes("@/lib/folio/cn"));
    assert.ok(!/(?:from|import)\s+["']\.\.\//.test(stamp.files[0].content));
  });
});
