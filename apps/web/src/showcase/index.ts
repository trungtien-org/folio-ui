import { FOUNDATION_AND_BASE_DEMOS } from "./baseDemos";
import { MICRO_CRAFT_DEMOS } from "./microCraftDemos";
import { EDITORIAL_WAVE7_DEMOS } from "./editorialDemos";
import { PRINT_AND_STUDIOS_DEMOS } from "./printAndStudiosDemos";
import { APP_BLOCKS_DEMOS } from "./appBlocksDemos";
import type { ShowcaseEntry } from "./types";

export * from "./types";

const BASE_ONLY = FOUNDATION_AND_BASE_DEMOS.filter((i) => i.category !== "foundation");
const FOUNDATION_ONLY = FOUNDATION_AND_BASE_DEMOS.filter((i) => i.category === "foundation");

export const SHOWCASE_ITEMS: readonly ShowcaseEntry[] = [
  ...BASE_ONLY,
  ...MICRO_CRAFT_DEMOS,
  ...EDITORIAL_WAVE7_DEMOS,
  ...PRINT_AND_STUDIOS_DEMOS,
  ...APP_BLOCKS_DEMOS,
  ...FOUNDATION_ONLY,
];
