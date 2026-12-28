import * as React from "react";

export interface FolioIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number;
}

export type FolioIconCategory =
  | "printmaking"
  | "stationery"
  | "editorial"
  | "drafting"
  | "interface";

function createIcon(
  displayName: string,
  paths: React.ReactNode,
): React.FC<FolioIconProps> {
  const Icon: React.FC<FolioIconProps> = ({
    size = 20,
    strokeWidth = 1.65,
    className,
    ...props
  }) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={props["aria-label"] ? undefined : true}
      className={className}
      {...props}
    >
      {paths}
    </svg>
  );
  Icon.displayName = displayName;
  return Icon;
}

/* --- Printmaking & Press (12) --- */
export const RisoDrumIcon = createIcon(
  "RisoDrumIcon",
  <>
    <ellipse cx="12" cy="7" rx="7" ry="3" />
    <path d="M5 7v10c0 1.66 3.13 3 7 3s7-1.34 7-3V7" />
    <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" />
    <circle cx="9.5" cy="10.2" r="0.6" fill="currentColor" />
    <circle cx="14.5" cy="10.2" r="0.6" fill="currentColor" />
  </>,
);

export const HalftoneDotsIcon = createIcon(
  "HalftoneDotsIcon",
  <>
    <circle cx="6" cy="6" r="2.2" fill="currentColor" stroke="none" />
    <circle cx="12" cy="6" r="1.7" fill="currentColor" stroke="none" />
    <circle cx="18" cy="6" r="1.1" fill="currentColor" stroke="none" />
    <circle cx="6" cy="12" r="1.7" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="18" cy="12" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="6" cy="18" r="1.2" fill="currentColor" stroke="none" />
    <circle cx="12" cy="18" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="18" cy="18" r="0.7" fill="currentColor" stroke="none" />
  </>,
);

export const RubberStampIcon = createIcon(
  "RubberStampIcon",
  <>
    <path d="M9.5 11.5V8a2.5 2.5 0 1 1 5 0v3.5" />
    <path d="M5 14.5a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3V17H5v-2.5Z" />
    <path d="M4 20h16" />
  </>,
);

export const WaxSealIcon = createIcon(
  "WaxSealIcon",
  <>
    <path d="M12 3.2c1.2 0 1.8.9 2.9 1.1 1.1.2 2-.4 2.9.4.9.9.3 1.8.5 2.9.2 1.1 1.1 1.7 1.1 2.9s-.9 1.8-1.1 2.9c-.2 1.1.4 2-.4 2.9-.9.9-1.8.3-2.9.5-1.1.2-1.7 1.1-2.9 1.1s-1.8-.9-2.9-1.1c-1.1-.2-2 .4-2.9-.4-.9-.9-.3-1.8-.5-2.9C5.6 12.4 4.7 11.8 4.7 10.6s.9-1.8 1.1-2.9c.2-1.1-.4-2 .4-2.9.9-.9 1.8-.3 2.9-.5C10.2 4.1 10.8 3.2 12 3.2Z" />
    <circle cx="12" cy="10.6" r="3.4" />
    <path d="M9.5 17.5 8 21.5l4-1.6 4 1.6-1.5-4" />
  </>,
);

export const PrintingPressIcon = createIcon(
  "PrintingPressIcon",
  <>
    <path d="M4 18h16" />
    <path d="M6 18v-5h12v5" />
    <path d="M8 13V6h8v7" />
    <path d="M12 3v3" />
    <path d="M9 9h6" />
  </>,
);

export const InkBottleIcon = createIcon(
  "InkBottleIcon",
  <>
    <path d="M9 4h6v3H9z" />
    <path d="M10 7 6.5 11.5A3 3 0 0 0 6 13.2V19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-5.8a3 3 0 0 0-.5-1.7L14 7" />
    <path d="M6 15h12" />
  </>,
);

export const CropMarksIcon = createIcon(
  "CropMarksIcon",
  <>
    <path d="M6 2v4H2" />
    <path d="M18 2v4h4" />
    <path d="M6 22v-4H2" />
    <path d="M18 22v-4h4" />
    <rect x="7.5" y="7.5" width="9" height="9" />
  </>,
);

export const RegistrationTargetIcon = createIcon(
  "RegistrationTargetIcon",
  <>
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
    <path d="M12 2v20" />
    <path d="M2 12h20" />
  </>,
);

