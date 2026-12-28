/**
 * @registry
 * name="file-dropzone"
 * type="ui"
 * title="File Dropzone"
 * description="Manuscript & press plate drop tray with architectural crop-mark corners, drag highlight, and uploaded proof list."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface DroppedFileItem {
  id: string;
  name: string;
  size: number;
  type?: string;
}

export interface FileDropzoneProps {
  accept?: string;
  multiple?: boolean;
  label?: string;
  hint?: string;
  initialFiles?: DroppedFileItem[];
  onFilesChange?: (files: DroppedFileItem[]) => void;
  className?: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function FileDropzone({
  accept,
  multiple = true,
  label = "Drop manuscript, PDF proof, or press plates here",
  hint = "Supports PDF, PNG, SVG, Markdown · up to 25 MB",
  initialFiles = [],
  onFilesChange,
  className,
}: FileDropzoneProps) {
  const { playSound } = useFolio();
  const [dragging, setDragging] = React.useState(false);
  const [files, setFiles] = React.useState<DroppedFileItem[]>(initialFiles);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const addFileList = (list: FileList | null) => {
    if (!list || list.length === 0) return;
    playSound("page-turn", 0.3);
    const incoming: DroppedFileItem[] = Array.from(list).map((f, idx) => ({
      id: `${f.name}-${f.size}-${Date.now()}-${idx}`,
      name: f.name,
      size: f.size,
      type: f.type,
    }));
    const next = multiple ? [...files, ...incoming] : incoming.slice(0, 1);
    setFiles(next);
    onFilesChange?.(next);
  };

  const removeFile = (id: string) => {
    playSound("paper-tear", 0.22);
    const next = files.filter((f) => f.id !== id);
    setFiles(next);
    onFilesChange?.(next);
  };

  return (
    <div className={cn("space-y-3", className)}>
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          addFileList(e.dataTransfer.files);
        }}
        className={cn(
          "folio-focus relative flex flex-col items-center justify-center gap-2 p-6 text-center border-2 border-dashed rounded-[var(--folio-radius)] transition-colors cursor-pointer",
          dragging
            ? "border-[var(--folio-accent)] bg-[var(--folio-highlight)]/30"
            : "border-[var(--folio-border)]/65 bg-[var(--folio-surface-alt)] hover:border-[var(--folio-accent)]",
        )}
      >
        {/* Corner printer crop marks */}
        <span aria-hidden="true" className="absolute top-1.5 left-1.5 h-2.5 w-2.5 border-t-2 border-l-2 border-[var(--folio-border)]" />
        <span aria-hidden="true" className="absolute top-1.5 right-1.5 h-2.5 w-2.5 border-t-2 border-r-2 border-[var(--folio-border)]" />
        <span aria-hidden="true" className="absolute bottom-1.5 left-1.5 h-2.5 w-2.5 border-b-2 border-l-2 border-[var(--folio-border)]" />
        <span aria-hidden="true" className="absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b-2 border-r-2 border-[var(--folio-border)]" />

        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="hidden"
          onChange={(e) => addFileList(e.target.files)}
        />

        <div className="folio-font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--folio-accent)] font-semibold">
          MANUSCRIPT INTAKE TRAY
        </div>
        <p className="text-sm font-medium text-[var(--folio-fg)]">{label}</p>
        <p className="folio-font-mono text-[11px] text-[var(--folio-muted)]">{hint}</p>
      </div>

      {files.length > 0 && (
        <ul className="space-y-1.5">
          {files.map((file) => (
            <li
              key={file.id}
              className="flex items-center justify-between gap-3 px-3 py-2 bg-[var(--folio-surface)] border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] text-xs"
            >
              <div className="min-w-0">
                <div className="font-medium text-[var(--folio-fg)] truncate">{file.name}</div>
                <div className="folio-font-mono text-[10px] text-[var(--folio-muted)]">
                  {formatBytes(file.size)}
                </div>
              </div>
              <button
                type="button"
                aria-label={`Remove ${file.name}`}
                onClick={() => removeFile(file.id)}
                className="folio-focus text-xs text-[var(--folio-muted)] hover:text-[var(--folio-danger)] px-1.5 py-0.5 cursor-pointer"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
