import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  Avatar,
  Badge,
  BlueprintFrame,
  BookmarkRibbon,
  Breadcrumb,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  CodeBlock,
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
  FieldNotebookEntry,
  IndexCardDeck,
  Input,
  Kbd,
  MarginNote,
  MarginNoteContainer,
  Pagination,
  PerforatedTicket,
  Progress,
  RadioGroup,
  RadioItem,
  ReceiptSlip,
  RisographDuotoneCanvas,
  Select,
  Separator,
  Slider,
  Spinner,
  StampButton,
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
  Textarea,
  ToggleGroup,
  ToggleGroupItem,
  WashiNote,
  WaxSeal,
  useFolioToast,
} from "folio-ui";
import type { Locale } from "../i18n/translations";

export function CatalogPage({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const { toast } = useFolioToast();
  const [filter, setFilter] = React.useState<"all" | "signature" | "base">("all");
  const [sliderVal, setSliderVal] = React.useState(68);
  const [page, setPage] = React.useState(2);
  const [paperStock, setPaperStock] = React.useState("cotton");

  const showSignature = filter === "all" || filter === "signature";
  const showBase = filter === "all" || filter === "base";

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--folio-border)] pb-4">
        <div>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            {isVi ? "DANH MỤC 58 THÀNH PHẦN & KHỐI IN ẤN" : "CATALOG · 35 BASE UI + 20 PRINT BLOCKS"}
          </span>
          <h1 className="folio-font-display text-3xl sm:text-4xl font-bold text-[var(--folio-fg)] mt-1">
            {isVi ? "Kho Thành Phần Tương Tác Trực Tiếp" : "Interactive Components & Print Blocks"}
          </h1>
        </div>
        <div className="flex gap-1.5">
          {(
            [
              { id: "all", label: isVi ? "Tất cả" : "All" },
              { id: "signature", label: isVi ? "Khối in ấn đặc trưng" : "Signature Print" },
              { id: "base", label: isVi ? "Base UI (@base-ui)" : "Base UI" },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`folio-focus folio-font-mono text-xs px-3 py-1.5 border rounded-[var(--folio-radius-sm)] cursor-pointer ${
                filter === f.id
                  ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                  : "bg-[var(--folio-surface)] text-[var(--folio-fg)] border-[var(--folio-rule)]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {showSignature && (
        <section className="space-y-6">
          <h2 className="folio-font-display text-2xl font-bold border-b border-[var(--folio-rule)] pb-2">
            {isVi ? "Khối Chất Liệu Giấy & In Ấn Đặc Trưng" : "Signature Tactile Print & Editorial Blocks"}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* StampButton + WaxSeal */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>StampButton &amp; WaxSeal</CardTitle>
                  <Badge variant="accent">stamp-button · wax-seal</Badge>
                </div>
                <CardDescription>
                  {isVi
                    ? "Đóng dấu mộc để lại vệt mực nghiêng tự nhiên và con dấu sáp nổi có âm thanh Web Audio."
                    : "Rubber ink stamp with weathered tilted impression and embossed scalloped wax seal."}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center justify-between gap-4">
                <StampButton stampText={isVi ? "DUYỆT BẢN IN" : "FIRST EDITION"}>
                  {isVi ? "Đóng dấu" : "Stamp Sheet"}
                </StampButton>
                <div className="flex items-center gap-3">
                  <WaxSeal monogram="FP" pigment="vermilion" size={72} />
                  <WaxSeal monogram="VN" subtitle="SAIGON PRESS" pigment="forest" size={72} />
                </div>
              </CardContent>
              <CardFooter>
                <code className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
                  npx @folio-ui/cli add stamp-button wax-seal
                </code>
              </CardFooter>
            </Card>

            {/* PerforatedTicket */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>PerforatedTicket</CardTitle>
                  <Badge variant="ink2">perforated-ticket</Badge>
                </div>
                <CardDescription>
                  {isVi
                    ? "Vé sự kiện có rãnh đục lỗ bán nguyệt và nút xé rọc cuống vé có tiếng xé giấy."
                    : "Admission ticket with semicircular notches and interactive tear-off perforation stub."}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <PerforatedTicket
                  title={isVi ? "Đêm In Lụa & Đọc Sách" : "Risograph & Poetry Salon"}
                  subtitle={isVi ? "Nhấn nút Xé cuống để thử" : "Click Tear stub to detach"}
                  price="$15"
                  className="w-full"
                />
              </CardContent>
            </Card>

            {/* IndexCardDeck */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>IndexCardDeck</CardTitle>
                  <Badge>index-card</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <IndexCardDeck
                  entries={[
                    {
                      id: "idx1",
                      tabLabel: "RISO",
                      catalogNo: "INK-01",
                      title: "Fluorescent Pink × Medium Blue",
                      content: isVi
                        ? "Hai lớp mực đậu nành bán trong suốt chồng nhau tạo sắc tím mận sâu lắng."
                        : "Two translucent soy drums overprinting into a rich violet third tone.",
                    },
                    {
                      id: "idx2",
                      tabLabel: "TUFTE",
                      catalogNo: "GRID-02",
                      title: "Margin Notes vs Footnotes",
                      content: isVi
                        ? "Chú thích lề nằm cạnh câu văn giúp người đọc không bị ngắt quãng."
                        : "Adjacent sidenotes preserve reading continuity without eye jumps.",
                    },
                    {
                      id: "idx3",
                      tabLabel: "PAPER",
                      catalogNo: "GSM-03",
                      title: "Uncoated 140gsm Stock",
                      content: "Warm cream cotton reflectance softens prolonged reading contrast.",
                    },
                  ]}
                />
              </CardContent>
            </Card>

            {/* WashiNote + BookmarkRibbon */}
            <Card className="relative overflow-hidden">
              <div className="absolute top-0 right-5">
                <BookmarkRibbon label="P. 42" progress={75} />
              </div>
              <CardHeader className="pr-24">
                <CardTitle>WashiNote &amp; BookmarkRibbon</CardTitle>
                <CardDescription>
                  {isVi
                    ? "Ghi chú dán băng keo washi họa tiết Nhật và dải ruy-băng đánh dấu trang."
                    : "Translucent patterned washi-taped notes and interactive satin bookmark ribbons."}
                </CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <WashiNote label="STRIPED WASHI" tapePattern="stripes" tapeColor="accent" tilt="left">
                  {isVi
                    ? "Dùng giấy kem Midori để mắt đọc thoải mái hơn."
                    : "Midori MD cream stock softens glare on bright displays."}
                </WashiNote>
                <WashiNote label="DOTTED WASHI" tapePattern="dots" tapeColor="ink2" tilt="right">
                  {isVi
                    ? "Băng keo washi bán trong suốt để lộ thớ giấy bên dưới."
                    : "Translucent washi strips let the underlying grain breathe."}
                </WashiNote>
              </CardContent>
            </Card>

            {/* BlueprintFrame */}
            <BlueprintFrame
              title={isVi ? "BẢN VẼ CẤU TRÚC LƯỚI BIÊN TẬP" : "EDITORIAL GRID ELEVATION"}
              drawingNo="DWG-FOLIO-04"
              scale="1:10"
              revision="REV. 1.0"
            >
              <MarginNoteContainer>
                <p className="folio-font-serif text-sm leading-7">
                  {isVi
                    ? "Khung bản vẽ kỹ thuật tích hợp dấu cắt góc (crop marks), lưới tọa độ và khung tên bản vẽ chuẩn kiến trúc."
                    : "Architectural cyanotype drafting frame with corner crop marks, coordinate margins, and engineering title block."}
                  <MarginNote number={1}>
                    {isVi
                      ? "Thử chuyển sang chất liệu Blueprint (Dark) ở thanh trên cùng để thấy hiệu ứng xanh Phổ nguyên bản."
                      : "Switch to Blueprint Dark in the top material bar for authentic Prussian cyanotype."}
                  </MarginNote>
                </p>
              </MarginNoteContainer>
            </BlueprintFrame>

            {/* ReceiptSlip & FieldNotebookEntry */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
              <ReceiptSlip
                items={[
                  { label: "Riso Print #12", qty: 1, amount: "$24.00" },
                  { label: "Midori Notebook", qty: 2, amount: "$18.00" },
                ]}
                total="$42.00"
                paidStamp="PAID"
              />
              <FieldNotebookEntry
                date="28.12"
                weekday="MON"
                location="Saigon"
                title={isVi ? "Nhật ký xưởng giấy" : "Paper Mill Log"}
                highlight={isVi ? "Mực bám đều trên giấy 140gsm." : "Even soy ink uptake on 140gsm."}
                tags={["midori", "ink"]}
              >
                <p>
                  {isVi
                    ? "Gáy khâu chỉ đỏ tạo cảm giác cuốn sổ thực sự mở phẳng."
                    : "Stitched left binding spine frames daily field observations."}
                </p>
              </FieldNotebookEntry>
            </div>
          </div>

          <RisographDuotoneCanvas
            width={680}
            height={260}
            motif="waves"
            inkA="#FFB511"
            inkB="#3255A4"
            caption="RisographDuotoneCanvas — 2-Drum Tidal Waves Halftone"
            showExport
            className="w-full"
          />
        </section>
      )}

      {showBase && (
        <section className="space-y-6">
          <h2 className="folio-font-display text-2xl font-bold border-b border-[var(--folio-rule)] pb-2">
            {isVi ? "35 Thành Phần Base UI (Accessible @base-ui/react)" : "35 Accessible Base UI Components (@base-ui/react)"}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Buttons, Badges, Avatars, Spinner, Kbd */}
            <Card>
              <CardHeader>
                <CardTitle>Button, Badge, Avatar, Kbd &amp; Spinner</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="editorial">Editorial Link</Button>
                  <Button variant="destructive">Destructive</Button>
                </div>
                <Separator />
                <div className="flex flex-wrap items-center gap-2">
                  <Badge>Default</Badge>
                  <Badge variant="accent">Accent</Badge>
                  <Badge variant="ink2">Ink 2</Badge>
                  <Badge variant="success">Verified</Badge>
                  <Badge variant="warning">Draft</Badge>
                  <Badge variant="danger">Errata</Badge>
                  <Kbd>⌘</Kbd>
                  <Kbd>K</Kbd>
                  <Spinner size={18} />
                  <Avatar fallback="MT" size="sm" />
                  <Avatar fallback="FP" size="md" />
                </div>
              </CardContent>
            </Card>

            {/* Forms: Input, Textarea, Select, Checkbox, Switch, Radio, Slider */}
            <Card>
              <CardHeader>
                <CardTitle>Form Controls &amp; Ruled Inputs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Input placeholder={isVi ? "Nhập tiêu đề ấn phẩm..." : "Publication title..."} />
                  <Input variant="ruled" placeholder={isVi ? "Dòng kẻ sổ tay..." : "Ruled notebook line..."} />
                </div>
                <Select
                  value={paperStock}
                  onValueChange={setPaperStock}
                  options={[
                    { value: "cotton", label: "Uncoated Cotton 140gsm" },
                    { value: "midori", label: "Midori MD Cream 80gsm" },
                    { value: "kraft", label: "Recycled Kraft 160gsm" },
                  ]}
                />
                <Textarea ruled placeholder={isVi ? "Viết bản thảo trên giấy kẻ ngang..." : "Draft manuscript lines..."} />
                <div className="flex flex-wrap items-center gap-5">
                  <Checkbox defaultChecked label={isVi ? "Bật hạt giấy" : "Paper Grain"} />
                  <Switch defaultChecked label={isVi ? "Chồng mực Riso" : "Soy Overprint"} />
                </div>
                <Slider
                  value={sliderVal}
                  onValueChange={(v) => setSliderVal(Array.isArray(v) ? v[0] : v)}
                  label={isVi ? "Độ phủ mực (Ink Coverage)" : "Ink Coverage"}
                  valueDisplay={`${sliderVal}%`}
                />
                <RadioGroup defaultValue="first">
                  <RadioItem value="first" label="First Edition (Numbered)" description="Signed & wax-sealed" />
                  <RadioItem value="open" label="Open Print Run" />
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Tabs, Accordion, Dialog, Toast, Progress, Pagination, Breadcrumb */}
            <Card>
              <CardHeader>
                <CardTitle>Tabs, Accordion, Dialog, Toast &amp; Navigation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <Breadcrumb
                  items={[
                    { label: "Folio Press" },
                    { label: "Archive" },
                    { label: "Issue 14" },
                  ]}
                />

                <Tabs defaultValue="tab1">
                  <TabsList>
                    <TabsTrigger value="tab1">Colophon</TabsTrigger>
                    <TabsTrigger value="tab2">Paper Spec</TabsTrigger>
                    <TabsTrigger value="tab3">Inks</TabsTrigger>
                  </TabsList>
                  <TabsContent value="tab1" className="text-sm text-[var(--folio-muted)]">
                    Set in Fraunces, Source Serif 4, Be Vietnam Pro, and IBM Plex Mono.
                  </TabsContent>
                  <TabsContent value="tab2" className="text-sm text-[var(--folio-muted)]">
                    140gsm uncoated cotton with 180×180 tiled SVG turbulence grain.
                  </TabsContent>
                  <TabsContent value="tab3" className="text-sm text-[var(--folio-muted)]">
                    Soy-based Fluorescent Pink, Medium Blue, Sunflower, and Warm Black.
                  </TabsContent>
                </Tabs>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Dialog>
                    <DialogTrigger className="folio-focus folio-press inline-flex h-9 items-center px-3.5 text-xs font-medium bg-[var(--folio-surface-alt)] border border-[var(--folio-border)] rounded-[var(--folio-radius)] cursor-pointer">
                      Open Print Dialog
                    </DialogTrigger>
                    <DialogContent
                      title={isVi ? "Xác nhận xuất bản in" : "Confirm Press Proof"}
                      description="Base UI accessible modal sheet with focus trap and ESC close."
                    >
                      <p className="text-sm text-[var(--folio-muted)] mb-4">
                        All 5 materials inherit surface border, shadow, and serif display hierarchy.
                      </p>
                      <div className="flex justify-end gap-2">
                        <DialogClose className="px-3 py-1.5 text-xs border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] cursor-pointer">
                          Close
                        </DialogClose>
                      </div>
                    </DialogContent>
                  </Dialog>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      toast({
                        title: isVi ? "Đã lưu bản in thử" : "Press Proof Saved",
                        description: "Folio #14 queued for Risograph separation.",
                        tone: "success",
                      })
                    }
                  >
                    Trigger Toast
                  </Button>

                  <ToggleGroup defaultValue={["serif"]}>
                    <ToggleGroupItem value="serif">Serif</ToggleGroupItem>
                    <ToggleGroupItem value="sans">Sans</ToggleGroupItem>
                    <ToggleGroupItem value="mono">Mono</ToggleGroupItem>
                  </ToggleGroup>
                </div>

                <Progress value={sliderVal} label="Press Run Progress" showValue />
                <Pagination page={page} totalPages={5} onPageChange={setPage} />

                <Accordion>
                  <AccordionItem value="q1">
                    <AccordionTrigger>
                      {isVi ? "Tại sao dùng hạt giấy SVG lặp tile?" : "Why tiled SVG paper grain?"}
                    </AccordionTrigger>
                    <AccordionContent>
                      A 180×180 data-URI fractalNoise tile avoids full-viewport SVG filter repaints on scroll.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="q2">
                    <AccordionTrigger>
                      {isVi ? "Có tương thích shadcn CLI không?" : "Is it shadcn CLI compatible?"}
                    </AccordionTrigger>
                    <AccordionContent>
                      Yes — every component compiles to standard Registry JSON under /r/&lt;name&gt;.json.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>

            {/* Editorial Table + Alert + CodeBlock */}
            <div className="space-y-5">
              <Alert
                tone="info"
                title={isVi ? "Ghi chú xuất bản" : "Editorial Notice"}
              >
                {isVi
                  ? "Mọi thành phần đều tự động thích ứng khi bạn đổi 1 trong 5 chất liệu ở thanh trên."
                  : "Every component adapts automatically when you switch materials or Light/Dark mode above."}
              </Alert>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Material</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>Contrast</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Risograph</TableCell>
                    <TableCell>Cotton 140gsm</TableCell>
                    <TableCell>AAA (15.8:1)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Broadsheet</TableCell>
                    <TableCell>Newsprint 90gsm</TableCell>
                    <TableCell>AAA (17.6:1)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Notebook</TableCell>
                    <TableCell>Midori MD 80gsm</TableCell>
                    <TableCell>AAA (13.0:1)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Blueprint</TableCell>
                    <TableCell>Cyanotype 120gsm</TableCell>
                    <TableCell>AAA (14.7:1)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Zine</TableCell>
                    <TableCell>Kraft 160gsm</TableCell>
                    <TableCell>AAA (14.1:1)</TableCell>
                  </TableRow>
                </TableBody>
              </Table>

              <CodeBlock
                filename="install.sh"
                code={`npx @folio-ui/cli add folio-provider stamp-button perforated-ticket margin-note`}
              />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
