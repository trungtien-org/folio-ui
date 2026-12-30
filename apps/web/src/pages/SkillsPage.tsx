import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CodeBlock,
  CopyField,
} from "@trungtien-org/folio-ui";
import catalog from "../../../../skills/catalog.json";
import { SHOWCASE_ITEMS } from "../showcase";
import type { Locale } from "../i18n/translations";

export function SkillsPage({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const copyLabel = isVi ? "Sao chép" : "Copy";
  const copiedLabel = isVi ? "Đã chép ✓" : "Copied ✓";
  const wrapLabel = isVi ? "Xuống dòng" : "Wrap";

  return (
    <div className="space-y-10 min-w-0">
      <div className="border-b-2 border-[var(--folio-border)] pb-4">
        <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
          {isVi ? "HỆ SINH THÁI AI AGENT · CLI ĐỘC LẬP · STDIO MCP" : "AI-NATIVE ECOSYSTEM · STANDALONE CLI · STDIO MCP"}
        </span>
        <h1 className="folio-font-display text-3xl sm:text-4xl font-bold text-[var(--folio-fg)] mt-1">
          {isVi ? "Bộ Kỹ Năng AI (folio-*) & Máy Chủ MCP" : "Modular AI Skills & Standalone MCP Server"}
        </h1>
        <p className="text-sm text-[var(--folio-muted)] mt-2 max-w-2xl">
          {isVi
            ? `@trungtien-org/folio-ui-cli đóng gói sẵn toàn bộ ${SHOWCASE_ITEMS.length} mục registry JSON + ${catalog.total} kỹ năng AI vào dist/assets/ kèm fallback HTTPS từ GitHub Pages, chạy độc lập từ bất kỳ thư mục nào (kể cả /tmp). Hiện phân phối qua GitHub/tarball (chưa publish lên npmjs.org).`
            : `@trungtien-org/folio-ui-cli bundles all ${SHOWCASE_ITEMS.length} registry items and ${catalog.total} AI skills inside dist/assets/ with GitHub Pages HTTPS fallback, running standalone from any directory (including /tmp). Currently distributed via GitHub/local tarball (not yet on npmjs.org).`}
        </p>
      </div>

      {/* MCP Server Configuration */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="min-w-0">
          <CodeBlock
            filename="mcp-config.json"
            defaultWrap
            copyLabel={copyLabel}
            copiedLabel={copiedLabel}
            wrapLabel={wrapLabel}
            code={`{
  "mcpServers": {
    "folio-ui": {
      "command": "node",
      "args": ["/path/to/folio-ui/packages/cli/dist/index.js", "mcp"]
    }
  }
}`}
          />
        </div>
        <div className="min-w-0">
          <CodeBlock
            filename="cli-skills.sh"
            defaultWrap
            copyLabel={copyLabel}
            copiedLabel={copiedLabel}
            wrapLabel={wrapLabel}
            code={`# Run from any directory (bundled assets + HTTPS fallback)
node packages/cli/dist/index.js list
node packages/cli/dist/index.js skill list

# Install a single skill or all ${catalog.total} skills into .agents/skills/
node packages/cli/dist/index.js skill add risograph-halftone
node packages/cli/dist/index.js skill add all`}
          />
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {catalog.skills.map((skill) => (
          <Card key={skill.name} className="min-w-0">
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
            <CardContent className="space-y-3 min-w-0">
              <CopyField
                compact
                value={skill.installCommand}
                copyLabel={isVi ? "Chép" : "Copy"}
                copiedLabel={isVi ? "Đã chép" : "Copied"}
              />
              {skill.scriptCommand && (
                <CopyField
                  compact
                  prefix="$"
                  value={skill.scriptCommand}
                  copyLabel={isVi ? "Chép" : "Copy"}
                  copiedLabel={isVi ? "Đã chép" : "Copied"}
                />
              )}
              <div className="flex flex-wrap gap-1.5">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="folio-font-mono text-[11px] uppercase px-2 py-0.5 border border-[var(--folio-rule)] rounded-[var(--folio-radius-inner)] text-[var(--folio-muted)]"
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
