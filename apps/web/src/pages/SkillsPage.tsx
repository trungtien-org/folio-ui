import { CodeBlock, CopyField } from "@trungtien-org/folio-ui";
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
      <header className="border-b border-[var(--folio-border)] pb-5">
        <div className="max-w-3xl space-y-2">
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            {isVi ? "CLI ĐỘC LẬP · KỸ NĂNG AI · STDIO MCP" : "STANDALONE CLI · AI SKILLS · STDIO MCP"}
          </span>
          <h1 className="folio-font-display text-3xl sm:text-4xl font-bold text-[var(--folio-fg)] leading-tight">
            {isVi ? "Bộ Kỹ Năng AI & Máy Chủ MCP" : "Modular AI Skills & Standalone MCP Server"}
          </h1>
          <p className="text-sm text-[var(--folio-muted)] leading-relaxed m-0">
            {isVi
              ? `@trungtien-org/folio-ui-cli đóng gói sẵn toàn bộ ${SHOWCASE_ITEMS.length} mục registry JSON + ${catalog.total} kỹ năng AI vào dist/assets/ kèm fallback HTTPS từ GitHub Pages, chạy độc lập từ bất kỳ thư mục nào (kể cả /tmp). Hiện phân phối qua GitHub/tarball.`
              : `@trungtien-org/folio-ui-cli bundles all ${SHOWCASE_ITEMS.length} registry items and ${catalog.total} AI skills inside dist/assets/ with GitHub Pages HTTPS fallback, running standalone from any directory (including /tmp). Distributed via GitHub/local tarball.`}
          </p>
        </div>
      </header>

      {/* MCP Server & CLI Configuration */}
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

      {/* Hairline Editorial Skills Index (zero boxed riso shadow wall) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 border-t border-[var(--folio-border)] pt-6">
        {catalog.skills.map((skill) => (
          <article
            key={skill.name}
            className="min-w-0 pb-6 border-b border-[var(--folio-rule)] space-y-3"
          >
            <div className="flex items-baseline justify-between gap-2 folio-font-mono text-[11px]">
              <span className="uppercase tracking-wider text-[var(--folio-accent)] font-semibold">
                {skill.kind === "executable" ? "Executable Script" : "Playbook"}
              </span>
              <span className="text-[var(--folio-muted)]">{skill.name}</span>
            </div>
            <div>
              <h2 className="folio-font-display text-xl font-bold text-[var(--folio-fg)] leading-snug">
                {isVi ? skill.titleVi : skill.title}
              </h2>
              <p className="text-sm text-[var(--folio-muted)] leading-relaxed mt-1 m-0">
                {isVi ? skill.summaryVi : skill.summary}
              </p>
            </div>
            <div className="space-y-2">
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
            </div>
            <div className="flex flex-wrap gap-x-2.5 gap-y-1 folio-font-mono text-[11px] text-[var(--folio-muted)]">
              {skill.tags.map((tag) => (
                <span key={tag}>#{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
