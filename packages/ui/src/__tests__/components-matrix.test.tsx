import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  FolioProvider,
  FOLIO_THEMES,
  useFolio,
  CodeBlock,
  StampButton,
  PerforatedTicket,
  EditorialMasthead,
  TemplatePrintStudioPortfolio,
  BlueprintFrame,
  FieldNotebookEntry,
  WashiNote,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Alert,
  Badge,
  Breadcrumb,
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Kbd,
  Progress,
  Separator,
  Skeleton,
  Spinner,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "../index";

function ProviderStateProbe() {
  const { theme, mode, sound, reducedMotion } = useFolio();
  return (
    <div
      data-testid="probe"
      data-theme={theme}
      data-mode={mode}
      data-sound={String(sound)}
      data-reduced-motion={String(reducedMotion)}
    />
  );
}

describe("FolioProvider v2.2 defaults & accessibility", () => {
  it("defaults tactile sound to false to respect user audio preferences", () => {
    render(
      <FolioProvider>
        <ProviderStateProbe />
      </FolioProvider>,
    );
    expect(screen.getByTestId("probe").getAttribute("data-sound")).toBe("false");
  });

  it("renders core UI primitives cleanly across all 5 print materials", () => {
    for (const mat of FOLIO_THEMES) {
      const { container, unmount } = render(
        <FolioProvider target="self" defaultTheme={mat.id} defaultMode="light">
          <EditorialMasthead publication={`PRESS ${mat.name}`} />
          <Card>
            <CardHeader>
              <CardTitle>{mat.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge>{mat.id}</Badge>
              <Button>Action</Button>
              <Kbd>⌘K</Kbd>
              <Progress value={60} />
              <Separator />
              <Skeleton className="h-4 w-24" />
              <Spinner />
              <Alert title="Notice">Spec check</Alert>
              <Breadcrumb items={[{ label: "Docs" }, { label: mat.name }]} />
              <Accordion>
                <AccordionItem value="i1">
                  <AccordionTrigger>Spec</AccordionTrigger>
                  <AccordionContent>Detail</AccordionContent>
                </AccordionItem>
              </Accordion>
              <Tabs defaultValue="t1">
                <TabsList>
                  <TabsTrigger value="t1">Tab 1</TabsTrigger>
                </TabsList>
                <TabsContent value="t1">Panel</TabsContent>
              </Tabs>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Stock</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>{mat.paperStock}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
              <StampButton stampText="OK">Stamp</StampButton>
              <PerforatedTicket title="Pass" />
            </CardContent>
          </Card>
        </FolioProvider>,
      );

      const scope = container.querySelector('[data-folio-scope="self"]');
      expect(scope?.getAttribute("data-folio-theme")).toBe(mat.id);
      unmount();
    }
  });
});

describe("CodeBlock v2.2 wrap & localization", () => {
  it("toggles wrap mode and renders localized labels", () => {
    render(
      <FolioProvider>
        <CodeBlock
          filename="install.sh"
          code="npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/stamp-button.json"
          copyLabel="Sao chép"
          wrapLabel="Xuống dòng"
        />
      </FolioProvider>,
    );

    const wrapBtn = screen.getByRole("button", { name: "Xuống dòng" });
    expect(wrapBtn).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(wrapBtn);
    expect(wrapBtn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Sao chép" })).toBeInTheDocument();
  });
});

describe("TemplatePrintStudioPortfolio & v2.3 print/stationery craft", () => {
  it("switches print editions, drum passes, screen pitch, stock estimate, and approves proof stamp", () => {
    render(
      <FolioProvider defaultSound={false}>
        <TemplatePrintStudioPortfolio locale="en" />
      </FolioProvider>,
    );

    expect(screen.getByText(/Two-Drum Atelier/i)).toBeInTheDocument();

    // Switch edition
    fireEvent.click(screen.getByRole("button", { name: /Solstice Press Exhibition Poster/i }));
    expect(screen.getAllByText(/A3 Poster · Munken Pure 150gsm/i).length).toBeGreaterThanOrEqual(2);

    // Switch 2-drum pass inspector & halftone pitch (SegmentedControl role="radio")
    const pass1Btn = screen.getByRole("radio", { name: /^Pass 1$/i });
    fireEvent.click(pass1Btn);
    expect(pass1Btn).toHaveAttribute("aria-checked", "true");
    const posterPitchBtn = screen.getByRole("radio", { name: "Poster" });
    fireEvent.click(posterPitchBtn);
    expect(posterPitchBtn).toHaveAttribute("aria-checked", "true");

    // Set edition quantity via EditionStepper & switch 300gsm kraft stock
    const qtyInput = screen.getByRole("spinbutton", { name: /Edition quantity/i });
    fireEvent.change(qtyInput, { target: { value: "250" } });
    fireEvent.keyDown(qtyInput, { key: "Enter" });
    fireEvent.click(screen.getByRole("button", { name: /300gsm/i }));
    expect(screen.getByText(/250 · 300gsm/i)).toBeInTheDocument();

    // Approve press run stamp
    fireEvent.click(screen.getByRole("button", { name: /Approve & Queue Press Run/i }));
    expect(screen.getByText(/PROOF APPROVED/i)).toBeInTheDocument();
    expect(screen.getByText(/#RISO-250/i)).toBeInTheDocument();
  });

  it("renders BlueprintFrame datum reticle, FieldNotebookEntry pageNo, and WashiNote paperclip", () => {
    render(
      <FolioProvider defaultSound={false}>
        <BlueprintFrame
          title="Press Elevation"
          dimensions="312 × 165 MM"
          datumLabel="DATUM A1—D4"
        >
          <span>Drafting body</span>
        </BlueprintFrame>
        <FieldNotebookEntry date="29 DEC" title="Stationery Log" pageNo="no. 0029 · p. 1">
          <p>Field notes</p>
        </FieldNotebookEntry>
        <WashiNote pinStyle="paperclip" label="PINNED">
          Clipped note
        </WashiNote>
      </FolioProvider>,
    );
    expect(screen.getByText("DATUM A1—D4")).toBeInTheDocument();
    expect(screen.getByText(/312 × 165 MM/)).toBeInTheDocument();
    expect(screen.getByText("no. 0029 · p. 1")).toBeInTheDocument();
    expect(screen.getByText("Clipped note")).toBeInTheDocument();
  });

  it("renders Vietnamese copy cleanly", () => {
    render(
      <FolioProvider defaultSound={false}>
        <TemplatePrintStudioPortfolio locale="vi" />
      </FolioProvider>,
    );
    expect(screen.getByText(/Xưởng In Hai Trục/i)).toBeInTheDocument();
  });
});
