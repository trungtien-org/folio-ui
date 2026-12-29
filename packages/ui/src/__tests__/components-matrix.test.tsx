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

describe("TemplatePrintStudioPortfolio (v2.2)", () => {
  it("switches print editions, updates quantity/stock estimate, and approves proof stamp", () => {
    render(
      <FolioProvider defaultSound={false}>
        <TemplatePrintStudioPortfolio locale="en" />
      </FolioProvider>,
    );

    expect(screen.getByText(/Two-Drum Atelier/i)).toBeInTheDocument();

    // Switch edition
    fireEvent.click(screen.getByRole("button", { name: /Solstice Press Exhibition Poster/i }));
    expect(screen.getAllByText(/A3 Poster · Munken Pure 150gsm/i).length).toBeGreaterThanOrEqual(2);

    // Switch quantity tier
    fireEvent.click(screen.getByRole("button", { name: "250" }));
    expect(screen.getByText(/250 · 240gsm/i)).toBeInTheDocument();

    // Approve press run stamp
    fireEvent.click(screen.getByRole("button", { name: /Approve & Queue Press Run/i }));
    expect(screen.getByText(/PROOF APPROVED/i)).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(/#RISO-250/i);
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
