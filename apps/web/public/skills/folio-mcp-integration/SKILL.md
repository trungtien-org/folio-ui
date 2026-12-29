---
name: folio-mcp-integration
description: Configure AI coding agents to connect to the @trungtien-org/folio-ui-cli built-in stdio MCP server.
---

# Folio UI MCP Server Setup

`@trungtien-org/folio-ui-cli` ships a standalone stdio JSON-RPC 2.0 MCP server with bundled registry and skills assets (works from any working directory, including outside the monorepo).

> Note: `@trungtien-org/folio-ui-cli` is currently distributed via GitHub source / local tarball (not yet published on `npmjs.org`). Point your MCP client to the built binary `packages/cli/dist/index.js` or a globally linked local tarball.

Add to your MCP client configuration (`claude_desktop_config.json`, Cursor, or Antigravity):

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

Available MCP tools:
- `list_components`
- `search_components`
- `get_component`
- `list_themes_and_tokens`
- `get_print_craft_guide`
- `generate_risograph_spec`
- `list_skills`
- `get_skill`
