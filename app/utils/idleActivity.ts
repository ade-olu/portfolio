import type { Listening } from "#shared/types/listening";

const marylandParts = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
  weekday: "short",
  hour: "numeric",
  hourCycle: "h23",
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

// Evenings, weekends and holidays rotate by day, so a visitor sees the same one all day
const freeTime: IdleActivity[] = ["movie", "anime", "gaming"];

// Long enough that a pause between songs doesn't change the line
const musicCountsForMs = 10 * 60_000;

// A song is on, or one was played in the last 10 minutes
export function isMusicOn({ state, playedAt = 0 }: Listening, now: Date) {
  return state === "playing" || now.getTime() - playedAt < musicCountsForMs;
}

// The footer's "Probably" line for this hour in Maryland.
// With music on, only things that go with it: no sleeping, movies or anime.
export function idleActivity(now: Date, musicOn: boolean): IdleActivity {
  const parts = Object.fromEntries(
    marylandParts.formatToParts(now).map(({ type, value }) => [type, value]),
  );
  const hour = Number(parts.hour);
  const today = new Date(
    Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day)),
  );
  const weekend = ["Sat", "Sun"].includes(parts.weekday ?? "");
  const night = hour >= 1 && hour < 8;

  if (night && !musicOn) return "asleep";
  const workTime = night || (!weekend && hour >= 9 && hour < 17);
  if (workTime && !isHoliday(today)) return "working";
  if (musicOn) return "gaming";

  // Midnight to 1 AM still belongs to the evening before
  const day = today.getTime() / 86_400_000 - (hour < 1 ? 1 : 0);
  return freeTime[day % freeTime.length]!;
}
