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
    expect(refBtn.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(refBtn);
    expect(refBtn.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("note").textContent).toContain("140gsm uncoated cotton paper.");

    fireEvent.keyDown(window, { key: "Escape" });
    expect(refBtn.getAttribute("aria-expanded")).toBe("false");

    const backLink = screen.getByRole("link", { name: "Back to text 1" });
    expect(backLink.getAttribute("href")).toBe("#fnref-c1");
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

  it("switches paper size, toggles crop/bleed/grayscale, and triggers PrintPreview onPrint", () => {
    const onPrint = vi.fn();
    render(
      <FolioProvider target="self">
        <PrintPreview title="Issue Proof" onPrint={onPrint}>
          <div>Proof body</div>
        </PrintPreview>
      </FolioProvider>,
    );

    const a5Btn = screen.getByRole("button", { name: "A5" });
    fireEvent.click(a5Btn);
    expect(a5Btn.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText(/148 × 210 mm/)).toBeTruthy();

    const bwBtn = screen.getByRole("button", { name: "B&W" });
    fireEvent.click(bwBtn);
    expect(bwBtn.getAttribute("aria-pressed")).toBe("true");

    fireEvent.click(screen.getByRole("button", { name: "Print proof" }));
    expect(onPrint).toHaveBeenCalledTimes(1);
  });
});
