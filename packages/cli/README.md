# @trungtien-org/folio-ui-cli

Standalone CLI, `shadcn` registry installer, modular AI skills manager, and stdio JSON-RPC 2.0 MCP server for **Folio UI** (`v2.3.0`).

Bundles all **106 registry JSON items**, **`llms.txt`**, and **8 modular `folio-*` AI skills** inside `dist/assets/` with automatic HTTPS fallback to `https://trungtien-org.github.io/folio-ui/`, so every CLI command and MCP tool runs cleanly from any working directory (including `/tmp` outside the monorepo).

> **Distribution status:** Currently distributed via GitHub source or local tarball (`npm pack --workspace=packages/cli`) and **not yet published on `npmjs.org`**.

## CLI Usage

```bash
# List all 106 registry components & blocks (works from any cwd)
node packages/cli/dist/index.js list

# Initialize folio.config.json or install components directly
node packages/cli/dist/index.js init
node packages/cli/dist/index.js add folio-provider stamp-button blueprint-frame margin-note

# List, inspect, or install the 8 modular AI skills
node packages/cli/dist/index.js skill list
node packages/cli/dist/index.js skill info risograph-halftone
node packages/cli/dist/index.js skill add all

# Start built-in stdio JSON-RPC 2.0 MCP server (8 tools)
node packages/cli/dist/index.js mcp
```

## MCP Client Configuration

```json
{
  "mcpServers": {
    "folio-ui": {
      "command": "node",
      "args": ["/path/to/folio-ui/packages/cli/dist/index.js", "mcp"]
    }
  }
}
```

## Links

- Live Showcase & Skills Explorer: https://trungtien-org.github.io/folio-ui/skills
- Registry Index: https://trungtien-org.github.io/folio-ui/r/registry.json
- License: MIT (see `./LICENSE`)