export const PerforationIcon = createIcon(
  "PerforationIcon",
  <>
    <path d="M4 5h16v4a2 2 0 0 0 0 6v4H4v-4a2 2 0 0 0 0-6V5Z" />
    <path d="M10 5v14" strokeDasharray="2 2.5" />
  </>,
);

export const ScissorsIcon = createIcon(
  "ScissorsIcon",
  <>
    <circle cx="6.5" cy="6.5" r="2.5" />
    <circle cx="6.5" cy="17.5" r="2.5" />
    <path d="M8.5 8.5 19 18" />
    <path d="M8.5 15.5 19 6" />
  </>,
);

export const PostmarkIcon = createIcon(
  "PostmarkIcon",
  <>
    <circle cx="9" cy="12" r="5" />
    <path d="M7 12h4" />
    <path d="M15 9c1.5-1 3 1 5 0" />
    <path d="M15 12c1.5-1 3 1 5 0" />
    <path d="M15 15c1.5-1 3 1 5 0" />
  </>,
);

export const OverprintLayersIcon = createIcon(
  "OverprintLayersIcon",
  <>
    <circle cx="9.5" cy="10.5" r="5.5" />
    <circle cx="14.5" cy="13.5" r="5.5" />
  </>,
);

/* --- Stationery & Paper Craft (10) --- */
export const FountainPenIcon = createIcon(
  "FountainPenIcon",
  <>
    <path d="M14.5 3.5 20.5 9.5 11 19l-6.5 1.5L6 14l8.5-10.5Z" />
    <path d="M12.5 5.5 18.5 11.5" />
    <path d="M4.5 20.5 10 15" />
    <circle cx="10.8" cy="14.2" r="0.8" fill="currentColor" />
  </>,
);

export const FeatherQuillIcon = createIcon(
  "FeatherQuillIcon",
  <>
    <path d="M20 4c-5.5.5-10.5 4.2-13 10l-3 6 6-3c5.8-2.5 9.5-7.5 10-13Z" />
    <path d="M4 20 15 9" />
    <path d="M11 13h5" />
  </>,
);

export const NotebookIcon = createIcon(
  "NotebookIcon",
  <>
    <rect x="5" y="3" width="14" height="18" rx="1.5" />
    <path d="M9 3v18" />
    <path d="M3.5 7h3" />
    <path d="M3.5 12h3" />
    <path d="M3.5 17h3" />
    <path d="M12 8h4" />
    <path d="M12 12h4" />
  </>,
);

export const WashiTapeIcon = createIcon(
  "WashiTapeIcon",
  <>
    <path d="m4 14 10-10 6 6-10 10-1.5-2-2 1-1-2.5L4 14Z" />
    <path d="m10 8 6 6" strokeDasharray="2 2" />
  </>,
);

export const PaperclipIcon = createIcon(
  "PaperclipIcon",
  <>
    <path d="m20.5 11.2-8.4 8.4a5 5 0 0 1-7.1-7.1l9.2-9.2a3.3 3.3 0 0 1 4.7 4.7l-9.2 9.2a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8" />
  </>,
);

export const BookmarkRibbonIcon = createIcon(
  "BookmarkRibbonIcon",
  <>
    <path d="M6 3h12v18l-6-4-6 4V3Z" />
    <path d="M9 7h6" />
  </>,
);

export const IndexTabIcon = createIcon(
  "IndexTabIcon",
  <>
    <path d="M3 8a2 2 0 0 1 2-2h4.5l2 2H19a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8Z" />
    <path d="M7 13h10" />
    <path d="M7 16h6" />
  </>,
);

export const EnvelopeIcon = createIcon(
  "EnvelopeIcon",
  <>
    <rect x="3" y="5" width="18" height="14" rx="1.5" />
    <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
  </>,
);

export const ReceiptIcon = createIcon(
  "ReceiptIcon",
  <>
    <path d="M5 3v18l2.5-1.5L10 21l2-1.5L14 21l2.5-1.5L19 21V3l-2.5 1.5L14 3l-2 1.5L10 3 7.5 4.5 5 3Z" />
    <path d="M8.5 9h7" />
    <path d="M8.5 12.5h7" />
    <path d="M8.5 16h4" />
  </>,
);

