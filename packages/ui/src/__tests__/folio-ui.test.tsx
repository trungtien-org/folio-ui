import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  FolioProvider,
  FOLIO_THEMES,
  FOLIO_ICON_NAMES,
  FolioThemeSwitcher,
  Button,
  ActionButton,
  HoldButton,
  AnimatedNumber,
  Countdown,
  AnnouncementBar,
  Calendar,
  DatePicker,
  Carousel,
  Combobox,
  ContextMenu,
  Drawer,
  FileDropzone,
  FormField,
  Input,
  InputGroup,
  OtpInput,
  SecretField,
  TagInput,
  Resizable,
  StampButton,
  PerforatedTicket,
  IndexCardDeck,
  MarginNote,
  ReceiptSlip,
  WaxSeal,
  BlueprintFrame,
  WashiNote,
  DropCapArticle,
  DataTable,
  DataFlow,
  KanbanBoard,
  Timeline,
  UptimeHeatmap,
  EditorialChart,
  StatBar,
  Leaderboard,
  AiAgentCard,
  ExecutionTrace,
  FullChat,
  PromptLibrary,
  PressTerminal,
  NotificationCenter,
  AppShell,
  ControlCenter,
  FocusTimer,
  ProjectChecklist,
  ExportPanel,
  PalettePicker,
  AudioArticlePlayer,
  Questionnaire,
  PricingTable,
  AuthCard,
  MarketingShowcase,
  Editorial404,
  WeatherAlmanac,
  FolderDeck,
  FloatingDock,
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

describe("v2.0 Base UI primitives", () => {
  it("renders all 18 new Base UI primitives and handles core interactions", () => {
    render(
      <FolioProvider defaultSound={false}>
        <ActionButton>Run Proof</ActionButton>
        <HoldButton>Hold Press</HoldButton>
        <AnimatedNumber value={105} prefix="#" />
        <Countdown initialSeconds={3600} />
        <AnnouncementBar message="Special v2.0 edition" />
        <Calendar defaultValue={new Date(2026, 11, 28)} />
        <DatePicker defaultValue={new Date(2026, 11, 28)} />
        <Carousel
          slides={[
            { id: "1", kicker: "PLATE 01", content: <div>Slide One</div> },
            { id: "2", kicker: "PLATE 02", content: <div>Slide Two</div> },
          ]}
        />
        <Combobox options={[{ value: "cotton", label: "Cotton 140gsm" }]} defaultValue="cotton" />
        <ContextMenu items={[{ id: "a", label: "Inspect" }]}>
          <div>Context Zone</div>
        </ContextMenu>
        <Drawer open={false} onOpenChange={() => {}} title="Hidden Drawer">
          Body
        </Drawer>
        <FileDropzone />
        <FormField label="ISSN">
          <InputGroup prefix="ISSN">
            <Input defaultValue="2026-14" />
          </InputGroup>
        </FormField>
        <OtpInput defaultValue="123456" />
        <SecretField defaultValue="folio_secret_123" />
        <TagInput defaultValue={["riso"]} suggestions={["tufte"]} />
        <Resizable first={<div>Col A</div>} second={<div>Col B</div>} />
      </FolioProvider>,
    );

    expect(screen.getByText("#105")).toBeInTheDocument();
    expect(screen.getByText("Slide One")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    expect(screen.getByText("Slide Two")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "+ tufte" }));
    expect(screen.getByText("#tufte")).toBeInTheDocument();

    const secretToggle = screen.getByRole("button", { name: "Reveal secret" });
    fireEvent.click(secretToggle);
    expect(screen.getByRole("button", { name: "Hide secret" })).toBeInTheDocument();
  });
});

describe("v2.0 App, Data, AI, Workspace & SaaS Print Blocks", () => {
  it("renders Data & Ops blocks and filters DataTable", () => {
    render(
      <FolioProvider defaultSound={false}>
        <DataTable
          columns={[
            { key: "title", header: "Issue" },
            { key: "copies", header: "Copies", align: "right" },
          ]}
          data={[
            { id: "1", title: "Saigon Risograph", copies: 500 },
            { id: "2", title: "Broadsheet Annual", copies: 1200 },
          ]}
        />
        <DataFlow />
        <KanbanBoard />
        <Timeline />
        <UptimeHeatmap />
        <EditorialChart />
        <StatBar />
        <Leaderboard />
      </FolioProvider>,
    );

    const search = screen.getByPlaceholderText("Search ledger...");
    fireEvent.change(search, { target: { value: "Broadsheet" } });
    expect(screen.getByText("Broadsheet Annual")).toBeInTheDocument();
    expect(screen.queryByText("Saigon Risograph")).not.toBeInTheDocument();
  });

  it("renders AI, Workspace & SaaS Delight blocks interactively", () => {
    render(
      <FolioProvider defaultSound={false}>
        <AiAgentCard />
        <ExecutionTrace />
        <FullChat />
        <PromptLibrary />
        <PressTerminal />
        <NotificationCenter />
        <AppShell />
        <ControlCenter />
        <FocusTimer />
        <ProjectChecklist />
        <ExportPanel />
        <PalettePicker />
        <AudioArticlePlayer />
        <Questionnaire />
        <PricingTable />
        <AuthCard />
        <MarketingShowcase />
        <Editorial404 />
        <WeatherAlmanac />
        <FolderDeck />
        <FloatingDock />
      </FolioProvider>,
    );

    // Stamp Editorial404 errata slip
    fireEvent.click(screen.getByRole("button", { name: /Stamp Errata Slip/i }));
    expect(screen.getByText(/ERRATA FILED/i)).toBeInTheDocument();

    // Switch FolderDeck tab
    fireEvent.click(screen.getByRole("tab", { name: /02 · TYPE/i }));
    expect(screen.getByText(/Bilingual Editorial Type Specimen/i)).toBeInTheDocument();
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
