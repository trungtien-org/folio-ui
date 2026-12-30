import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  FolioProvider,
  FOLIO_THEMES,
  SegmentedControl,
  EditionStepper,
  InkStatusDot,
  MarginCallout,
  CopyField,
  InlineEdit,
  AvatarGroup,
  EditorialRating,
  InkSparkline,
  InkMeter,
  EmptyState,
  FloatingActionBar,
} from "../index";

function renderWithProvider(ui: React.ReactElement, theme: (typeof FOLIO_THEMES)[number]["id"] = "risograph") {
  return render(
    <FolioProvider defaultTheme={theme} defaultMode="light" defaultSound={false}>
      {ui}
    </FolioProvider>,
  );
}

describe("v2.4 editorial micro-craft components", () => {
  it("SegmentedControl switches selection via click and roving arrow keys", () => {
    const onChange = vi.fn();
    renderWithProvider(
      <SegmentedControl
        ariaLabel="Drum mode"
        defaultValue="overprint"
        onValueChange={onChange}
        options={[
          { value: "overprint", label: "Overprint" },
          { value: "drum-a", label: "Drum 1", disabled: true },
          { value: "drum-b", label: "Drum 2", count: 2 },
        ]}
      />,
    );

    const radios = screen.getAllByRole("radio");
    expect(radios[0]).toHaveAttribute("aria-checked", "true");
    expect(radios[0]).toHaveAttribute("tabindex", "0");
    expect(radios[2]).toHaveAttribute("tabindex", "-1");

    // Skips disabled drum-a
    fireEvent.keyDown(radios[0], { key: "ArrowRight" });
    expect(onChange).toHaveBeenCalledWith("drum-b");
    expect(radios[2]).toHaveAttribute("aria-checked", "true");
  });

  it("EditionStepper clamps min/max and handles keyboard stepping", () => {
    const onChange = vi.fn();
    renderWithProvider(
      <EditionStepper
        label="Print run"
        defaultValue={100}
        min={50}
        max={150}
        step={25}
        unit="pcs"
        onValueChange={onChange}
      />,
    );

    const input = screen.getByRole("spinbutton", { name: "Print run" });
    expect(input).toHaveAttribute("aria-valuenow", "100");
    fireEvent.keyDown(input, { key: "ArrowUp" });
    expect(onChange).toHaveBeenLastCalledWith(125);
    fireEvent.keyDown(input, { key: "End" });
    expect(onChange).toHaveBeenLastCalledWith(150);
    expect(screen.getByRole("button", { name: "Increase" })).toBeDisabled();
    fireEvent.keyDown(input, { key: "Home" });
    expect(onChange).toHaveBeenLastCalledWith(50);
    expect(screen.getByRole("button", { name: "Decrease" })).toBeDisabled();
  });

  it("InkStatusDot exposes distinct status attributes and labels", () => {
    const { container } = renderWithProvider(
      <>
        <InkStatusDot status="draft" label="Draft" />
        <InkStatusDot status="proofing" label="Proofing" />
        <InkStatusDot status="approved" label="Approved" />
        <InkStatusDot status="published" label="Published" />
        <InkStatusDot status="halted" label="Halted" />
      </>,
    );
    expect(container.querySelectorAll("[data-status]").length).toBe(5);
    expect(screen.getByText("Proofing")).toBeInTheDocument();
    expect(container.querySelector(".folio-status-pulse")).toBeTruthy();
  });

  it("MarginCallout uses role=alert for correction and folds closed when dismissed", () => {
    const onDismiss = vi.fn();
    renderWithProvider(
      <MarginCallout
        variant="correction"
        title="Errata"
        dismissible
        dismissLabel="Dismiss errata"
        onDismiss={onDismiss}
      >
        Corrected folio count.
      </MarginCallout>,
    );

    expect(screen.getByRole("alert")).toHaveAttribute("data-variant", "correction");
    fireEvent.click(screen.getByRole("button", { name: "Dismiss errata" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it("CopyField copies value and announces copied confirmation", () => {
    const onCopied = vi.fn();
    renderWithProvider(
      <CopyField
        label="ISSN"
        value="ISSN 2026-4418"
        copyLabel="Copy"
        copiedLabel="Copied"
        onCopied={onCopied}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /Copy ISSN/i }));
    expect(onCopied).toHaveBeenCalledWith("ISSN 2026-4418");
    expect(screen.getByRole("button", { name: /Copied: ISSN/i })).toBeInTheDocument();
  });

  it("CopyField reports honest Copy failed state instead of faking success when clipboard fails", async () => {
    const onCopied = vi.fn();
    const onCopyError = vi.fn();
    const origExec = document.execCommand;
    document.execCommand = () => false;
    try {
      renderWithProvider(
        <CopyField
          label="Token"
          value="SECRET"
          copyLabel="Copy"
          copiedLabel="Copied"
          errorLabel="Copy failed"
          onCopied={onCopied}
          onCopyError={onCopyError}
        />,
      );
      fireEvent.click(screen.getByRole("button", { name: /Copy Token/i }));
      await vi.waitFor(() => {
        expect(screen.getByRole("button", { name: /Copy failed: Token/i })).toBeInTheDocument();
      });
      expect(onCopied).not.toHaveBeenCalled();
      expect(onCopyError).toHaveBeenCalledTimes(1);
    } finally {
      document.execCommand = origExec;
    }
  });

  it("InlineEdit focuses programmatically on edit, saves on Enter, cancels on Escape", () => {
    const onSave = vi.fn();
    const onCancel = vi.fn();
    renderWithProvider(
      <InlineEdit
        label="Issue title"
        defaultValue="Issue 24"
        onSave={onSave}
        onCancel={onCancel}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /Issue title: Issue 24/i }));
    const input = screen.getByRole("textbox", { name: "Issue title" });
    fireEvent.change(input, { target: { value: "Issue 25" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onSave).toHaveBeenCalledWith("Issue 25");

    fireEvent.click(screen.getByRole("button", { name: /Issue title: Issue 25/i }));
    const input2 = screen.getByRole("textbox", { name: "Issue title" });
    fireEvent.change(input2, { target: { value: "Discard me" } });
    fireEvent.keyDown(input2, { key: "Escape" });
    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: /Issue title: Issue 25/i })).toBeInTheDocument();
  });

  it("AvatarGroup renders overflow badge when items exceed max", () => {
    renderWithProvider(
      <AvatarGroup
        max={2}
        items={[
          { id: "1", name: "Minh Anh", role: "Art Dir" },
          { id: "2", name: "Quoc Bao", role: "Press" },
          { id: "3", name: "Lan Chi", role: "Type" },
          { id: "4", name: "Hai Dang", role: "Ink" },
        ]}
      />,
    );

    expect(screen.getByRole("group")).toBeInTheDocument();
    expect(screen.getByText("MA")).toBeInTheDocument();
    expect(screen.getByText("QB")).toBeInTheDocument();
    expect(screen.getByText("+2")).toBeInTheDocument();
  });

  it("EditorialRating supports interactive half-step keyboard and readOnly role=img", () => {
    const onChange = vi.fn();
    const { rerender } = renderWithProvider(
      <EditorialRating
        label="Proof quality"
        defaultValue={3}
        allowHalf
        onValueChange={onChange}
      />,
    );

    const radios = screen.getAllByRole("radio");
    fireEvent.keyDown(radios[2], { key: "ArrowRight" });
    expect(onChange).toHaveBeenCalledWith(3.5);

    rerender(
      <FolioProvider defaultTheme="broadsheet" defaultMode="light" defaultSound={false}>
        <EditorialRating label="Proof quality" value={4.5} readOnly />
      </FolioProvider>,
    );
    expect(screen.getByRole("img", { name: "Proof quality: 4.5 / 5" })).toBeInTheDocument();
  });

  it("InkSparkline renders SVG and scrubs points with keyboard arrows", () => {
    renderWithProvider(
      <InkSparkline
        label="Weekly proofs"
        unit="sheets"
        data={[
          { label: "Mon", value: 120 },
          { label: "Tue", value: 180 },
          { label: "Wed", value: 240 },
        ]}
      />,
    );

    expect(screen.getByRole("img", { name: /Weekly proofs/i })).toBeInTheDocument();
    const group = screen.getByRole("group", { name: /Weekly proofs/i });
    fireEvent.keyDown(group, { key: "Home" });
    expect(screen.getByText("Mon")).toBeInTheDocument();
    expect(screen.getByText("120 sheets")).toBeInTheDocument();
  });

  it("InkMeter sets semantic role=meter and threshold colors across ranges", () => {
    const { container } = renderWithProvider(
      <>
        <InkMeter label="Pink Ink" value={82} low={25} high={60} optimum={90} />
        <InkMeter label="Cotton Stock" value={38} low={25} high={60} optimum={90} />
        <InkMeter label="Masters" value={14} low={25} high={60} optimum={90} />
      </>,
    );

    const meters = screen.getAllByRole("meter");
    expect(meters).toHaveLength(3);
    expect(meters[0]).toHaveAttribute("aria-valuenow", "82");
    const fills = container.querySelectorAll<HTMLElement>(".folio-meter-fill");
    expect(fills[0].style.backgroundColor).toContain("--folio-success");
    expect(fills[1].style.backgroundColor).toContain("--folio-warning");
    expect(fills[2].style.backgroundColor).toContain("--folio-danger");
  });

  it("EmptyState renders role=status with title and actions", () => {
    renderWithProvider(
      <EmptyState
        kicker="FOLIO 00"
        title="No proofs found"
        description="Reset filters to view all items."
        action={<button type="button">Reset</button>}
      />,
    );

    expect(screen.getByRole("status")).toBeInTheDocument();
    expect(screen.getByText("No proofs found")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Reset" })).toBeInTheDocument();
  });

  it("FloatingActionBar handles Escape dismissal and bulk action clicks", () => {
    const onClear = vi.fn();
    const onApprove = vi.fn();
    renderWithProvider(
      <FloatingActionBar
        open
        count={3}
        position="inline"
        onClear={onClear}
        actions={[{ id: "approve", label: "Approve", variant: "accent", onSelect: onApprove }]}
      />,
    );

    expect(screen.getByRole("toolbar")).toHaveAttribute("data-open", "true");
    fireEvent.click(screen.getByRole("button", { name: "Approve" }));
    expect(onApprove).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClear).toHaveBeenCalledTimes(1);
  });

  it("renders cleanly across all 5 folio-ui materials", () => {
    for (const material of FOLIO_THEMES) {
      const { unmount } = renderWithProvider(
        <div className="space-y-2">
          <SegmentedControl
            ariaLabel={`Segmented ${material.id}`}
            options={[{ value: "a", label: "A" }, { value: "b", label: "B" }]}
          />
          <InkStatusDot status="approved" label={material.name} />
          <MarginCallout>{material.paperStock}</MarginCallout>
          <InkMeter label="Ink" value={70} />
        </div>,
        material.id,
      );
      expect(document.documentElement.getAttribute("data-folio-theme")).toBe(material.id);
      unmount();
    }
  });
});
