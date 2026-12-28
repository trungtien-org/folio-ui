import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  FolioProvider,
  FOLIO_THEMES,
  FOLIO_ICON_NAMES,
  FolioThemeSwitcher,
  Button,
  StampButton,
  PerforatedTicket,
  IndexCardDeck,
  MarginNote,
  ReceiptSlip,
  WaxSeal,
  BlueprintFrame,
  WashiNote,
  DropCapArticle,
  TemplateDigitalMagazine,
  TemplateFieldNotebook,
  TemplateIndieBookstore,
  RisographStudio,
  EditorialLayoutComposer,
  StampAndSealStudio,
} from "../index";

describe("folio-ui core provider & 5 materials", () => {
  it("exposes 5 tactile print materials and >= 48 custom icons", () => {
    expect(FOLIO_THEMES.map((t) => t.id)).toEqual([
      "risograph",
      "broadsheet",
      "notebook",
      "blueprint",
      "zine",
    ]);
    expect(FOLIO_ICON_NAMES.length).toBeGreaterThanOrEqual(48);
  });

  it("switches data-folio-theme and data-folio-mode on root via FolioThemeSwitcher", () => {
    render(
      <FolioProvider defaultTheme="risograph" defaultMode="light" defaultSound={false}>
        <FolioThemeSwitcher />
      </FolioProvider>,
    );

    expect(document.documentElement.getAttribute("data-folio-theme")).toBe("risograph");
    expect(document.documentElement.getAttribute("data-folio-mode")).toBe("light");

    fireEvent.click(screen.getByRole("button", { name: /Blueprint/i }));
    expect(document.documentElement.getAttribute("data-folio-theme")).toBe("blueprint");

    fireEvent.click(screen.getByRole("button", { name: /Switch to dark mode/i }));
    expect(document.documentElement.getAttribute("data-folio-mode")).toBe("dark");
  });

  it("supports scoped target='self' previews without mutating root", () => {
    document.documentElement.setAttribute("data-folio-theme", "broadsheet");
    const { container } = render(
      <FolioProvider target="self" defaultTheme="zine" defaultMode="dark" defaultSound={false}>
        <Button>Press</Button>
      </FolioProvider>,
    );
    const scope = container.querySelector('[data-folio-scope="self"]');
    expect(scope?.getAttribute("data-folio-theme")).toBe("zine");
    expect(scope?.getAttribute("data-folio-mode")).toBe("dark");
    expect(document.documentElement.getAttribute("data-folio-theme")).toBe("broadsheet");
  });
});

describe("signature tactile print & editorial blocks", () => {
  it("stamps an ink impression when StampButton is clicked", () => {
    render(
      <FolioProvider defaultSound={false}>
        <StampButton stampText="PRESS APPROVED">Stamp Proof</StampButton>
      </FolioProvider>,
    );
    expect(screen.queryByText("PRESS APPROVED")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Stamp Proof/i }));
    expect(screen.getByText("PRESS APPROVED")).toBeInTheDocument();
  });

  it("tears and re-attaches PerforatedTicket stub", () => {
    render(
      <FolioProvider defaultSound={false}>
        <PerforatedTicket title="Risograph Night" tearLabel="Tear stub" reattachLabel="Re-attach" />
      </FolioProvider>,
    );
    const tearBtn = screen.getByRole("button", { name: /Tear stub/i });
    fireEvent.click(tearBtn);
    expect(screen.getByRole("button", { name: /Re-attach/i })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("switches IndexCardDeck entries cleanly", () => {
    render(
      <FolioProvider defaultSound={false}>
        <IndexCardDeck
          entries={[
            { id: "a", tabLabel: "TAB A", title: "Alpha Card", content: "Alpha notes" },
            { id: "b", tabLabel: "TAB B", title: "Beta Card", content: "Beta notes" },
          ]}
        />
      </FolioProvider>,
    );
    expect(screen.getByText("Alpha notes")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: "TAB B" }));
    expect(screen.getByText("Beta notes")).toBeInTheDocument();
  });

  it("toggles Tufte MarginNote disclosure and renders editorial primitives", () => {
    render(
      <FolioProvider defaultSound={false}>
        <DropCapArticle headline="Paper Craft">
          <p>
            Intro prose
            <MarginNote number={1}>Margin reference detail.</MarginNote>
          </p>
        </DropCapArticle>
        <WashiNote label="Tape Note">Pinned note content</WashiNote>
        <BlueprintFrame title="Elevation A" drawingNo="DWG-01">
          Drafting content
        </BlueprintFrame>
        <WaxSeal monogram="FP" />
        <ReceiptSlip
          items={[{ label: "Zine #01", qty: 1, amount: "$12.00" }]}
          total="$12.00"
          paidStamp="PAID"
        />
      </FolioProvider>,
    );
    const trigger = screen.getByRole("button", { name: "[1]" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Margin reference detail.")).toBeInTheDocument();
    expect(screen.getByText("PAID")).toBeInTheDocument();
  });
});

describe("signature studios and full-app templates", () => {
  it("renders all 3 Signature Studios cleanly", () => {
    render(
      <FolioProvider defaultSound={false}>
        <RisographStudio />
        <EditorialLayoutComposer />
        <StampAndSealStudio />
      </FolioProvider>,
    );
    expect(screen.getByText(/Risograph Layer & Halftone Studio/i)).toBeInTheDocument();
    expect(screen.getByText(/Zine & Broadsheet Layout Composer/i)).toBeInTheDocument();
    expect(screen.getByText(/Stamp & Wax Seal Maker/i)).toBeInTheDocument();
  });

  it("renders all 3 Full-App Templates and supports Bookstore checkout stamping", () => {
    render(
      <FolioProvider defaultSound={false}>
        <TemplateDigitalMagazine locale="vi" />
        <TemplateFieldNotebook locale="en" />
        <TemplateIndieBookstore locale="en" />
      </FolioProvider>,
    );
    expect(screen.getByText(/TẠP CHÍ KINH TUYẾN/i)).toBeInTheDocument();
    expect(screen.getByText(/Archival Field Notebook & AI Reader/i)).toBeInTheDocument();

    const stampBtn = screen.getByRole("button", { name: /Stamp to Checkout/i });
    fireEvent.click(stampBtn);
    expect(screen.getByText("PAID · PRESS OK")).toBeInTheDocument();
  });
});
