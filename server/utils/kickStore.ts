import type { KickCounts } from "#shared/types/kicks";

// Per visitor (IP); the daily cap also stops one person running the numbers up
const kicksPerMinute = 60;
const kicksPerDay = 500;

async function runCommand<T>(command: (string | number)[]) {
  const { kickStoreUrl, kickStoreToken } = useRuntimeConfig();
  // Still the placeholder when Upstash isn't connected
  if (!kickStoreUrl.startsWith("http"))
    throw new Error("The kick store isn't set up");

  const { result } = await $fetch<{ result: T }>(kickStoreUrl, {
    method: "POST",
    headers: { Authorization: `Bearer ${kickStoreToken}` },
    body: command,
    timeout: 4000,
    retry: 0,
  });
  return result;
}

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
return { redis.call("INCRBY", KEYS[1], kicks), redis.call("INCRBY", KEYS[2], goals) }
`;

// Tells visitors apart without storing their IP
async function visitorId(ip: string) {
  const { kickStoreToken } = useRuntimeConfig();
  const bytes = new TextEncoder().encode(`${kickStoreToken}:${ip}`);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash).slice(0, 16), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

export async function addKicks(
  added: KickCounts,
  ip: string,
): Promise<KickCounts> {
  const visitor = await visitorId(ip);
  const [kicks, goals] = await runCommand<[number, number]>([
    "EVAL",
    addScript,
    4,
    "kicks",
    "goals",
    `kicks-minute:${visitor}`,
    `kicks-day:${visitor}`,
    added.kicks,
    added.goals,
    kicksPerMinute,
    kicksPerDay,
  ]);
  return { kicks, goals };
}
