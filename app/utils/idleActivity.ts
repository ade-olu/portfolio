import type { Listening } from "#shared/types/listening";

const marylandParts = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
  weekday: "short",
  hour: "numeric",
  minute: "numeric",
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

// Sunday service, in minutes after midnight: 10:30 AM to 12:30 PM
const churchStart = 10 * 60 + 30;
const churchEnd = 12 * 60 + 30;

// The footer's "Probably" line for this time in Maryland.
// With music on, only things that go with it: no sleeping, church, movies or anime.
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

  const minutes = hour * 60 + Number(parts.minute);
  const service = minutes >= churchStart && minutes < churchEnd;
  if (parts.weekday === "Sun" && service && !musicOn) return "church";

  const workTime = night || (!weekend && hour >= 9 && hour < 17);
  if (workTime && !isHoliday(today)) return "working";
  if (musicOn) return "gaming";

  // Midnight to 1 AM still belongs to the evening before
  const day = today.getTime() / 86_400_000 - (hour < 1 ? 1 : 0);
  return freeTime[day % freeTime.length]!;
}
