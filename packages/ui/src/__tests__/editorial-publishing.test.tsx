import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  ArticleHeader,
  Byline,
  FolioProvider,
  FootnoteList,
  FootnoteRef,
  IssueCover,
  PageSpread,
  PrintPreview,
  ReadingProgress,
} from "../index";

describe("Wave 7 editorial publishing components", () => {
  it("renders Byline with co-authors, location, date, and compact mode", () => {
    const { rerender } = render(
      <FolioProvider target="self">
        <Byline
          author={{ name: "Minh Anh", role: "Typography" }}
          coAuthors={["Quốc Bảo"]}
          location="Saigon"
          date="30 Dec 2026"
          readingTime="5 min read"
        />
      </FolioProvider>,
    );
    expect(screen.getByText("Minh Anh & Quốc Bảo")).toBeTruthy();
    expect(screen.getByText("Typography")).toBeTruthy();
    expect(screen.getByText("Saigon")).toBeTruthy();
    expect(screen.getByText("5 min read")).toBeTruthy();

    rerender(
      <FolioProvider target="self">
        <Byline variant="compact" author="Lan Chi" date="30 Dec 2026" />
      </FolioProvider>,
    );
    expect(screen.getByText("Lan Chi")).toBeTruthy();
  });

  it("toggles FootnoteRef inline preview, closes on Escape, and links to FootnoteList", () => {
    render(
      <FolioProvider target="self">
        <p>
          Cotton stock
          <FootnoteRef id="c1" number={1} preview="140gsm uncoated cotton paper." />
        </p>
        <FootnoteList
          entries={[
            { id: "c1", number: 1, text: "140gsm uncoated cotton paper.", source: "Press Log" },
          ]}
        />
      </FolioProvider>,
    );

    const refBtn = screen.getByRole("button", { name: "Footnote 1" });
    // Regression guard: Tailwind v4 sets sup { line-height: 0 }, so FootnoteRef button must stay inline-flex with explicit line-height/padding
    expect(refBtn.className).toContain("inline-flex");
    expect(refBtn.className).toContain("leading-none");
    expect(refBtn.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(refBtn);
    expect(refBtn.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("note").textContent).toContain("140gsm uncoated cotton paper.");

    fireEvent.keyDown(window, { key: "Escape" });
    expect(refBtn.getAttribute("aria-expanded")).toBe("false");

    const backLink = screen.getByRole("link", { name: "Back to text 1" });
    expect(backLink.getAttribute("href")).toBe("#fnref-c1");
    expect(document.getElementById("fn-c1")?.getAttribute("tabindex")).toBe("-1");
  });

  it("renders ReadingProgress with clamped progressbar ARIA and folio page numbers", () => {
    render(
      <FolioProvider target="self">
        <ReadingProgress value={50} totalPages={8} chapter="Chapter II" />
      </FolioProvider>,
    );
    const bar = screen.getByRole("progressbar", { name: "Reading progress" });
    expect(bar.getAttribute("aria-valuenow")).toBe("50");
    expect(screen.getByText(/p\. 04 \/ 08 · 50%/)).toBeTruthy();
  });

  it("renders ArticleHeader, IssueCover, and PageSpread cleanly", () => {
    render(
      <FolioProvider target="self">
        <ArticleHeader
          section="ESSAY"
          issue="ISSUE 07"
          headline="On Editorial Restraint"
          standfirst="Quiet surfaces elevate typography."
          author={{ name: "Minh Anh" }}
          date="30 Dec 2026"
        />
        <IssueCover
          publication="FOLIO REVIEW"
          issueNumber="NO. 07"
          title="Winter Press Edition"
          coverLines={["Five Print Materials", "Vietnamese Serif Craft"]}
          price="$18"
        />
        <PageSpread
          versoHeader="FOLIO REVIEW"
          rectoHeader="TYPE SPECIMEN"
          versoPage="04"
          rectoPage="05"
          verso={<p>Left verso text</p>}
          recto={<p>Right recto text</p>}
        />
      </FolioProvider>,
    );

    expect(screen.getByRole("heading", { name: "On Editorial Restraint" })).toBeTruthy();
    expect(screen.getAllByText("FOLIO REVIEW").length).toBe(2);
    expect(screen.getByText("Five Print Materials")).toBeTruthy();
    expect(screen.getByText("Left verso text")).toBeTruthy();
    expect(screen.getByText("Right recto text")).toBeTruthy();
  });

  it("switches paper size, bleed (0/3/6mm), crop/guides/grayscale, and preserves custom onPrint", () => {
    const onPrint = vi.fn();
    const { container } = render(
      <FolioProvider target="self">
        <PrintPreview title="Issue Proof" bleedMm={3} safeAreaMm={8} onPrint={onPrint}>
          <div>Proof body</div>
        </PrintPreview>
      </FolioProvider>,
    );

    const root = container.querySelector('[data-folio-print-preview="true"]') as HTMLElement;
    expect(root.getAttribute("data-paper-size")).toBe("A4");
    expect(root.getAttribute("data-bleed-mm")).toBe("3");
    expect(root.getAttribute("data-safe-mm")).toBe("8");

    const a5Btn = screen.getByRole("button", { name: "A5" });
    fireEvent.click(a5Btn);
    expect(a5Btn.getAttribute("aria-pressed")).toBe("true");
    expect(root.getAttribute("data-width-mm")).toBe("148");
    expect(root.getAttribute("data-height-mm")).toBe("210");

    const bleed6Btn = screen.getByRole("button", { name: "6mm" });
    fireEvent.click(bleed6Btn);
    expect(root.getAttribute("data-bleed-mm")).toBe("6");
    expect(screen.getByText(/Bleed \(6mm outside trim\)/)).toBeTruthy();
    expect(screen.getByText(/Safe \(8mm inside trim\)/)).toBeTruthy();

    const bleed0Btn = screen.getByRole("button", { name: "0mm" });
    fireEvent.click(bleed0Btn);
    expect(root.getAttribute("data-bleed-mm")).toBe("0");

    const bwBtn = screen.getByRole("button", { name: "B&W" });
    fireEvent.click(bwBtn);
    expect(bwBtn.getAttribute("aria-pressed")).toBe("true");
    expect(root.getAttribute("data-grayscale")).toBe("true");

    fireEvent.click(screen.getByRole("button", { name: "Print proof" }));
    expect(onPrint).toHaveBeenCalledTimes(1);
    // Custom onPrint must not inject the default print portal
    expect(document.querySelector('[data-folio-print-portal="true"]')).toBeNull();
  });

  it("isolates only the selected PrintPreview instance on default print and cleans up on afterprint", () => {
    const printSpy = vi.spyOn(window, "print").mockImplementation(() => {});
    try {
      render(
        <FolioProvider target="self">
          <header>HOST NAVBAR DO NOT PRINT</header>
          <PrintPreview title="Proof One" defaultPaperSize="A5" bleedMm={6} defaultGrayscale printLabel="Print One">
            <div>PROOF_ONE_UNIQUE_CONTENT</div>
          </PrintPreview>
          <PrintPreview title="Proof Two" defaultPaperSize="A4" bleedMm={0} printLabel="Print Two">
            <div>PROOF_TWO_SIBLING_CONTENT</div>
          </PrintPreview>
        </FolioProvider>,
      );

      fireEvent.click(screen.getByRole("button", { name: "Print One" }));
      expect(printSpy).toHaveBeenCalledTimes(1);

      const portal = document.querySelector('[data-folio-print-portal="true"]');
      const style = document.querySelector('[data-folio-print-style="true"]');
      expect(portal).not.toBeNull();
      expect(style).not.toBeNull();
      expect(portal?.textContent).toContain("PROOF_ONE_UNIQUE_CONTENT");
      expect(portal?.textContent).not.toContain("PROOF_TWO_SIBLING_CONTENT");
      expect(portal?.textContent).not.toContain("HOST NAVBAR DO NOT PRINT");
      expect(portal?.textContent).not.toContain("Print One");
      expect(style?.textContent).toContain("size: 160mm 222mm;");
      expect(style?.textContent).toContain("filter: grayscale(1)");

      // After print completes, portal and injected style must be fully removed
      fireEvent(window, new Event("afterprint"));
      expect(document.querySelector('[data-folio-print-portal="true"]')).toBeNull();
      expect(document.querySelector('[data-folio-print-style="true"]')).toBeNull();
      // Host and sibling instance remain completely intact
      expect(screen.getByText("HOST NAVBAR DO NOT PRINT")).toBeTruthy();
      expect(screen.getByText("PROOF_TWO_SIBLING_CONTENT")).toBeTruthy();
    } finally {
      printSpy.mockRestore();
    }
  });
});
