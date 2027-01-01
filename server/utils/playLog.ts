import { keepPlaysDays } from "#shared/data/plays";
import type { KickCounts } from "#shared/types/kicks";
import type { Play } from "#shared/types/plays";

const keepSeconds = keepPlaysDays * 24 * 60 * 60;
// The most the log page loads at once
const mostPlays = 1000;

// Starts a play on its first kick, then adds to it
const logScript = `
if redis.call("EXISTS", KEYS[2]) == 0 then
  redis.call("HSET", KEYS[2], "at", ARGV[2], "city", ARGV[6], "country", ARGV[7], "device", ARGV[8], "from", ARGV[9])
  redis.call("EXPIRE", KEYS[2], ARGV[3])
  redis.call("ZADD", KEYS[1], ARGV[2], ARGV[1])
  redis.call("ZREMRANGEBYSCORE", KEYS[1], "-inf", ARGV[2] - ARGV[3] * 1000)
end
redis.call("HINCRBY", KEYS[2], "kicks", ARGV[4])
redis.call("HINCRBY", KEYS[2], "goals", ARGV[5])
`;

const readScript = `
local plays = {}
for i, key in ipairs(KEYS) do plays[i] = redis.call("HGETALL", key) end
return plays
`;

export async function logPlay(
  id: string,
  { kicks, goals }: KickCounts,
  visitor: { city: string; country: string; device: string; from: string },
) {
  await runCommand([
    "EVAL",
    logScript,
    2,
    "plays",
    `play:${id}`,
    id,
    Date.now(),
    keepSeconds,
    kicks,
    goals,
    visitor.city,
    visitor.country,
    visitor.device,
    visitor.from,
  ]);
}

// Redis sends a hash as [name, value, name, value, …]
function toPlay(fields: string[]): Play {
  const value = (name: string) => {
    for (let i = 0; i < fields.length; i += 2)
      if (fields[i] === name) return fields[i + 1] || undefined;
  };
  return {
    at: Number(value("at")),
    city: value("city"),
    country: value("country"),
    device: value("device"),
    from: value("from"),
    kicks: Number(value("kicks") ?? 0),
    goals: Number(value("goals") ?? 0),
  };
}

// Newest first
export async function loggedPlays(): Promise<Play[]> {
  const ids = await runCommand<string[]>([
    "ZRANGE",
    "plays",
    0,
    mostPlays - 1,
    "REV",
  ]);
  if (!ids.length) return [];

  const keys = ids.map((id) => `play:${id}`);
  const plays = await runCommand<string[][]>([
    "EVAL",
    readScript,
    keys.length,
    ...keys,
  ]);
  // Expired plays come back empty
  return plays.filter((fields) => fields.length).map(toPlay);
}