export const ArchivalBoxIcon = createIcon(
  "ArchivalBoxIcon",
  <>
    <rect x="3" y="4" width="18" height="4" rx="1" />
    <path d="M5 8v11a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V8" />
    <path d="M9.5 12.5h5" />
  </>,
);

/* --- Editorial & Publishing (10) --- */
export const BroadsheetIcon = createIcon(
  "BroadsheetIcon",
  <>
    <path d="M4 4h13v16H5.5A1.5 1.5 0 0 1 4 18.5V4Z" />
    <path d="M17 7h3v11.5a1.5 1.5 0 0 1-1.5 1.5H17" />
    <path d="M7 8h7" />
    <path d="M7 11.5h3v4.5H7z" />
    <path d="M12 12h2" />
    <path d="M12 15h2" />
  </>,
);

export const MarginNoteIcon = createIcon(
  "MarginNoteIcon",
  <>
    <path d="M4 5h9" />
    <path d="M4 9h9" />
    <path d="M4 13h9" />
    <path d="M4 17h6" />
    <path d="M15.5 4v16" strokeDasharray="2 2" />
    <path d="M18 8h3" />
    <path d="M18 11h3" />
  </>,
);

export const DropCapIcon = createIcon(
  "DropCapIcon",
  <>
    <path d="M4 13V6h5" />
    <path d="M4 9.5h4" />
    <path d="M12 6h8" />
    <path d="M12 10h8" />
    <path d="M4 16h16" />
    <path d="M4 19.5h12" />
  </>,
);

export const ZineStapleIcon = createIcon(
  "ZineStapleIcon",
  <>
    <path d="M12 4 4 6.5V19l8-2.5L20 19V6.5L12 4Z" />
    <path d="M12 4v12.5" />
    <path d="M10.8 8.5h2.4" />
    <path d="M10.8 13.5h2.4" />
  </>,
);

export const BookOpenIcon = createIcon(
  "BookOpenIcon",
  <>
    <path d="M12 6.5C10.2 5 7.5 4.5 4 5v13c3.5-.5 6.2 0 8 1.5 1.8-1.5 4.5-2 8-1.5V5c-3.5-.5-6.2 0-8 1.5Z" />
    <path d="M12 6.5v13" />
  </>,
);

export const TypewriterIcon = createIcon(
  "TypewriterIcon",
  <>
    <path d="M7 9V4h10v5" />
    <rect x="3" y="9" width="18" height="10" rx="2" />
    <path d="M7 13h1" />
    <path d="M11 13h2" />
    <path d="M16 13h1" />
    <path d="M8 16h8" />
  </>,
);

export const QuoteMarkIcon = createIcon(
  "QuoteMarkIcon",
  <>
    <path d="M10 8H6a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2v1a3 3 0 0 1-3 3" />
    <path d="M20 8h-4a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2v1a3 3 0 0 1-3 3" />
  </>,
);

export const ColumnsGridIcon = createIcon(
  "ColumnsGridIcon",
  <>
    <rect x="3" y="4" width="18" height="16" rx="1" />
    <path d="M9 4v16" />
    <path d="M15 4v16" />
  </>,
);

export const ColophonIcon = createIcon(
  "ColophonIcon",
  <>
    <path d="M12 3 4 12l8 9 8-9-8-9Z" />
    <circle cx="12" cy="12" r="2.2" />
  </>,
);

export const FoldedMapIcon = createIcon(
  "FoldedMapIcon",
  <>
    <path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2V6Z" />
    <path d="M9 4v14" />
    <path d="M15 6v14" />
  </>,
);

/* --- Drafting & Blueprint (6) --- */
export const BlueprintIcon = createIcon(
  "BlueprintIcon",
  <>
    <rect x="3" y="4" width="18" height="16" rx="1" />
    <path d="M3 15h18" />
    <path d="M14 15v5" />
    <path d="M7 8h5v4H7z" />
    <path d="M15 8h3" />
    <path d="M15 11h2" />
  </>,
);

export const RulerIcon = createIcon(
  "RulerIcon",
  <>
    <path d="m16.5 3.5 4 4L7.5 20.5l-4-4L16.5 3.5Z" />
    <path d="m14 6 2 2" />
    <path d="m11 9 2 2" />
    <path d="m8 12 2 2" />
  </>,
);

