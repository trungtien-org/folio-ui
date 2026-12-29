# @trungtien-org/folio-ui-cli

Standalone CLI, shadcn registry installer, modular AI skills manager, and stdio JSON-RPC 2.0 MCP server for **Folio UI** (`v2.2.0`).

Bundles all 106 registry JSON items, `llms.txt`, and 8 modular AI skills inside `dist/assets/` with automatic HTTPS fallback to `https://trungtien-org.github.io/folio-ui/`, so every command and MCP tool runs cleanly from any working directory (including outside the monorepo).

> **Distribution status:** Currently distributed via GitHub source or local tarball (`npm pack --workspace=packages/cli`) and not yet published on `npmjs.org`.

## Usage

```bash
# List all 106 registry components & blocks (works from any cwd)
node packages/cli/dist/index.js list

# Initialize folio.config.json or install components directly
node packages/cli/dist/index.js init
node packages/cli/dist/index.js add folio-provider stamp-button margin-note

# List, inspect, or install modular AI skills
node packages/cli/dist/index.js skill list
node packages/cli/dist/index.js skill info risograph-halftone
node packages/cli/dist/index.js skill add all

# Start built-in stdio MCP server (8 tools)
node packages/cli/dist/index.js mcp
```

## License

MIT (see `./LICENSE`)
