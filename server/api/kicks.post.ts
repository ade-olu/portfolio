import type { KickCounts } from "#shared/types/kicks";

const isCount = (value: unknown): value is number =>
  Number.isInteger(value) && Number(value) >= 0;

// Adds a visitor's latest kicks and goals, returns the new totals
export default defineEventHandler(async (event): Promise<KickCounts | null> => {
  // Only this site's own pages may add kicks
  const from = getRequestHeader(event, "sec-fetch-site");
  if (from && from !== "same-origin") throw createError({ statusCode: 403 });

  const body = await readBody<Partial<KickCounts> | null>(event);
  const { kicks, goals } = body ?? {};
  if (!isCount(kicks) || !isCount(goals) || kicks + goals === 0)
    throw createError({ statusCode: 400 });

  const ip = getRequestIP(event, { xForwardedFor: true }) ?? "unknown";
  return addKicks({ kicks, goals }, ip).catch(() => null);
});