export const DraftingCompassIcon = createIcon(
  "DraftingCompassIcon",
  <>
    <circle cx="12" cy="5.5" r="2" />
    <path d="m11 7.3-5.5 13" />
    <path d="m13 7.3 5.5 13" />
    <path d="M6.5 15.5a9.5 9.5 0 0 0 11 0" />
  </>,
);

export const ScaleGridIcon = createIcon(
  "ScaleGridIcon",
  <>
    <rect x="3" y="3" width="18" height="18" rx="1" />
    <path d="M3 9h18" />
    <path d="M3 15h18" />
    <path d="M9 3v18" />
    <path d="M15 3v18" />
  </>,
);

export const MagnifierIcon = createIcon(
  "MagnifierIcon",
  <>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="m20 20-4.6-4.6" />
  </>,
);

export const SwatchDeckIcon = createIcon(
  "SwatchDeckIcon",
  <>
    <rect x="4" y="4" width="7" height="16" rx="1" />
    <path d="M11 6.5 16.5 5 20 18l-9 2" />
    <circle cx="7.5" cy="17" r="0.8" fill="currentColor" />
  </>,
);

/* --- Interface & Navigation (12) --- */
export const SunIcon = createIcon(
  "SunIcon",
  <>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2.2" />
    <path d="M12 19.3v2.2" />
    <path d="m4.9 4.9 1.6 1.6" />
    <path d="m17.5 17.5 1.6 1.6" />
    <path d="M2.5 12h2.2" />
    <path d="M19.3 12h2.2" />
    <path d="m4.9 19.1 1.6-1.6" />
    <path d="m17.5 6.5 1.6-1.6" />
  </>,
);

export const MoonIcon = createIcon(
  "MoonIcon",
  <path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10Z" />,
);

export const VolumeIcon = createIcon(
  "VolumeIcon",
  <>
    <path d="M4 9.5h4l5-4v13l-5-4H4v-5Z" />
    <path d="M16.5 8.5a5 5 0 0 1 0 7" />
    <path d="M19 6a8.5 8.5 0 0 1 0 12" />
  </>,
);

export const VolumeMuteIcon = createIcon(
  "VolumeMuteIcon",
  <>
    <path d="M4 9.5h4l5-4v13l-5-4H4v-5Z" />
    <path d="m16.5 9.5 4.5 5" />
    <path d="m21 9.5-4.5 5" />
  </>,
);

export const CopyIcon = createIcon(
  "CopyIcon",
  <>
    <rect x="8.5" y="8.5" width="11.5" height="11.5" rx="1.5" />
    <path d="M5.5 15.5H5a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 5 3.5h9A1.5 1.5 0 0 1 15.5 5v.5" />
  </>,
);

export const CheckIcon = createIcon(
  "CheckIcon",
  <path d="m4.5 12.5 5 5 10-11" />,
);

export const DownloadIcon = createIcon(
  "DownloadIcon",
  <>
    <path d="M12 4v11" />
    <path d="m7.5 11 4.5 4.5 4.5-4.5" />
    <path d="M4 19h16" />
  </>,
);

export const CloseIcon = createIcon(
  "CloseIcon",
  <>
    <path d="m6 6 12 12" />
    <path d="m18 6-12 12" />
  </>,
);

export const MenuIcon = createIcon(
  "MenuIcon",
  <>
    <path d="M4 7h16" />
    <path d="M4 12h16" />
    <path d="M4 17h16" />
  </>,
);

export const ChevronDownIcon = createIcon(
  "ChevronDownIcon",
  <path d="m6 9 6 6 6-6" />,
);

export const ArrowRightIcon = createIcon(
  "ArrowRightIcon",
  <>
    <path d="M4.5 12h15" />
    <path d="m13.5 6 6 6-6 6" />
  </>,
);

export const SparkleIcon = createIcon(
  "SparkleIcon",
  <>
    <path d="M12 3c.5 4.5 4.5 8.5 9 9-4.5.5-8.5 4.5-9 9-.5-4.5-4.5-8.5-9-9 4.5-.5 8.5-4.5 9-9Z" />
  </>,
);

