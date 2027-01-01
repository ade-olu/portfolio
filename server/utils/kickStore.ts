import type { KickCounts } from "#shared/types/kicks";

// Per visitor (IP); the daily cap also stops one person running the numbers up
const kicksPerMinute = 60;
const kicksPerDay = 500;

export async function kickCounts(): Promise<KickCounts> {
  const [kicks, goals] = await runCommand<(string | null)[]>([
    "MGET",
    "kicks",
    "goals",
  ]);
  return { kicks: Number(kicks ?? 0), goals: Number(goals ?? 0) };
}

// One script, so two requests at once can't slip past the limits.
// Goals are checked against the day's kicks: a shot can land after its kick was sent.
const addScript = `
local minuteKicks = tonumber(redis.call("GET", KEYS[3]) or "0")
local dayKicks = tonumber(redis.call("HGET", KEYS[4], "kicks") or "0")
local dayGoals = tonumber(redis.call("HGET", KEYS[4], "goals") or "0")
local kicks = math.max(0, math.min(tonumber(ARGV[1]), tonumber(ARGV[3]) - minuteKicks, tonumber(ARGV[4]) - dayKicks))
local goals = math.max(0, math.min(tonumber(ARGV[2]), dayKicks + kicks - dayGoals))
if kicks > 0 then
  redis.call("INCRBY", KEYS[3], kicks)
  redis.call("HINCRBY", KEYS[4], "kicks", kicks)
  if minuteKicks == 0 then redis.call("EXPIRE", KEYS[3], 60) end
  if dayKicks == 0 then redis.call("EXPIRE", KEYS[4], 86400) end
end
if goals > 0 then redis.call("HINCRBY", KEYS[4], "goals", goals) end
return { kicks, goals, redis.call("INCRBY", KEYS[1], kicks), redis.call("INCRBY", KEYS[2], goals) }
`;

// Tells visitors apart without storing their IP
async function visitorId(ip: string) {
  const { upstashToken } = useRuntimeConfig();
  return (await sha256(`${upstashToken}:${ip}`)).slice(0, 32);
}

// What was added after the limits, and the new totals
export async function addKicks(
  sent: KickCounts,
  ip: string,
): Promise<{ added: KickCounts; totals: KickCounts }> {
  const visitor = await visitorId(ip);
  const [kicks, goals, allKicks, allGoals] = await runCommand<
    [number, number, number, number]
  >([
    "EVAL",
    addScript,
    4,
    "kicks",
    "goals",
    `kicks-minute:${visitor}`,
    `kicks-day:${visitor}`,
    sent.kicks,
    sent.goals,
    kicksPerMinute,
    kicksPerDay,
  ]);
  return {
    added: { kicks, goals },
    totals: { kicks: allKicks, goals: allGoals },
  };
}
