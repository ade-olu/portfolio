import type { KickCounts } from "#shared/types/kicks";

// null when the store can't be reached, so the footer keeps what it shows
export default defineEventHandler((): Promise<KickCounts | null> =>
  kickCounts().catch(() => null),
);
