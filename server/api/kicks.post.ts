import type { KickBatch, KickCounts } from "#shared/types/kicks";

const isCount = (value: unknown): value is number =>
  Number.isInteger(value) && Number(value) >= 0;
const isPlayId = (value: unknown): value is string =>
  typeof value === "string" && /^[\d-]{7,43}$/.test(value);

// Adds a visitor's latest kicks and goals, returns the new totals
export default defineEventHandler(async (event): Promise<KickCounts | null> => {
  // Only this site's own pages may add kicks
  const from = getRequestHeader(event, "sec-fetch-site");
  if (from && from !== "same-origin") throw createError({ statusCode: 403 });

  const body = await readBody<Partial<KickBatch> | null>(event);
  const { kicks, goals, play } = body ?? {};
  if (!isCount(kicks) || !isCount(goals) || kicks + goals === 0)
    throw createError({ statusCode: 400 });

  const ip = getRequestIP(event, { xForwardedFor: true }) ?? "unknown";
  const result = await addKicks({ kicks, goals }, ip).catch(() => null);
  if (!result) return null;

  const { added, totals } = result;
  if (isPlayId(play) && added.kicks + added.goals > 0) {
    const visitor = { ...visitorInfo(event), from: linkTag(body?.from) ?? "" };
    // The log never holds back the counter
    event.waitUntil(logPlay(play, added, visitor).catch(() => {}));
  }
  return totals;
});
