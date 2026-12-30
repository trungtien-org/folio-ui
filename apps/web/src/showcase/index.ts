import { FOUNDATION_AND_BASE_DEMOS } from "./baseDemos";
import { MICRO_CRAFT_DEMOS } from "./microCraftDemos";
import { PRINT_AND_STUDIOS_DEMOS } from "./printAndStudiosDemos";
import { APP_BLOCKS_DEMOS } from "./appBlocksDemos";
import type { ShowcaseEntry } from "./types";

export * from "./types";

export const SHOWCASE_ITEMS: readonly ShowcaseEntry[] = [
  ...FOUNDATION_AND_BASE_DEMOS,
  ...MICRO_CRAFT_DEMOS,
  ...PRINT_AND_STUDIOS_DEMOS,
  ...APP_BLOCKS_DEMOS,
];
