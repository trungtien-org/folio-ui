import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  ActionButton,
  Alert,
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogTrigger,
  AnimatedNumber,
  AnnouncementBar,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Calendar,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Carousel,
  Checkbox,
  CodeBlock,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Combobox,
  CommandMenu,
  ContextMenu,
  CopyField,
  Countdown,
  DatePicker,
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
  Drawer,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  FOLIO_ICONS,
  FOLIO_THEMES,
  FileDropzone,
  FolioProvider,
  FormField,
  HoldButton,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Input,
  InputGroup,
  Kbd,
  OtpInput,
  Pagination,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Progress,
  RadioGroup,
  RadioItem,
  Resizable,
  ScrollArea,
  SecretField,
  Select,
  Separator,
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
  Skeleton,
  Slider,
  Spinner,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TagInput,
  Textarea,
  ToggleGroup,
  ToggleGroupItem,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  useFolioToast,
} from "@trungtien-org/folio-ui";
import type { ShowcaseEntry } from "./types";

function AnimatedNumberDemo() {
  const [val, setVal] = React.useState(1420);
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="folio-font-display text-3xl font-bold text-[var(--folio-fg)]">
        <AnimatedNumber value={val} prefix="No. " suffix=" ed." />
      </div>
      <div className="flex gap-1.5">
        <Button size="sm" variant="outline" onClick={() => setVal((v) => v + 250)}>
          +250
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setVal(1420)}>
          Reset
        </Button>
      </div>
    </div>
  );
}

function CommandMenuDemo() {
  const [open, setOpen] = React.useState(false);
  const [notes, setNotes] = React.useState<string[]>(["Check 3mm outer bleed"]);
  const [showGrid, setShowGrid] = React.useState(false);
  const [clipMsg, setClipMsg] = React.useState<string | null>(null);

  const copyRegistryUrl = async () => {
    const url = "https://trungtien-org.github.io/folio-ui/r/registry.json";
    try {
      await navigator.clipboard.writeText(url);
      setClipMsg(`Copied ${url}`);
    } catch {
      setClipMsg("Clipboard unavailable in this context");
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center gap-2.5">
        <Button size="sm" variant="outline" onClick={() => setOpen(true)}>
          Open Command Palette <Kbd className="ml-1">⌘K</Kbd>
        </Button>
        {notes.length > 1 && (
          <button
            type="button"
            onClick={() => {
              setNotes(["Check 3mm outer bleed"]);
              setShowGrid(false);
              setClipMsg(null);
            }}
            className="folio-focus folio-font-mono text-[11px] text-[var(--folio-accent)] hover:underline bg-transparent border-0 p-0 cursor-pointer"
          >
            Reset
          </button>
        )}
      </div>

      <div
        data-grid-active={showGrid ? "true" : "false"}
        className={`folio-well p-2.5 text-xs space-y-1 ${showGrid ? "folio-halftone" : ""}`}
      >
        <div className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
          Proof Notes ({notes.length}) · Grid: {showGrid ? "On" : "Off"}
        </div>
        <ul className="list-disc pl-4 m-0 space-y-0.5 text-[var(--folio-fg)]">
          {notes.map((n, idx) => (
            <li key={`${n}-${idx}`}>{n}</li>
          ))}
        </ul>
        {clipMsg && (
          <div role="status" className="folio-font-mono text-[11px] text-[var(--folio-accent)]">
            {clipMsg}
          </div>
        )}
      </div>

      <CommandMenu
        open={open}
        onOpenChange={setOpen}
        items={[
          {
            id: "1",
            group: "Notes",
            label: "Insert Margin Note",
            shortcut: "⌘N",
            onSelect: () =>
              setNotes((prev) => [...prev, `Margin note #${prev.length + 1} added`]),
          },
          {
            id: "2",
            group: "Stage",
            label: showGrid ? "Hide Halftone Grid" : "Show Halftone Grid",
            shortcut: "⌘G",
            onSelect: () => setShowGrid((g) => !g),
          },
          {
            id: "3",
            group: "Registry",
            label: "Copy Registry JSON URL",
            shortcut: "⌘C",
            onSelect: () => {
              void copyRegistryUrl();
            },
          },
        ]}
      />
    </div>
  );
}

function DrawerDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="flex items-center gap-3">
      <Button size="sm" variant="outline" onClick={() => setOpen(true)}>
        Open Archival Drawer
      </Button>
      <Drawer
        open={open}
        onOpenChange={setOpen}
        side="bottom"
        title="Archival Press Drawer"
        description="Slide-up filing cabinet for proof notes and export settings."
        footer={
          <Button size="sm" onClick={() => setOpen(false)}>
            Close Drawer
          </Button>
        }
      >
        <p className="text-sm text-[var(--folio-muted)] leading-relaxed">
          Drawers inherit active paper stock, hairline rules, and keyboard ESC dismissal.
        </p>
      </Drawer>
    </div>
  );
}

function PaginationDemo() {
  const [page, setPage] = React.useState(2);
  return <Pagination page={page} totalPages={6} onPageChange={setPage} />;
}

function SelectDemo() {
  const [stock, setStock] = React.useState("cotton");
  return (
    <Select
      value={stock}
      onValueChange={setStock}
      options={[
        { value: "cotton", label: "Uncoated Cotton 140gsm" },
        { value: "midori", label: "Midori MD Cream 80gsm" },
        { value: "kraft", label: "Recycled Kraft 160gsm" },
      ]}
    />
  );
}

function SliderDemo() {
  const [val, setVal] = React.useState(68);
  return (
    <Slider
      value={val}
      onValueChange={(v) => setVal(Array.isArray(v) ? v[0] : v)}
      label="Soy Ink Coverage"
      valueDisplay={`${val}%`}
    />
  );
}

function ToastDemo() {
  const { toast } = useFolioToast();
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        size="sm"
        onClick={() =>
          toast({
            title: "Press Proof Saved",
            description: "Folio #14 queued for Risograph separation.",
            tone: "success",
          })
        }
      >
        Success Toast
      </Button>
      <Button
        size="sm"
        variant="outline"
        onClick={() =>
          toast({
            title: "Paper Stock Notice",
            description: "Switched tray to 140gsm warm uncoated cotton.",
            tone: "default",
          })
        }
      >
        Info Toast
      </Button>
    </div>
  );
}

function ContextMenuDemo() {
  const [errata, setErrata] = React.useState(false);
  const [showProofSpec, setShowProofSpec] = React.useState(false);
  const [clipStatus, setClipStatus] = React.useState<string | null>(null);

  const copySpec = async () => {
    const spec = "FOLIO REVIEW · ISSUE 07 · 140GSM COTTON";
    try {
      await navigator.clipboard.writeText(spec);
      setClipStatus(`Copied: ${spec}`);
    } catch {
      setClipStatus("Clipboard blocked in this browser context");
    }
  };

  return (
    <div className="space-y-2">
      <ContextMenu
        items={[
          {
            id: "proof",
            label: showProofSpec ? "Hide Proof Spec" : "Show Proof Spec",
            shortcut: "⌘P",
            onSelect: () => setShowProofSpec((v) => !v),
          },
          {
            id: "copy",
            label: "Copy Colophon Spec",
            shortcut: "⌘C",
            onSelect: () => {
              void copySpec();
            },
          },
          { id: "sep", separator: true },
          {
            id: "archive",
            label: errata ? "Restore from Errata" : "Move to Errata",
            tone: "danger",
            onSelect: () => setErrata((v) => !v),
          },
        ]}
      >
        <div
          data-errata={errata ? "true" : "false"}
          className={`folio-inset p-4 text-center space-y-1 cursor-context-menu ${
            errata ? "border-dashed border-[var(--folio-danger)]" : ""
          }`}
        >
          <div className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            {errata ? "ERRATA · RIGHT-CLICK TO RESTORE" : "RIGHT-CLICK ZONE · ISSUE 07"}
          </div>
          <div className="text-xs text-[var(--folio-fg)]">
            {errata
              ? "Marked as Errata (local demo state)"
              : "Active 140gsm Cotton Sheet — right-click for actions"}
          </div>
          {showProofSpec && (
            <div className="pt-1 folio-font-mono text-[11px] text-[var(--folio-muted)]">
              Trim: 210×297mm · Bleed: 3mm · Inks: Pink × Blue
            </div>
          )}
        </div>
      </ContextMenu>
      {clipStatus && (
        <div role="status" className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
          {clipStatus}
        </div>
      )}
    </div>
  );
}

