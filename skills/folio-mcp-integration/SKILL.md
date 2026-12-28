---
name: folio-mcp-integration
description: Configure AI coding agents to connect to the @folio-ui/cli built-in stdio MCP server.
---

# Folio UI MCP Server Setup

Add to your MCP client configuration (`claude_desktop_config.json`, Cursor, or Antigravity):

```json
{
  "mcpServers": {
    "folio-ui": {
      "command": "npx",
      "args": ["-y", "@folio-ui/cli", "mcp"]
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
