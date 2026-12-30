import { describe, expect, it, vi, afterEach } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import {
  CodeBlock,
  CopyField,
  FolioProvider,
  PalettePicker,
  PromptLibrary,
  SecretField,
} from "../index";

function setClipboardMock(impl: { writeText: (t: string) => Promise<void> } | undefined) {
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    writable: true,
    value: impl,
  });
}

describe("Honest clipboard behavior (resolve / reject / unavailable / stale timer)", () => {
  const origExec = document.execCommand;

  afterEach(() => {
    vi.useRealTimers();
    document.execCommand = origExec;
    setClipboardMock(undefined);
  });

  it("CopyField, CodeBlock, SecretField, PalettePicker, and PromptLibrary write exact payload on resolve", async () => {
    const written: string[] = [];
    setClipboardMock({
      writeText: vi.fn(async (text: string) => {
        written.push(text);
      }),
    });
    const onCopied = vi.fn();
    const onSelectPrompt = vi.fn();

    render(
      <FolioProvider defaultSound={false}>
        <CopyField label="SampleCmd" value="echo sample-ok" onCopied={onCopied} />
        <CodeBlock filename="sample.tsx" code="<Button>Sample</Button>" />
        <SecretField label="DemoKey" defaultValue="folio_demo_sample_0001" />
        <PalettePicker />
        <PromptLibrary onSelectPrompt={onSelectPrompt} />
      </FolioProvider>,
    );

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /Copy SampleCmd/i }));
    });
    expect(written.at(-1)).toBe("echo sample-ok");
    expect(onCopied).toHaveBeenCalledWith("echo sample-ok");
    expect(screen.getByRole("button", { name: /Copied: SampleCmd/i })).toBeInTheDocument();

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Copy" }));
    });
    expect(written.at(-1)).toBe("<Button>Sample</Button>");
    expect(screen.getByRole("button", { name: "Copied ✓" })).toBeInTheDocument();

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Copy secret" }));
    });
    expect(written.at(-1)).toBe("folio_demo_sample_0001");
    expect(screen.getByRole("button", { name: "Secret copied" })).toBeInTheDocument();

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Copy Tokens" }));
    });
    expect(written.at(-1)).toBe("--folio-accent: #FF48B0;\n--folio-accent-2: #3255A4;");
    expect(screen.getByRole("button", { name: "✓ Copied CSS" })).toBeInTheDocument();

    await act(async () => {
      fireEvent.click(screen.getAllByRole("button", { name: "Copy Card" })[0]);
    });
    expect(written.at(-1)).toContain("Tufte margin notes");
    expect(onSelectPrompt).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "✓ Copied" })).toBeInTheDocument();
  });

  it("reports honest Copy failed (no fake success, no callback, no secret leak) when clipboard rejects", async () => {
    const consoleSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    const consoleErrSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    setClipboardMock({
      writeText: vi.fn(async () => {
        throw new Error("Permission denied");
      }),
    });
    document.execCommand = () => false;

    const onCopied = vi.fn();
    const onCopyError = vi.fn();
    const onSelectPrompt = vi.fn();

    try {
      render(
        <FolioProvider defaultSound={false}>
          <CopyField label="SampleCmd" value="echo fail-test" onCopied={onCopied} onCopyError={onCopyError} />
          <CodeBlock filename="fail.tsx" code="const x = 1;" />
          <SecretField label="DemoKey" defaultValue="folio_demo_secret_9999" />
          <PalettePicker />
          <PromptLibrary onSelectPrompt={onSelectPrompt} />
        </FolioProvider>,
      );

      await act(async () => {
        fireEvent.click(screen.getByRole("button", { name: /Copy SampleCmd/i }));
        fireEvent.click(screen.getByRole("button", { name: "Copy" }));
        fireEvent.click(screen.getByRole("button", { name: "Copy secret" }));
        fireEvent.click(screen.getByRole("button", { name: "Copy Tokens" }));
        fireEvent.click(screen.getAllByRole("button", { name: "Copy Card" })[0]);
      });

      expect(onCopied).not.toHaveBeenCalled();
      expect(onCopyError).toHaveBeenCalledTimes(1);
      expect(onSelectPrompt).not.toHaveBeenCalled();

      expect(screen.getAllByRole("button", { name: /Copy failed/i }).length).toBe(5);
      expect(screen.getByText(/click Show to select and copy manually/i)).toBeInTheDocument();
      expect(screen.getByText(/copy CSS tokens manually/i)).toBeInTheDocument();
      expect(screen.getByText(/Select text to copy manually/i)).toBeInTheDocument();

      // Sensitive demo secret value must never be logged or printed in status text
      const allLogged = [...consoleSpy.mock.calls, ...consoleErrSpy.mock.calls].flat().join(" ");
      expect(allLogged).not.toContain("folio_demo_secret_9999");
      expect(document.body.textContent).not.toContain("folio_demo_secret_9999");
    } finally {
      consoleSpy.mockRestore();
      consoleErrSpy.mockRestore();
    }
  });

  it("reports honest Copy failed when clipboard API and execCommand are unavailable", async () => {
    setClipboardMock(undefined);
    // @ts-expect-error testing missing execCommand in restricted browser
    document.execCommand = undefined;

    render(
      <FolioProvider defaultSound={false}>
        <SecretField label="DemoKey" defaultValue="folio_demo_unavail_001" />
        <PalettePicker />
      </FolioProvider>,
    );

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Copy secret" }));
      fireEvent.click(screen.getByRole("button", { name: "Copy Tokens" }));
    });

    expect(screen.getAllByText("Copy failed").length).toBe(2);
  });

  it("cancels stale success timers so an old timer never clears a newer Copy failed state", async () => {
    vi.useFakeTimers();
    let shouldFail = false;
    setClipboardMock({
      writeText: vi.fn(async () => {
        if (shouldFail) throw new Error("Denied on retry");
      }),
    });
    document.execCommand = () => false;

    render(
      <FolioProvider defaultSound={false}>
        <CopyField label="TimerCheck" value="sample-1" />
        <SecretField label="SecretTimer" defaultValue="folio_demo_timer_01" />
      </FolioProvider>,
    );

    // 1) First click succeeds at t=0 -> starts 1800ms timer
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /Copy TimerCheck/i }));
      fireEvent.click(screen.getByRole("button", { name: "Copy secret" }));
    });
    expect(screen.getByRole("button", { name: /Copied: TimerCheck/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Secret copied" })).toBeInTheDocument();

    // 2) At t=1200ms, clipboard rejects on second click -> transitions to Copy failed
    act(() => {
      vi.advanceTimersByTime(1200);
    });
    shouldFail = true;
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /Copied: TimerCheck/i }));
      fireEvent.click(screen.getByRole("button", { name: "Secret copied" }));
    });
    expect(screen.getByRole("button", { name: /Copy failed: TimerCheck/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Copy failed" })).toBeInTheDocument();

    // 3) Advance 700ms (t=1900ms, past first click's 1800ms) -> Copy failed MUST still be visible!
    act(() => {
      vi.advanceTimersByTime(700);
    });
    expect(screen.getByRole("button", { name: /Copy failed: TimerCheck/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Copy failed" })).toBeInTheDocument();

    // 4) Advance past second click's 1800ms -> resets cleanly to idle
    act(() => {
      vi.advanceTimersByTime(1200);
    });
    expect(screen.getByRole("button", { name: /Copy TimerCheck/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Copy secret" })).toBeInTheDocument();
  });
});