export const TerminalIcon = createIcon(
  "TerminalIcon",
  <>
    <rect x="3" y="4" width="18" height="16" rx="1.5" />
    <path d="m7.5 9.5 3 2.5-3 2.5" />
    <path d="M13 14.5h3.5" />
  </>,
);

export const GlobeIcon = createIcon(
  "GlobeIcon",
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3a13.5 13.5 0 0 1 0 18 13.5 13.5 0 0 1 0-18Z" />
  </>,
);

export const FOLIO_ICONS = {
  RisoDrumIcon,
  HalftoneDotsIcon,
  RubberStampIcon,
  WaxSealIcon,
  PrintingPressIcon,
  InkBottleIcon,
  CropMarksIcon,
  RegistrationTargetIcon,
  PerforationIcon,
  ScissorsIcon,
  PostmarkIcon,
  OverprintLayersIcon,
  FountainPenIcon,
  FeatherQuillIcon,
  NotebookIcon,
  WashiTapeIcon,
  PaperclipIcon,
  BookmarkRibbonIcon,
  IndexTabIcon,
  EnvelopeIcon,
  ReceiptIcon,
  ArchivalBoxIcon,
  BroadsheetIcon,
  MarginNoteIcon,
  DropCapIcon,
  ZineStapleIcon,
  BookOpenIcon,
  TypewriterIcon,
  QuoteMarkIcon,
  ColumnsGridIcon,
  ColophonIcon,
  FoldedMapIcon,
  BlueprintIcon,
  RulerIcon,
  DraftingCompassIcon,
  ScaleGridIcon,
  MagnifierIcon,
  SwatchDeckIcon,
  SunIcon,
  MoonIcon,
  VolumeIcon,
  VolumeMuteIcon,
  CopyIcon,
  CheckIcon,
  DownloadIcon,
  CloseIcon,
  MenuIcon,
  ChevronDownIcon,
  ArrowRightIcon,
  SparkleIcon,
  TerminalIcon,
  GlobeIcon,
} as const;

export type FolioIconName = keyof typeof FOLIO_ICONS;

export const FOLIO_ICON_NAMES = Object.keys(FOLIO_ICONS) as FolioIconName[];

export const FOLIO_ICON_CATEGORIES: Record<FolioIconName, FolioIconCategory> = {
  RisoDrumIcon: "printmaking",
  HalftoneDotsIcon: "printmaking",
  RubberStampIcon: "printmaking",
  WaxSealIcon: "printmaking",
  PrintingPressIcon: "printmaking",
  InkBottleIcon: "printmaking",
  CropMarksIcon: "printmaking",
  RegistrationTargetIcon: "printmaking",
  PerforationIcon: "printmaking",
  ScissorsIcon: "printmaking",
  PostmarkIcon: "printmaking",
  OverprintLayersIcon: "printmaking",
  FountainPenIcon: "stationery",
  FeatherQuillIcon: "stationery",
  NotebookIcon: "stationery",
  WashiTapeIcon: "stationery",
  PaperclipIcon: "stationery",
  BookmarkRibbonIcon: "stationery",
  IndexTabIcon: "stationery",
  EnvelopeIcon: "stationery",
  ReceiptIcon: "stationery",
  ArchivalBoxIcon: "stationery",
  BroadsheetIcon: "editorial",
  MarginNoteIcon: "editorial",
  DropCapIcon: "editorial",
  ZineStapleIcon: "editorial",
  BookOpenIcon: "editorial",
  TypewriterIcon: "editorial",
  QuoteMarkIcon: "editorial",
  ColumnsGridIcon: "editorial",
  ColophonIcon: "editorial",
  FoldedMapIcon: "editorial",
  BlueprintIcon: "drafting",
  RulerIcon: "drafting",
  DraftingCompassIcon: "drafting",
  ScaleGridIcon: "drafting",
  MagnifierIcon: "drafting",
  SwatchDeckIcon: "drafting",
  SunIcon: "interface",
  MoonIcon: "interface",
  VolumeIcon: "interface",
  VolumeMuteIcon: "interface",
  CopyIcon: "interface",
  CheckIcon: "interface",
  DownloadIcon: "interface",
  CloseIcon: "interface",
  MenuIcon: "interface",
  ChevronDownIcon: "interface",
  ArrowRightIcon: "interface",
  SparkleIcon: "interface",
  TerminalIcon: "interface",
  GlobeIcon: "interface",
};
