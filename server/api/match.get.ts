import type { MatchLine } from "#shared/types/match";

// null when ESPN can't be reached, so the footer keeps what it shows
export default defineEventHandler((): Promise<MatchLine | null> =>
  barcaMatch().catch(() => null),
);