function OtpDemo() {
  const [code, setCode] = React.useState("202");
  return (
    <div className="space-y-2">
      <OtpInput value={code} onValueChange={setCode} />
      <div className="flex flex-wrap items-center justify-between gap-2 folio-font-mono text-[11px] text-[var(--folio-muted)]">
        <span role="status">
          {code.length === 6 ? `Verified code: ${code} ✓` : `Entered: ${code || "—"} (${code.length}/6)`}
        </span>
        {code.length > 0 && (
          <button
            type="button"
            onClick={() => setCode("")}
            className="folio-focus text-[var(--folio-accent)] hover:underline bg-transparent border-0 p-0 cursor-pointer"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}

function ButtonDemo() {
  const [proofState, setProofState] = React.useState<"Draft" | "Approved" | "Discarded">("Draft");
  const [copies, setCopies] = React.useState(1);
  const [featured, setFeatured] = React.useState(false);
  const [disabled, setDisabled] = React.useState(false);

  const isDirty = proofState !== "Draft" || copies !== 1 || featured;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="primary" disabled={disabled} onClick={() => setProofState("Approved")}>
          Primary
        </Button>
        <Button size="sm" variant="secondary" disabled={disabled} onClick={() => setProofState("Draft")}>
          Secondary
        </Button>
        <Button size="sm" variant="outline" disabled={disabled} onClick={() => setCopies((c) => c + 1)}>
          Outline
        </Button>
        <Button
          size="sm"
          variant="ghost"
          disabled={disabled}
          onClick={() => setCopies((c) => Math.max(1, c - 1))}
        >
          Ghost
        </Button>
        <Button size="sm" variant="editorial" disabled={disabled} onClick={() => setFeatured((f) => !f)}>
          Editorial
        </Button>
        <Button size="sm" variant="destructive" disabled={disabled} onClick={() => setProofState("Discarded")}>
          Destructive
        </Button>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--folio-rule)] folio-font-mono text-[11px] text-[var(--folio-muted)]">
        <span role="status" data-proof-state={proofState} data-copies={copies}>
          Proof: <strong className="text-[var(--folio-fg)]">{proofState}</strong> · {copies}{" "}
          {copies === 1 ? "copy" : "copies"}
          {featured ? " · Featured ★" : ""}
        </span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-pressed={disabled}
            onClick={() => setDisabled((d) => !d)}
            className="folio-focus text-[var(--folio-fg)] hover:text-[var(--folio-accent)] bg-transparent border-0 p-0 cursor-pointer"
          >
            {disabled ? "Enable buttons" : "Test disabled"}
          </button>
          {isDirty && (
            <button
              type="button"
              onClick={() => {
                setProofState("Draft");
                setCopies(1);
                setFeatured(false);
              }}
              className="folio-focus text-[var(--folio-accent)] hover:underline bg-transparent border-0 p-0 cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function AlertDialogDemo() {
  const [discarded, setDiscarded] = React.useState(false);
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      {discarded ? (
        <div className="flex flex-wrap items-center gap-3">
          <span role="status" className="folio-font-mono text-xs text-[var(--folio-danger)]">
            Plate #14 discarded (local demo)
          </span>
          <Button size="sm" variant="outline" onClick={() => setDiscarded(false)}>
            Restore Plate
          </Button>
        </div>
      ) : (
        <>
          <AlertDialog>
            <AlertDialogTrigger className="folio-focus folio-press inline-flex h-9 items-center px-3.5 text-xs font-semibold bg-[var(--folio-danger)] text-white border border-[var(--folio-border)] rounded-[var(--folio-radius)] cursor-pointer">
              Discard Press Plate
            </AlertDialogTrigger>
            <AlertDialogContent
              title="Discard Risograph Master?"
              description="This removes the unsaved halftone separation drum configuration in this demo."
            >
              <AlertDialogClose className="folio-focus px-3 py-1.5 text-xs border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] cursor-pointer">
                Cancel
              </AlertDialogClose>
              <AlertDialogClose
                onClick={() => setDiscarded(true)}
                className="folio-focus px-3 py-1.5 text-xs bg-[var(--folio-danger)] text-white border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] cursor-pointer"
              >
                Confirm Discard
              </AlertDialogClose>
            </AlertDialogContent>
          </AlertDialog>
          <span className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
            Status: Plate #14 active
          </span>
        </>
      )}
    </div>
  );
}

function AnnouncementBarDemo() {
  const [dismissed, setDismissed] = React.useState(false);
  const [showNote, setShowNote] = React.useState(false);

  if (dismissed) {
    return (
      <div className="flex items-center justify-between gap-3 py-1 folio-font-mono text-xs text-[var(--folio-muted)]">
        <span role="status">Announcement ribbon torn off.</span>
        <Button size="sm" variant="outline" onClick={() => setDismissed(false)}>
          Restore Ribbon
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <AnnouncementBar
        badge="ISSUE 07"
        message="Limited Risograph print run closes soon — 125 registry items ready."
        countdownSeconds={92420}
        ctaLabel={showNote ? "Hide Note" : "Read Colophon"}
        onCtaClick={() => setShowNote((v) => !v)}
        dismissible
        onDismiss={() => {
          setDismissed(true);
          setShowNote(false);
        }}
      />
      {showNote && (
        <p role="status" className="text-xs text-[var(--folio-muted)] px-1 m-0">
          Colophon note: Printed on 140gsm warm uncoated cotton in Saigon &amp; Kyoto (local preview).
        </p>
      )}
    </div>
  );
}

function BreadcrumbDemo() {
  const fullTrail = ["Meridian Press", "Archive", "Issue 07"] as const;
  const [depth, setDepth] = React.useState<number>(3);
  const visible = fullTrail.slice(0, depth).map((label, idx) => ({
    label,
    onClick: idx < depth - 1 ? () => setDepth(idx + 1) : undefined,
  }));

  return (
    <div className="space-y-2">
      <Breadcrumb items={visible} />
      <div className="flex items-center justify-between gap-2 folio-font-mono text-[11px] text-[var(--folio-muted)]">
        <span role="status">Viewing: {fullTrail[depth - 1]}</span>
        {depth < fullTrail.length && (
          <button
            type="button"
            onClick={() => setDepth(fullTrail.length)}
            className="folio-focus text-[var(--folio-accent)] hover:underline bg-transparent border-0 p-0 cursor-pointer"
          >
            Return to Issue 07 →
          </button>
        )}
      </div>
    </div>
  );
}

function CheckboxDemo() {
  const [grain, setGrain] = React.useState(true);
  const [bleed, setBleed] = React.useState(false);

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap gap-4">
        <Checkbox checked={grain} onCheckedChange={setGrain} label="Paper Grain Tile" />
        <Checkbox checked={bleed} onCheckedChange={setBleed} label="3mm Press Bleed" />
      </div>
      <div className="flex items-center justify-between gap-2 folio-font-mono text-[11px] text-[var(--folio-muted)]">
        <span role="status">
          Options: Grain {grain ? "On" : "Off"} · Bleed {bleed ? "3mm" : "0mm"}
        </span>
        {(!grain || bleed) && (
          <button
            type="button"
            onClick={() => {
              setGrain(true);
              setBleed(false);
            }}
            className="folio-focus text-[var(--folio-accent)] hover:underline bg-transparent border-0 p-0 cursor-pointer"
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}

function DialogDemo() {
  const [note, setNote] = React.useState("Approve 140gsm cotton proof");
  const [dispatched, setDispatched] = React.useState<string | null>(null);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Dialog>
        <DialogTrigger className="folio-focus folio-press inline-flex h-9 items-center px-3.5 text-xs font-medium bg-[var(--folio-surface-alt)] border border-[var(--folio-border)] rounded-[var(--folio-radius)] cursor-pointer">
          Open Print Dialog
        </DialogTrigger>
        <DialogContent
          title="Confirm Press Proof"
          description="Accessible modal sheet inheriting active material tokens (local demo)."
        >
          <div className="space-y-3 mb-4">
            <label className="block space-y-1">
              <span className="folio-font-mono text-[11px] uppercase text-[var(--folio-muted)]">
                Pressroom Note
              </span>
              <Input value={note} onChange={(e) => setNote(e.target.value)} />
            </label>
          </div>
          <div className="flex justify-end gap-2">
            <DialogClose className="folio-focus px-3 py-1.5 text-xs border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] cursor-pointer">
              Cancel
            </DialogClose>
            <DialogClose
              onClick={() => setDispatched(note.trim() || "Proof dispatched")}
              className="folio-focus px-3 py-1.5 text-xs bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] font-semibold cursor-pointer"
            >
              Confirm Dispatch
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>

      <div className="flex items-center gap-2 folio-font-mono text-[11px] text-[var(--folio-muted)]">
        <span role="status">
          {dispatched ? `Dispatched: "${dispatched}" ✓` : "Awaiting confirmation"}
        </span>
        {dispatched && (
          <button
            type="button"
            onClick={() => setDispatched(null)}
            className="folio-focus text-[var(--folio-accent)] hover:underline bg-transparent border-0 p-0 cursor-pointer"
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}

function DropdownMenuDemo() {
  const [proofs, setProofs] = React.useState<Array<{ id: string; title: string; archived: boolean }>>([
    { id: "p1", title: "Issue #07 · Cover Proof", archived: false },
  ]);
  const [showCssSpec, setShowCssSpec] = React.useState(false);

  const duplicateProof = () => {
    setProofs((prev) => [
      ...prev,
      { id: `p${prev.length + 1}`, title: `Issue #07 · Cover Proof (Copy ${prev.length + 1})`, archived: false },
    ]);
  };

  const toggleArchiveFirst = () => {
    setProofs((prev) =>
      prev.map((p, idx) => (idx === 0 ? { ...p, archived: !p.archived } : p)),
    );
  };

  const isDirty = proofs.length > 1 || proofs[0]?.archived || showCssSpec;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger className="folio-focus folio-press inline-flex h-9 items-center px-3.5 text-xs font-medium bg-[var(--folio-surface)] border border-[var(--folio-border)] rounded-[var(--folio-radius)] cursor-pointer">
            Edition Actions ▾
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={duplicateProof}>Duplicate Proof</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setShowCssSpec((v) => !v)}>
              {showCssSpec ? "Hide @page Spec" : "Generate @page Spec"}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={toggleArchiveFirst}>
              {proofs[0]?.archived ? "Restore Issue" : "Archive Issue"}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {isDirty && (
          <button
            type="button"
            onClick={() => {
              setProofs([{ id: "p1", title: "Issue #07 · Cover Proof", archived: false }]);
              setShowCssSpec(false);
            }}
            className="folio-focus folio-font-mono text-[11px] text-[var(--folio-accent)] hover:underline bg-transparent border-0 p-0 cursor-pointer"
          >
            Reset
          </button>
        )}
      </div>

      <ul className="divide-y divide-[var(--folio-rule)] border-y border-[var(--folio-rule)] text-xs list-none p-0 m-0">
        {proofs.map((row) => (
          <li key={row.id} className="py-1.5 flex items-center justify-between gap-2">
            <span className={row.archived ? "line-through text-[var(--folio-muted)]" : "text-[var(--folio-fg)]"}>
              {row.title}
            </span>
            <span className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
              {row.archived ? "Archived" : "Active"}
            </span>
          </li>
        ))}
      </ul>

      {showCssSpec && (
        <div className="space-y-1.5">
          <pre className="m-0 p-2 folio-well folio-font-mono text-[11px] overflow-x-auto select-all">
            {`@page { size: 216mm 303mm; margin: 0; } /* A4 + 3mm bleed */`}
          </pre>
          <CopyField
            compact
            label="Generated @page rule"
            value="@page { size: 216mm 303mm; margin: 0; }"
          />
        </div>
      )}
    </div>
  );
}

function FormFieldDemo() {
  const [issn, setIssn] = React.useState("2984-140X");
  const [saved, setSaved] = React.useState("2984-140X");
  const [touched, setTouched] = React.useState(false);

  const valid = /^\d{4}-\d{3}[\dX]$/i.test(issn.trim());
  const error = touched && !valid ? "Use 8-digit ISSN format (e.g. 2984-140X)." : undefined;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (valid) {
      setSaved(issn.trim().toUpperCase());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3" noValidate>
      <FormField
        label="Publication ISSN"
        catalogTag="CAT-01"
        required
        error={error}
        hint="Try clearing or typing an invalid code to test validation."
      >
        <Input
          value={issn}
          aria-invalid={Boolean(error)}
          onChange={(e) => {
            setIssn(e.target.value);
            if (!touched) setTouched(true);
          }}
        />
      </FormField>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Button size="sm" type="submit">
            Save ISSN
          </Button>
          <Button
            size="sm"
            variant="outline"
            type="button"
            onClick={() => {
              setIssn("2984-140X");
              setSaved("2984-140X");
              setTouched(false);
            }}
          >
            Reset
          </Button>
        </div>
        <span role="status" className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
          Colophon ISSN: <strong className="text-[var(--folio-fg)]">{saved}</strong>
        </span>
      </div>
    </form>
  );
}

function InputDemo() {
  const [headline, setHeadline] = React.useState("Paper That Remembers Ink");
  const [note, setNote] = React.useState("140gsm cotton");
  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <Input
          value={headline}
          onChange={(e) => setHeadline(e.target.value)}
          placeholder="Standard archival input..."
          aria-label="Standard archival input"
        />
        <Input
          variant="ruled"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Ruled notebook line..."
          aria-label="Ruled notebook input"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 folio-font-mono text-[11px] text-[var(--folio-muted)]">
        <span role="status" className="truncate">
          Preview: “{headline || "Untitled"}” · {note || "—"} ({headline.length} ch)
        </span>
        {(headline !== "Paper That Remembers Ink" || note !== "140gsm cotton") && (
          <button
            type="button"
            onClick={() => {
              setHeadline("Paper That Remembers Ink");
              setNote("140gsm cotton");
            }}
            className="folio-focus text-[var(--folio-accent)] hover:underline bg-transparent border-0 p-0 cursor-pointer"
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}

function ProgressDemo() {
  const [pct, setPct] = React.useState(60);
  return (
    <div className="space-y-3">
      <Progress value={pct} label="Press Run Progress" showValue />
      <div className="flex flex-wrap gap-1.5">
        <Button size="sm" variant="outline" onClick={() => setPct((v) => Math.max(0, v - 20))}>
          -20%
        </Button>
        <Button size="sm" variant="outline" onClick={() => setPct((v) => Math.min(100, v + 20))}>
          +20%
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setPct(60)}>
          Reset
        </Button>
      </div>
    </div>
  );
}

function RadioGroupDemo() {
  const [edition, setEdition] = React.useState("first");
  return (
    <div className="space-y-2.5">
      <RadioGroup value={edition} onValueChange={(v) => setEdition(String(v))}>
        <RadioItem value="first" label="First Edition (Numbered)" description="Signed & wax-sealed" />
        <RadioItem value="open" label="Open Print Run" description="Standard archival binding" />
      </RadioGroup>
      <div role="status" className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
        Selected: {edition === "first" ? "First Edition · 250 numbered copies" : "Open Run · Unlimited copies"}
      </div>
    </div>
  );
}

function SheetDemo() {
  const [includeColophon, setIncludeColophon] = React.useState(true);
  const [savedLabel, setSavedLabel] = React.useState("Colophon included");

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Sheet>
        <SheetTrigger className="folio-focus folio-press inline-flex h-9 items-center px-3.5 text-xs font-medium bg-[var(--folio-surface)] border border-[var(--folio-border)] rounded-[var(--folio-radius)] cursor-pointer">
          Open Editorial Sheet →
        </SheetTrigger>
        <SheetContent
          title="Issue #07 Press Notes"
          description="Adjust press slip options without leaving the reading spread."
        >
          <div className="space-y-4 mb-5">
            <Checkbox
              checked={includeColophon}
              onCheckedChange={setIncludeColophon}
              label="Attach archival colophon page"
            />
          </div>
          <div className="flex items-center gap-2">
            <SheetClose
              onClick={() => setSavedLabel(includeColophon ? "Colophon included" : "Colophon omitted")}
              className="folio-focus px-3 py-1.5 text-xs bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] font-semibold cursor-pointer"
            >
              Save &amp; Close
            </SheetClose>
            <SheetClose className="folio-focus px-3 py-1.5 text-xs border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] cursor-pointer">
              Cancel
            </SheetClose>
          </div>
        </SheetContent>
      </Sheet>
      <span role="status" className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
        {savedLabel}
      </span>
    </div>
  );
}

function SwitchDemo() {
  const [overprint, setOverprint] = React.useState(true);
  const [watermark, setWatermark] = React.useState(false);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-4">
        <Switch checked={overprint} onCheckedChange={setOverprint} label="Soy Overprint" />
        <Switch checked={watermark} onCheckedChange={setWatermark} label="Draft Watermark" />
      </div>
      <div
        role="status"
        className={`folio-well px-3 py-2 text-xs flex items-center justify-between ${
          watermark ? "border-dashed border-[var(--folio-accent)]" : ""
        }`}
      >
        <span className={overprint ? "text-[var(--folio-accent)] font-semibold" : "text-[var(--folio-fg)]"}>
          {overprint ? "2-Drum Multiply Active" : "Single-Ink Flat Pass"}
        </span>
        <span className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
          {watermark ? "DRAFT PROOF" : "FINAL CLEAN"}
        </span>
      </div>
    </div>
  );
}

function ToggleGroupDemo() {
  const [voices, setVoices] = React.useState<string[]>(["serif"]);
  const voice = voices[0] ?? "serif";
  const fontClass =
    voice === "mono"
      ? "folio-font-mono text-xs"
      : voice === "sans"
        ? "folio-font-sans text-sm"
        : "folio-font-serif text-sm";

  return (
    <div className="space-y-3">
      <ToggleGroup
        value={voices}
        onValueChange={(next) => {
          if (next.length > 0) setVoices([next[next.length - 1]]);
        }}
      >
        <ToggleGroupItem value="serif">Serif</ToggleGroupItem>
        <ToggleGroupItem value="sans">Sans</ToggleGroupItem>
        <ToggleGroupItem value="mono">Mono</ToggleGroupItem>
      </ToggleGroup>
      <p role="status" className={`${fontClass} text-[var(--folio-fg)] m-0 pt-1`}>
        Tiếng Việt &amp; English specimen — {voice.toUpperCase()} voice active.
      </p>
    </div>
  );
}

export const FOUNDATION_AND_BASE_DEMOS: ShowcaseEntry[] = [
  // ================= FOUNDATION (3) =================
  {
    slug: "folio-styles",
    title: "Folio Styles & Tokens",
    titleVi: "Hệ Token & 5 Chất Liệu Giấy",
    category: "foundation",
    description: "Core --folio-* CSS variables, GPU-safe 180×180 tiled SVG paper grain, and 5 materials × Light/Dark.",
    descriptionVi: "Biến CSS --folio-*, hạt giấy SVG tile 180×180 siêu nhẹ và 5 chất liệu giấy Sáng/Tối.",
    code: `import "folio-ui/styles.css";\n\n<div className="folio-paper">\n  <div className="folio-sheet p-4">Printed Cotton Sheet</div>\n</div>`,
    render: () => (
      <div className="space-y-3">
        <div className="grid grid-cols-5 gap-1.5">
          {FOLIO_THEMES.map((m) => (
            <div key={m.id} className="folio-inset p-2 text-center space-y-1">
              <div className="flex justify-center gap-0.5">
                {m.swatches.map((hex) => (
                  <span
                    key={hex}
                    className="h-3 w-3 rounded-full border border-black/20"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
              <div className="folio-font-mono text-[11px] truncate">{m.id}</div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="folio-highlight">Stationery highlighter</span>
          <span className="folio-font-display font-bold">Fraunces Display</span>
          <span className="folio-font-serif">Source Serif 4</span>
          <span className="folio-font-mono text-[11px]">IBM Plex Mono</span>
        </div>
      </div>
    ),
  },
  {
    slug: "folio-provider",
    title: "FolioProvider",
    titleVi: "FolioProvider (Cô Lập Chất Liệu)",
    category: "foundation",
    description: "Context provider supporting root or scoped target='self' stages, paper grain, ink bleed, and audio synth.",
    descriptionVi: "Provider chuyển đổi 5 chất liệu giấy, hỗ trợ sân khấu cô lập target='self' và âm thanh giấy.",
    code: `<FolioProvider target="self" defaultTheme="blueprint" defaultMode="dark">\n  <div className="folio-paper p-4">Scoped Cyanotype Stage</div>\n</FolioProvider>`,
    render: () => (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <FolioProvider
          target="self"
          defaultTheme="blueprint"
          defaultMode="dark"
          defaultSound={false}
          className="folio-paper p-3 rounded-[var(--folio-radius)] border border-[var(--folio-border)]"
        >
          <div className="folio-font-mono text-[11px] text-[var(--folio-accent)]">target=&quot;self&quot;</div>
          <div className="folio-font-display text-sm font-bold text-[var(--folio-fg)]">Blueprint Dark</div>
        </FolioProvider>
        <FolioProvider
          target="self"
          defaultTheme="zine"
          defaultMode="light"
          defaultSound={false}
          className="folio-paper p-3 rounded-[var(--folio-radius)] border border-[var(--folio-border)]"
        >
          <div className="folio-font-mono text-[11px] text-[var(--folio-accent)]">target=&quot;self&quot;</div>
          <div className="folio-font-display text-sm font-bold text-[var(--folio-fg)]">Zine Kraft Light</div>
        </FolioProvider>
      </div>
    ),
  },
  {
    slug: "folio-icons",
    title: "Folio Editorial Icons",
    titleVi: "Bộ 52 Biểu Tượng Mực In",
    category: "foundation",
    description: "52 custom 24×24 editorial, printmaking, stationery & drafting SVG ink icons.",
    descriptionVi: "52 biểu tượng nét mực 24×24 thiết kế riêng cho in ấn, văn phòng phẩm và bản vẽ.",
    code: `import { RubberStampIcon, FountainPenIcon } from "@trungtien-org/folio-ui/icons";\n\n<RubberStampIcon size={20} />`,
    render: () => (
      <div className="flex flex-wrap items-center gap-2.5">
        {(["RubberStampIcon", "FountainPenIcon", "WaxSealIcon", "PrintingPressIcon", "HalftoneDotsIcon", "BookOpenIcon", "DraftingCompassIcon", "ScissorsIcon"] as const).map(
          (name) => {
            const IconComp = FOLIO_ICONS[name];
            return (
              <div
                key={name}
                title={name}
                className="folio-inset h-10 w-10 inline-flex items-center justify-center text-[var(--folio-fg)] hover:text-[var(--folio-accent)]"
              >
                <IconComp size={18} />
              </div>
            );
          },
        )}
      </div>
    ),
  },

  // ================= BASE UI (53) =================
  {
    slug: "accordion",
    title: "Accordion",
    titleVi: "Accordion (Mục Lục Gấp)",
    category: "base",
    description: "Accessible Base UI editorial disclosure accordion with hairline dividers.",
    descriptionVi: "Khối đóng/mở mục lục biên tập chuẩn truy cập Base UI.",
    code: `<Accordion>\n  <AccordionItem value="a">\n    <AccordionTrigger>Paper Specification</AccordionTrigger>\n    <AccordionContent>140gsm uncoated warm cotton.</AccordionContent>\n  </AccordionItem>\n</Accordion>`,
    render: (locale) => (
      <Accordion>
        <AccordionItem value="q1">
          <AccordionTrigger>
            {locale === "vi" ? "Vì sao dùng hạt giấy SVG dạng gạch lát (tile)?" : "Why tiled SVG paper grain?"}
          </AccordionTrigger>
          <AccordionContent>
            {locale === "vi"
              ? "Tấm gạch 180×180 fractalNoise mã hóa Data URI giúp cuộn trang mượt 60fps mà không gây nghẽn GPU."
              : "A 180×180 data-URI fractalNoise tile keeps scrolling smooth at 60fps without GPU stalls."}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="q2">
          <AccordionTrigger>
            {locale === "vi" ? "Cả 10 bảng màu có đạt chuẩn tương phản WCAG không?" : "Do all 10 material palettes pass WCAG contrast?"}
          </AccordionTrigger>
          <AccordionContent>
            {locale === "vi"
              ? "Có — toàn bộ 10 bảng màu (5 chất liệu × Sáng/Tối) được kiểm tra tự động đạt AAA cho cả chữ chính (≥9.7:1) lẫn chữ phụ (≥7.9:1)."
              : "Yes — all 10 Light/Dark palettes are verified by automated tests at WCAG AAA for primary text (≥9.7:1) and muted text (≥7.9:1)."}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
  },
  {
    slug: "action-button",
    title: "Action Button",
    titleVi: "Nút Trạng Thái (ActionButton)",
    category: "base",
    description: "Stateful tactile button cycling idle → loading → stamped success/error.",
    descriptionVi: "Nút tương tác có chu trình chờ → tải → đóng dấu thành công/lỗi.",
    code: `<ActionButton loadingLabel="Pressing..." successLabel="Stamped">\n  Approve Galley Proof\n</ActionButton>`,
    render: () => (
      <div className="flex flex-wrap gap-2">
        <ActionButton loadingLabel="Pressing..." successLabel="Proof Stamped">
          Approve Galley Proof
        </ActionButton>
        <ActionButton variant="outline" status="error" errorLabel="Errata Found">
          Error State
        </ActionButton>
      </div>
    ),
  },
  {
    slug: "alert",
    title: "Alert",
    titleVi: "Thông Báo (Alert)",
    category: "base",
    description: "Editorial notice & errata banner with info, success, warning, and danger ink tones.",
    descriptionVi: "Khung ghi chú tòa soạn với các sắc mực thông tin, thành công và cảnh báo.",
    code: `<Alert tone="info" title="Press Notice">Issue #14 ships on 140gsm cotton stock.</Alert>`,
    render: () => (
      <div className="space-y-2">
        <Alert tone="info" title="Editorial Notice">
          Every component adapts across 5 paper materials automatically.
        </Alert>
        <Alert tone="success" title="Proof Passed">
          Soy ink registration aligned within 0.2mm tolerance.
        </Alert>
      </div>
    ),
  },
  {
    slug: "alert-dialog",
    title: "Alert Dialog",
    titleVi: "Hộp Xác Nhận (AlertDialog)",
    category: "base",
    description: "Accessible Base UI high-consequence confirmation modal.",
    descriptionVi: "Hộp thoại xác nhận hành động quan trọng có bẫy tiêu điểm.",
    code: `<AlertDialog>\n  <AlertDialogTrigger>Discard Galley</AlertDialogTrigger>\n  <AlertDialogContent title="Discard draft?">...</AlertDialogContent>\n</AlertDialog>`,
    render: () => <AlertDialogDemo />,
  },
  {
    slug: "animated-number",
    title: "Animated Number",
    titleVi: "Số Ấn Bản Chuyển Động",
    category: "base",
    description: "Smooth tabular numeral interpolation respecting reduced motion.",
    descriptionVi: "Số thứ tự ấn bản chạy mượt với căn lề tabular-nums.",
    code: `<AnimatedNumber value={1420} prefix="No. " suffix=" ed." />`,
    render: () => <AnimatedNumberDemo />,
  },
  {
    slug: "announcement-bar",
    title: "Announcement Bar",
    titleVi: "Dải Thông Báo Ấn Phẩm",
    category: "base",
    description: "Special-edition editorial ribbon with inline countdown, CTA, and tear-off dismiss.",
    descriptionVi: "Băng rôn số báo đặc biệt có đếm ngược, nút hành động và xé đóng.",
    wide: true,
    code: `<AnnouncementBar badge="ISSUE 07" message="Limited print run closes soon." countdownSeconds={92400} ctaLabel="Read Colophon" onCtaClick={handleOpen} />`,
    render: () => <AnnouncementBarDemo />,
  },
  {
    slug: "avatar",
    title: "Avatar",
    titleVi: "Ảnh Đại Diện (Avatar)",
    category: "base",
    description: "Editorial author & press contributor monogram avatar in sm, md, lg sizes.",
    descriptionVi: "Ảnh đại diện tác giả với chữ lồng cổ điển.",
    code: `<Avatar fallback="MA" size="md" />`,
    render: () => (
      <div className="flex items-center gap-3">
        <Avatar fallback="MA" size="sm" />
        <Avatar fallback="FP" size="md" />
        <Avatar fallback="VN" size="lg" />
      </div>
    ),
  },
  {
    slug: "badge",
    title: "Badge",
    titleVi: "Nhãn Ấn Phẩm (Badge)",
    category: "base",
    description: "Catalog & ink-spot metadata pill with semantic editorial variants.",
    descriptionVi: "Thẻ phân loại danh mục với các biến thể màu mực.",
    code: `<Badge variant="accent">FIRST EDITION</Badge>`,
    render: () => (
      <div className="flex flex-wrap gap-2">
        <Badge>Default</Badge>
        <Badge variant="accent">Accent</Badge>
        <Badge variant="ink2">Ink 2</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="success">Verified</Badge>
        <Badge variant="warning">Draft</Badge>
        <Badge variant="danger">Errata</Badge>
      </div>
    ),
  },
  {
    slug: "breadcrumb",
    title: "Breadcrumb",
    titleVi: "Đường Dẫn Mục Lục",
    category: "base",
    description: "Archival publication path navigation trail.",
    descriptionVi: "Thanh điều hướng phân cấp theo mục lục ấn phẩm.",
    code: `<Breadcrumb items={[{ label: "Meridian Press", onClick }, { label: "Archive", onClick }, { label: "Issue 07" }]} />`,
    render: () => <BreadcrumbDemo />,
  },
  {
    slug: "button",
    title: "Button",
    titleVi: "Nút Bấm Giấy (Button)",
    category: "base",
    aliases: ["btn", "cta", "action", "submit"],
    description: "Tactile mechanical paper-press button with primary, secondary, outline, ghost, editorial, and destructive variants.",
    descriptionVi: "Nút bấm có lực nhấn cơ học và âm thanh chấm mực.",
    code: `<Button variant="primary" onClick={handleApprove}>Approve Proof</Button>`,
    render: () => <ButtonDemo />,
  },
  {
    slug: "calendar",
    title: "Calendar",
    titleVi: "Lịch Tờ Xé (Calendar)",
    category: "base",
    description: "Tear-off monthly calendar sheet with navigation, today ink ring, and highlighted issue dates.",
    descriptionVi: "Lịch sổ tay Midori / lịch tờ xé chọn ngày trực quan.",
    code: `<Calendar defaultValue={new Date()} />`,
    render: (locale) => <Calendar locale={locale} defaultValue={new Date(2026, 11, 28)} />,
  },
  {
    slug: "card",
    title: "Card",
    titleVi: "Thẻ Giấy (Card)",
    category: "base",
    aliases: ["panel", "sheet", "surface"],
    description: "Printed paper sheet container with Header, Title, Description, Content, and Footer slots.",
    descriptionVi: "Khung thẻ giấy in có đầu mục, nội dung và chân trang.",
    code: `<Card><CardHeader><CardTitle>Colophon</CardTitle></CardHeader><CardContent>140gsm stock.</CardContent></Card>`,
    render: () => (
      <Card>
        <CardHeader>
          <CardTitle>Issue Colophon</CardTitle>
          <CardDescription>Printed in Saigon · 500 numbered copies</CardDescription>
        </CardHeader>
        <CardContent className="text-xs text-[var(--folio-muted)]">
          Set in Fraunces, Source Serif 4, Be Vietnam Pro, and IBM Plex Mono.
        </CardContent>
        <CardFooter className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
          STOCK: COTTON 140GSM
        </CardFooter>
      </Card>
    ),
  },
  {
    slug: "carousel",
    title: "Carousel",
    titleVi: "Trình Chiếu Trang Báo",
    category: "base",
    description: "Magazine spread & print plate carousel with 01 / 04 folio indicator and keyboard arrow support.",
    descriptionVi: "Trình chiếu bản in tạp chí có chỉ số trang 01 / 04 và âm thanh lật trang.",
    code: `<Carousel slides={[{ id: "1", kicker: "PLATE 01", content: <div>Spread</div> }]} />`,
    render: () => (
      <Carousel
        slides={[
          {
            id: "s1",
            kicker: "PLATE 01 · RISOGRAPH",
            caption: "Fluorescent Pink × Medium Blue overprint specimen",
            content: (
              <div className="space-y-1">
                <h4 className="folio-font-display text-xl font-bold">Soy-Ink Overprint</h4>
                <p className="folio-font-serif text-sm text-[var(--folio-muted)]">
                  Translucent vegetable inks blend optically when layered on uncoated stock.
                </p>
              </div>
            ),
          },
          {
            id: "s2",
            kicker: "PLATE 02 · BROADSHEET",
            caption: "Six-column archival newsprint grid",
            content: (
              <div className="space-y-1">
                <h4 className="folio-font-display text-xl font-bold">Hairline Typography</h4>
                <p className="folio-font-serif text-sm text-[var(--folio-muted)]">
                  Optical serif display headlines paired with crisp Tufte margin annotations.
                </p>
              </div>
            ),
          },
          {
            id: "s3",
            kicker: "PLATE 03 · CYANOTYPE",
            caption: "Prussian blue architectural blueprint sheet",
            content: (
              <div className="space-y-1">
                <h4 className="folio-font-display text-xl font-bold">Drafting Precision</h4>
                <p className="folio-font-serif text-sm text-[var(--folio-muted)]">
                  Technical scale rules, corner crop marks, and luminous chalk-white linework.
                </p>
              </div>
            ),
          },
        ]}
      />
    ),
  },
  {
    slug: "checkbox",
    title: "Checkbox",
    titleVi: "Hộp Kiểm (Checkbox)",
    category: "base",
    description: "Accessible Base UI paper checkbox with tactile check mark.",
    descriptionVi: "Ô đánh dấu bút chì có nhãn truy cập chuẩn Base UI.",
    code: `<Checkbox checked={grain} onCheckedChange={setGrain} label="Paper Grain Tile" />`,
    render: () => <CheckboxDemo />,
  },
  {
    slug: "code-block",
    title: "Code Block",
    titleVi: "Khối Mã (CodeBlock)",
    category: "base",
    description: "Typeset monospace code specimen with filename header and one-click copy.",
    descriptionVi: "Khung hiển thị mã nguồn chuẩn IBM Plex Mono có nút sao chép.",
    code: `<CodeBlock filename="install.sh" code="npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/stamp-button.json" />`,
    render: (locale) => (
      <CodeBlock
        filename="install.sh"
        copyLabel={locale === "vi" ? "Sao chép" : "Copy"}
        copiedLabel={locale === "vi" ? "Đã chép ✓" : "Copied ✓"}
        wrapLabel={locale === "vi" ? "Xuống dòng" : "Wrap"}
        code={`npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/folio-provider.json\nnpx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/stamp-button.json`}
      />
    ),
  },
  {
    slug: "collapsible",
    title: "Collapsible",
    titleVi: "Khối Thu Gọn (Collapsible)",
    category: "base",
    description: "Accessible Base UI single-section disclosure note.",
    descriptionVi: "Vùng đóng/mở chú thích phụ lục.",
    code: `<Collapsible><CollapsibleTrigger>Show Colophon</CollapsibleTrigger><CollapsibleContent>...</CollapsibleContent></Collapsible>`,
    render: () => (
      <Collapsible>
        <CollapsibleTrigger>Toggle Press Colophon Details</CollapsibleTrigger>
        <CollapsibleContent>
          <p className="text-xs text-[var(--folio-muted)] pt-2">
            Saddle-stitched with red cotton thread on 140gsm acid-free archival paper.
          </p>
        </CollapsibleContent>
      </Collapsible>
    ),
  },
  {
    slug: "combobox",
    title: "Combobox",
    titleVi: "Ô Chọn Có Tìm Kiếm",
    category: "base",
    description: "Searchable archival index-card dropdown with keyboard navigation.",
    descriptionVi: "Hộp chọn phiếu mục lục lọc nhanh bằng từ khóa và bàn phím.",
    code: `<Combobox options={[{ value: "riso", label: "Risograph 140gsm" }]} />`,
    render: () => (
      <Combobox
        defaultValue="risograph"
        options={[
          { value: "risograph", label: "Risograph Cotton", meta: "140gsm" },
          { value: "broadsheet", label: "Archival Newsprint", meta: "90gsm" },
          { value: "notebook", label: "Midori MD Cream", meta: "80gsm" },
          { value: "blueprint", label: "Diazo Cyanotype", meta: "120gsm" },
          { value: "zine", label: "Recycled Kraft", meta: "160gsm" },
        ]}
      />
    ),
  },
  {
    slug: "command-menu",
    title: "Command Menu",
    titleVi: "Bảng Lệnh (CommandMenu)",
    category: "base",
    description: "Keyboard-first editorial search & command palette (Cmd/Ctrl+K).",
    descriptionVi: "Bảng lệnh tìm kiếm nhanh theo phím tắt.",
    code: `<CommandMenu open={open} onOpenChange={setOpen} items={items} />`,
    render: () => <CommandMenuDemo />,
  },
  {
    slug: "context-menu",
    title: "Context Menu",
    titleVi: "Menu Chuột Phải",
    category: "base",
    description: "Right-click library catalog card menu with shortcuts and destructive ink actions.",
    descriptionVi: "Menu ngữ cảnh chuột phải kiểu phiếu thư viện.",
    code: `<ContextMenu items={[{ id: "1", label: "Open Proof", shortcut: "⌘P" }]}><div>Right-click me</div></ContextMenu>`,
    render: () => <ContextMenuDemo />,
  },
  {
    slug: "countdown",
    title: "Countdown",
    titleVi: "Đếm Ngược Lịch Lật",
    category: "base",
    description: "Tear-off calendar countdown with fold hairline and compact ticker mode.",
    descriptionVi: "Đồng hồ đếm ngược kiểu lịch tờ xé có rãnh gập giữa.",
    code: `<Countdown initialSeconds={172845} />`,
    render: () => <Countdown initialSeconds={2 * 86400 + 5 * 3600 + 18 * 60 + 42} />,
  },
  {
    slug: "date-picker",
    title: "Date Picker",
    titleVi: "Bộ Chọn Ngày Xuất Bản",
    category: "base",
    description: "Tactile trigger pairing formatted publication dates with the tear-off Calendar sheet.",
    descriptionVi: "Ô chọn ngày xuất bản tích hợp lịch tờ xé.",
    code: `<DatePicker defaultValue={new Date(2026, 11, 28)} />`,
    render: (locale) => <DatePicker locale={locale} defaultValue={new Date(2026, 11, 28)} />,
  },
  {
    slug: "dialog",
    title: "Dialog",
    titleVi: "Hộp Thoại (Dialog)",
    category: "base",
    aliases: ["modal", "popup", "overlay"],
    description: "Accessible Base UI editorial modal sheet with focus trap and ESC close.",
    descriptionVi: "Hộp thoại chuẩn Base UI kế thừa chất liệu giấy hiện tại.",
    code: `<Dialog><DialogTrigger>Open Dialog</DialogTrigger><DialogContent title="Press Proof">...</DialogContent></Dialog>`,
    render: () => <DialogDemo />,
  },
  {
    slug: "drawer",
    title: "Drawer",
    titleVi: "Ngăn Kéo Tài Liệu (Drawer)",
    category: "base",
    description: "Slide-out archival filing drawer from bottom, right, or left with ESC close.",
    descriptionVi: "Ngăn kéo hồ sơ trượt lên từ cạnh dưới hoặc cạnh bên.",
    code: `<Drawer open={open} onOpenChange={setOpen} title="Archival Drawer">...</Drawer>`,
    render: () => <DrawerDemo />,
  },
  {
    slug: "dropdown-menu",
    title: "Dropdown Menu",
    titleVi: "Trình Đơn Thả Xuống",
    category: "base",
    description: "Accessible Base UI press action dropdown menu.",
    descriptionVi: "Menu thao tác thả xuống chuẩn truy cập Base UI.",
    code: `<DropdownMenu><DropdownMenuTrigger>Actions</DropdownMenuTrigger><DropdownMenuContent>...</DropdownMenuContent></DropdownMenu>`,
    render: () => <DropdownMenuDemo />,
  },
  {
    slug: "file-dropzone",
    title: "File Dropzone",
    titleVi: "Khay Nạp Bản Thảo",
    category: "base",
    description: "Manuscript & plate dropzone with printer crop-mark corners and file list.",
    descriptionVi: "Khay kéo-thả bản thảo có dấu cắt xén crop-marks ở 4 góc.",
    code: `<FileDropzone accept=".pdf,.png,.md" />`,
    render: () => (
      <FileDropzone
        initialFiles={[
          { id: "f1", name: "meridian-issue-14-cover.pdf", size: 2480000 },
        ]}
      />
    ),
  },
  {
    slug: "form-field",
    title: "Form Field",
    titleVi: "Trường Biểu Mẫu (FormField)",
    category: "base",
    description: "Editorial field wrapper with label, catalog code, margin hint, and errata error state.",
    descriptionVi: "Khung nhãn biểu mẫu kèm mã danh mục, ghi chú và cảnh báo lỗi.",
    code: `<FormField label="Publication ISSN" catalogTag="CAT-01" required error={error}>\n  <Input value={issn} onChange={(e) => setIssn(e.target.value)} />\n</FormField>`,
    render: () => <FormFieldDemo />,
  },
  {
    slug: "hold-button",
    title: "Hold Button",
    titleVi: "Nút Giữ Đóng Mộc (HoldButton)",
    category: "base",
    description: "Press-and-hold confirmation button with rising soy-ink fill bar and stamp thud.",
    descriptionVi: "Nút giữ-để-xác-nhận với vệt mực dâng đầy dần và tiếng đóng mộc.",
    code: `<HoldButton durationMs={1000} completedLabel="SIGNED OFF">Hold to Lock Press</HoldButton>`,
    render: () => (
      <div className="flex flex-wrap gap-2.5">
        <HoldButton durationMs={900} completedLabel="PRESS LOCKED">
          Hold to Lock Press
        </HoldButton>
        <HoldButton tone="danger" durationMs={900} completedLabel="PURGED">
          Hold to Purge Plate
        </HoldButton>
      </div>
    ),
  },
  {
    slug: "hover-card",
    title: "Hover Card",
    titleVi: "Thẻ Chú Giải Di Chuột",
    category: "base",
    description: "Accessible Base UI glossary & citation preview card on hover.",
    descriptionVi: "Thẻ xem nhanh trích dẫn hoặc thuật ngữ khi di chuột.",
    code: `<HoverCard><HoverCardTrigger>Risograph</HoverCardTrigger><HoverCardContent>...</HoverCardContent></HoverCard>`,
    render: () => (
      <HoverCard>
        <HoverCardTrigger className="folio-font-serif text-sm underline decoration-dashed underline-offset-4 text-[var(--folio-accent)] cursor-help">
          Hover &ldquo;Soy-Ink Overprint&rdquo; for glossary note
        </HoverCardTrigger>
        <HoverCardContent>
          <div className="space-y-1">
            <div className="folio-font-mono text-[11px] uppercase text-[var(--folio-accent)] font-bold">
              GLOSSARY · RISO
            </div>
            <p className="text-xs text-[var(--folio-muted)] leading-relaxed">
              Layered semi-transparent vegetable inks create rich third tones via multiply blending.
            </p>
          </div>
        </HoverCardContent>
      </HoverCard>
    ),
  },
  {
    slug: "input",
    title: "Input",
    titleVi: "Ô Nhập Giấy Kẻ (Input)",
    category: "base",
    aliases: ["text-field", "textfield", "form-input"],
    description: "Paper & ruled-notebook text input field.",
    descriptionVi: "Ô nhập liệu tiêu chuẩn và kiểu dòng kẻ sổ tay Midori.",
    code: `<Input variant="ruled" value={headline} onChange={(e) => setHeadline(e.target.value)} />`,
    render: () => <InputDemo />,
  },
  {
    slug: "input-group",
    title: "Input Group",
    titleVi: "Nhóm Ô Nhập Có Đơn Vị",
    category: "base",
    description: "Stationery input wrapped with monospace prefix/suffix unit addons.",
    descriptionVi: "Ô nhập kèm tiền tố/hậu tố đơn vị giấy in hoặc tiền tệ.",
    code: `<InputGroup prefix="GSM" suffix="uncoated"><Input defaultValue="140" /></InputGroup>`,
    render: () => (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <InputGroup prefix="GSM" suffix="cotton">
          <Input defaultValue="140" />
        </InputGroup>
        <InputGroup prefix="ISSN">
          <Input defaultValue="2026-0014" />
        </InputGroup>
      </div>
    ),
  },
  {
    slug: "kbd",
    title: "Kbd",
    titleVi: "Phím Tắt (Kbd)",
    category: "base",
    description: "Engraved mechanical keycap indicator for keyboard shortcuts.",
    descriptionVi: "Ký hiệu phím tắt kiểu chữ khắc cơ học.",
    code: `<Kbd>⌘</Kbd> <Kbd>K</Kbd>`,
    render: () => (
      <div className="flex items-center gap-1.5 text-xs text-[var(--folio-muted)]">
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
        <span className="mx-1">·</span>
        <Kbd>Shift</Kbd>
        <Kbd>P</Kbd>
        <span className="mx-1">·</span>
        <Kbd>Esc</Kbd>
      </div>
    ),
  },
  {
    slug: "otp-input",
    title: "OTP Input",
    titleVi: "Ô Mã Xác Thực 6 Ký Tự",
    category: "base",
    description: "Six-cell press verification & publication code input with paste and arrow navigation.",
    descriptionVi: "6 ô nhập mã xuất bản hỗ trợ dán nhanh và tự chuyển ô.",
    code: `<OtpInput length={6} value={code} onValueChange={setCode} />`,
    render: () => <OtpDemo />,
  },
  {
    slug: "pagination",
    title: "Pagination",
    titleVi: "Phân Trang Ấn Phẩm",
    category: "base",
    description: "Folio page number navigation strip.",
    descriptionVi: "Thanh điều hướng chuyển trang số tạp chí.",
    code: `<Pagination page={page} totalPages={6} onPageChange={setPage} />`,
    render: () => <PaginationDemo />,
  },
  {
    slug: "popover",
    title: "Popover",
    titleVi: "Ghi Chú Nổi (Popover)",
    category: "base",
    description: "Accessible Base UI floating paper note popover.",
    descriptionVi: "Thẻ ghi chú bật nổi chuẩn Base UI.",
    code: `<Popover><PopoverTrigger>Inspect Ink</PopoverTrigger><PopoverContent>...</PopoverContent></Popover>`,
    render: () => (
      <Popover>
        <PopoverTrigger className="folio-focus folio-press inline-flex h-9 items-center px-3.5 text-xs font-medium bg-[var(--folio-surface)] border border-[var(--folio-border)] rounded-[var(--folio-radius)] cursor-pointer">
          Open Ink Spec Popover
        </PopoverTrigger>
        <PopoverContent>
          <div className="space-y-1.5">
            <div className="folio-font-mono text-[11px] uppercase text-[var(--folio-accent)] font-bold">
              DRUM SPECIFICATION
            </div>
            <p className="text-xs text-[var(--folio-muted)]">
              Fluorescent Pink (#FF48B0) at 15° angle, 7px halftone pitch.
            </p>
          </div>
        </PopoverContent>
      </Popover>
    ),
  },
  {
    slug: "progress",
    title: "Progress",
    titleVi: "Thanh Tiến Độ In",
    category: "base",
    description: "Editorial progress rule with optional label and tabular readout.",
    descriptionVi: "Thanh tiến trình xuất bản kèm nhãn tỷ lệ phần trăm.",
    code: `<Progress value={pct} label="Press Run Progress" showValue />`,
    render: () => <ProgressDemo />,
  },
  {
    slug: "radio-group",
    title: "Radio Group",
    titleVi: "Nhóm Chọn Đơn (Radio)",
    category: "base",
    description: "Accessible Base UI editorial option selector.",
    descriptionVi: "Nhóm lựa chọn đơn kiểu phiếu đăng ký báo in.",
    code: `<RadioGroup value={edition} onValueChange={setEdition}><RadioItem value="first" label="First Edition" /></RadioGroup>`,
    render: () => <RadioGroupDemo />,
  },
  {
    slug: "resizable",
    title: "Resizable",
    titleVi: "Khung Chia Cột Kéo Giãn",
    category: "base",
    description: "Pointer-draggable editorial column split divider with live proportion readout.",
    descriptionVi: "Thanh chia cột biên tập kéo thả tỷ lệ trực tiếp.",
    wide: true,
    code: `<Resizable first={<div>Manuscript</div>} second={<div>Proof Preview</div>} />`,
    render: () => (
      <Resizable
        defaultRatio={54}
        first={
          <div className="space-y-1">
            <div className="folio-font-mono text-[11px] uppercase text-[var(--folio-accent)] font-semibold">
              MANUSCRIPT COLUMN
            </div>
            <p className="folio-font-serif text-sm text-[var(--folio-fg)]">
              Drag the center hairline rule to adjust the editorial reading measure in real time.
            </p>
          </div>
        }
        second={
          <div className="space-y-1">
            <div className="folio-font-mono text-[11px] uppercase text-[var(--folio-accent-2)] font-semibold">
              MARGIN NOTES
            </div>
            <p className="text-xs text-[var(--folio-muted)]">
              Tufte margin annotations reflow gracefully as column proportions shift.
            </p>
          </div>
        }
      />
    ),
  },
  {
    slug: "scroll-area",
    title: "Scroll Area",
    titleVi: "Vùng Cuộn Giấy (ScrollArea)",
    category: "base",
    description: "Styled editorial scroll container for long archival lists.",
    descriptionVi: "Khung cuộn mượt cho danh sách lưu trữ dài.",
    code: `<ScrollArea className="h-28">...</ScrollArea>`,
    render: () => (
      <ScrollArea className="h-28 folio-inset p-3">
        <ul className="space-y-1.5 folio-font-mono text-xs text-[var(--folio-fg)]">
          {Array.from({ length: 8 }, (_, i) => (
            <li key={i} className="flex justify-between border-b border-dashed border-[var(--folio-rule)] pb-1">
              <span>Folio Sheet #{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[var(--folio-muted)]">140gsm</span>
            </li>
          ))}
        </ul>
      </ScrollArea>
    ),
  },
  {
    slug: "secret-field",
    title: "Secret Field",
    titleVi: "Ô Mã Bí Mật (SecretField)",
    category: "base",
    description: "Masked archival API/press key field with Show/Hide reveal and Copy button.",
    descriptionVi: "Ô hiển thị mã bí mật có nút ẩn/hiện và sao chép nhanh.",
    code: `<SecretField label="Press Registry Key" defaultValue="folio_live_9f4a2c8e" />`,
    render: () => (
      <SecretField
        label="Archival Press Token"
        defaultValue="folio_live_press_9f4a2c8e1d"
      />
    ),
  },
  {
    slug: "select",
    title: "Select",
    titleVi: "Ô Chọn (Select)",
    category: "base",
    description: "Accessible paper-stock dropdown select control.",
    descriptionVi: "Danh sách chọn chất liệu giấy truy cập đầy đủ.",
    code: `<Select value={stock} onValueChange={setStock} options={options} />`,
    render: () => <SelectDemo />,
  },
  {
    slug: "separator",
    title: "Separator",
    titleVi: "Đường Kẻ Mảnh (Separator)",
    category: "base",
    description: "Hairline editorial rule separator in horizontal or vertical orientation.",
    descriptionVi: "Đường kẻ mảnh phân tách cột và đoạn văn chuẩn báo in.",
    code: `<Separator />`,
    render: () => (
      <div className="space-y-2.5 text-xs">
        <div className="folio-font-display font-bold">Section I · Press Manifesto</div>
        <Separator />
        <div className="text-[var(--folio-muted)]">Section II · Paper Specifications</div>
      </div>
    ),
  },
  {
    slug: "sheet",
    title: "Sheet",
    titleVi: "Tờ Trượt Cạnh (Sheet)",
    category: "base",
    description: "Slide-out editorial folio panel powered by Base UI Dialog.",
    descriptionVi: "Bảng trượt từ cạnh màn hình dùng Base UI Dialog.",
    code: `<Sheet><SheetTrigger>Open Sheet</SheetTrigger><SheetContent title="Notes">...</SheetContent></Sheet>`,
    render: () => <SheetDemo />,
  },
  {
    slug: "skeleton",
    title: "Skeleton",
    titleVi: "Khung Chờ (Skeleton)",
    category: "base",
    description: "Subtle paper-toned loading placeholder lines.",
    descriptionVi: "Khối giữ chỗ tải trang màu giấy êm mắt.",
    code: `<Skeleton className="h-4 w-3/4" />`,
    render: () => (
      <div className="space-y-2">
        <Skeleton className="h-5 w-2/5" />
        <Skeleton className="h-3.5 w-full" />
        <Skeleton className="h-3.5 w-4/5" />
      </div>
    ),
  },
  {
    slug: "slider",
    title: "Slider",
    titleVi: "Thanh Trượt (Slider)",
    category: "base",
    description: "Accessible Base UI continuous range control for ink density and paper settings.",
    descriptionVi: "Thanh trượt điều chỉnh mật độ mực hoặc thông số in ấn.",
    code: `<Slider value={68} label="Ink Coverage" valueDisplay="68%" />`,
    render: () => <SliderDemo />,
  },
  {
    slug: "spinner",
    title: "Spinner",
    titleVi: "Con Quay Tải (Spinner)",
    category: "base",
    description: "Minimal ink-ring loading indicator.",
    descriptionVi: "Biểu tượng vòng mực xoay khi đang xử lý.",
    code: `<Spinner size={20} />`,
    render: () => (
      <div className="flex items-center gap-4">
        <Spinner size={16} />
        <Spinner size={22} />
        <Spinner size={28} />
        <span className="folio-font-mono text-xs text-[var(--folio-muted)]">Typesetting...</span>
      </div>
    ),
  },
  {
    slug: "switch",
    title: "Switch",
    titleVi: "Công Tắc (Switch)",
    category: "base",
    description: "Accessible Base UI binary toggle switch.",
    descriptionVi: "Công tắc bật/tắt hiệu ứng in ấn.",
    code: `<Switch checked={overprint} onCheckedChange={setOverprint} label="Soy Overprint" />`,
    render: () => <SwitchDemo />,
  },
  {
    slug: "table",
    title: "Table",
    titleVi: "Bảng Số Liệu (Table)",
    category: "base",
    aliases: ["data-grid", "grid", "ledger"],
    description: "Clean editorial table with hairline row rules and tabular typography.",
    descriptionVi: "Bảng biên tập đường kẻ mảnh tối ưu đọc số liệu.",
    code: `<Table><TableHeader>...</TableHeader><TableBody>...</TableBody></Table>`,
    render: () => (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Material</TableHead>
            <TableHead>Paper</TableHead>
            <TableHead>WCAG</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium">Risograph</TableCell>
            <TableCell>Cotton 140gsm</TableCell>
            <TableCell>AAA</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">Broadsheet</TableCell>
            <TableCell>Newsprint 90gsm</TableCell>
            <TableCell>AAA</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    ),
  },
  {
    slug: "tabs",
    title: "Tabs",
    titleVi: "Thẻ Chuyển Tab (Tabs)",
    category: "base",
    description: "Accessible Base UI index-tabbed section switcher.",
    descriptionVi: "Thanh chuyển mục lục chuẩn truy cập Base UI.",
    code: `<Tabs defaultValue="a"><TabsList><TabsTrigger value="a">Colophon</TabsTrigger></TabsList><TabsContent value="a">...</TabsContent></Tabs>`,
    render: () => (
      <Tabs defaultValue="t1">
        <TabsList>
          <TabsTrigger value="t1">Colophon</TabsTrigger>
          <TabsTrigger value="t2">Paper</TabsTrigger>
          <TabsTrigger value="t3">Inks</TabsTrigger>
        </TabsList>
        <TabsContent value="t1" className="text-xs text-[var(--folio-muted)]">
          Set in Fraunces, Source Serif 4, Be Vietnam Pro &amp; IBM Plex Mono.
        </TabsContent>
        <TabsContent value="t2" className="text-xs text-[var(--folio-muted)]">
          140gsm acid-free warm cotton with 180×180 SVG grain tile.
        </TabsContent>
        <TabsContent value="t3" className="text-xs text-[var(--folio-muted)]">
          Fluorescent Pink, Medium Blue &amp; Sunflower soy inks.
        </TabsContent>
      </Tabs>
    ),
  },
  {
    slug: "tag-input",
    title: "Tag Input",
    titleVi: "Ô Nhập Thẻ Phân Loại",
    category: "base",
    description: "Library classification tag input with Enter/comma commit, removal, and catalog suggestions.",
    descriptionVi: "Ô gõ thẻ phân loại thư viện có gợi ý nhấn thêm nhanh.",
    code: `<TagInput defaultValue={["risograph", "140gsm"]} suggestions={["editorial", "tufte"]} />`,
    render: () => (
      <TagInput
        defaultValue={["risograph", "140gsm"]}
        suggestions={["editorial", "tufte", "cyanotype"]}
      />
    ),
  },
  {
    slug: "textarea",
    title: "Textarea",
    titleVi: "Khung Soạn Thảo Kẻ Ngang",
    category: "base",
    description: "Multi-line manuscript draft input with optional Midori ruled lines.",
    descriptionVi: "Khung nhập bản thảo nhiều dòng hỗ trợ dòng kẻ sổ tay.",
    code: `<Textarea ruled placeholder="Draft manuscript..." />`,
    render: () => (
      <Textarea ruled rows={3} placeholder="Write editorial lead paragraph on ruled stock..." />
    ),
  },
  {
    slug: "toast",
    title: "Toast",
    titleVi: "Thông Báo Trượt (Toast)",
    category: "base",
    description: "Non-blocking paper slip notifications via useFolioToast().",
    descriptionVi: "Phiếu thông báo nổi kích hoạt qua useFolioToast().",
    code: `const { toast } = useFolioToast();\ntoast({ title: "Saved", tone: "success" });`,
    render: () => <ToastDemo />,
  },
  {
    slug: "toggle-group",
    title: "Toggle Group",
    titleVi: "Nhóm Nút Bật Tắt",
    category: "base",
    description: "Accessible Base UI typography & layout toggle group.",
    descriptionVi: "Nhóm nút chọn kiểu chữ hoặc chế độ trình bày.",
    code: `<ToggleGroup value={voices} onValueChange={setVoices}><ToggleGroupItem value="serif">Serif</ToggleGroupItem></ToggleGroup>`,
    render: () => <ToggleGroupDemo />,
  },
  {
    slug: "tooltip",
    title: "Tooltip",
    titleVi: "Chú Thích Nổi (Tooltip)",
    category: "base",
    description: "Accessible Base UI marginalia tooltip on hover or keyboard focus.",
    descriptionVi: "Chú giải nhỏ hiện ra khi di chuột hoặc chọn bàn phím.",
    code: `<Tooltip><TooltipTrigger>Hover me</TooltipTrigger><TooltipContent>Press note</TooltipContent></Tooltip>`,
    render: () => (
      <Tooltip>
        <TooltipTrigger className="folio-focus inline-flex h-9 items-center px-3.5 text-xs font-medium bg-[var(--folio-surface-alt)] border border-[var(--folio-border)] rounded-[var(--folio-radius)] cursor-pointer">
          Hover for Marginalia Tooltip
        </TooltipTrigger>
        <TooltipContent>140gsm Uncoated Cotton · WCAG AAA</TooltipContent>
      </Tooltip>
    ),
  },
];
