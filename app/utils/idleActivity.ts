const marylandParts = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
  weekday: "short",
  hour: "numeric",
  hourCycle: "h23",
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

// Evenings and weekends rotate by day, so a visitor sees the same one all day
const freeTime: IdleActivity[] = ["movie", "anime", "gaming"];

// The footer's "Probably" line for this hour in Maryland
export function idleActivity(now: Date): IdleActivity {
  const parts = Object.fromEntries(
    marylandParts.formatToParts(now).map(({ type, value }) => [type, value]),
  );
  const hour = Number(parts.hour);
  const weekday = !["Sat", "Sun"].includes(parts.weekday ?? "");

  if (hour >= 1 && hour < 8) return "asleep";
  if (weekday && hour >= 9 && hour < 17) return "working";

  // Midnight to 1 AM still belongs to the evening before
  const day =
    Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day)) /
      86_400_000 -
    (hour < 1 ? 1 : 0);
  return freeTime[day % freeTime.length]!;
}
