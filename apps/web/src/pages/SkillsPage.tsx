import { Badge, Card, CardContent, CardDescription, CardHeader, CardTitle, CodeBlock } from "folio-ui";
import catalog from "../../../../skills/catalog.json";
import type { Locale } from "../i18n/translations";

export function SkillsPage({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";

  return (
    <div className="space-y-10">
      <div className="border-b border-[var(--folio-border)] pb-4">
        <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
          {isVi ? "HỆ SINH THÁI AI AGENT · CLI · STDIO MCP" : "AI-NATIVE ECOSYSTEM · CLI · STDIO MCP"}
        </span>
        <h1 className="folio-font-display text-3xl sm:text-4xl font-bold text-[var(--folio-fg)] mt-1">
          {isVi ? "Bộ Kỹ Năng AI (folio-*) & Máy Chủ MCP" : "Modular AI Skills & Built-in MCP Server"}
        </h1>
        <p className="text-sm text-[var(--folio-muted)] mt-2 max-w-2xl">
          {isVi
            ? "Cài đặt bộ kỹ năng chuyên sâu cho AI Agent về tách lớp Riso, kiểm toán độ tương phản 10 bảng màu, thang chữ tiếng Việt, và kết nối trực tiếp stdio MCP."
            : "Install modular print & editorial skills into your repo or connect Claude Code, Cursor, Windsurf, or Antigravity directly to @folio-ui/cli's built-in stdio MCP server."}
        </p>
      </div>

      {/* MCP Server Configuration */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CodeBlock
          filename="mcp-config.json"
          code={`{
  "mcpServers": {
    "folio-ui": {
      "command": "npx",
      "args": ["-y", "@folio-ui/cli", "mcp"]
    }
  }
}`}
        />
        <CodeBlock
          filename="cli-skills.sh"
          code={`# List all ${catalog.total} modular AI skills
npx @folio-ui/cli skill list

# Install a single skill into .agents/skills/
npx @folio-ui/cli skill add risograph-halftone

# Install all Folio UI skills at once
npx @folio-ui/cli skill add all`}
        />
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {catalog.skills.map((skill) => (
          <Card key={skill.name}>
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <Badge variant={skill.kind === "executable" ? "accent" : "outline"}>
                  {skill.kind === "executable" ? "EXECUTABLE SCRIPT" : "PLAYBOOK"}
                </Badge>
                <span className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
                  {skill.name}
                </span>
              </div>
              <CardTitle className="mt-1">{isVi ? skill.titleVi : skill.title}</CardTitle>
              <CardDescription>{isVi ? skill.summaryVi : skill.summary}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-2.5 folio-inset folio-font-mono text-[11px] overflow-x-auto">
                {skill.installCommand}
              </div>
              {skill.scriptCommand && (
                <div className="p-2.5 folio-inset folio-font-mono text-[11px] text-[var(--folio-accent)] overflow-x-auto">
                  $ {skill.scriptCommand}
                </div>
              )}
              <div className="flex flex-wrap gap-1.5">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="folio-font-mono text-[10px] uppercase px-2 py-0.5 border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] text-[var(--folio-muted)]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
