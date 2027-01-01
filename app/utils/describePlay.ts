import type { Play } from "#shared/types/plays";

const dayMs = 24 * 60 * 60_000;
const timeZone = "America/New_York";

// "2027-01-01", so days compare the same everywhere
const dayFormat = new Intl.DateTimeFormat("en-CA", { timeZone });
const timeFormat = new Intl.DateTimeFormat("en-US", {
  timeZone,
  hour: "numeric",
  minute: "2-digit",
});
// EST in winter, EDT in summer
const zoneFormat = new Intl.DateTimeFormat("en-US", {
  timeZone,
  timeZoneName: "short",
});
export const zoneName = (now: number) =>
  zoneFormat.formatToParts(now).find(({ type }) => type === "timeZoneName")
    ?.value;

const countryNames = new Intl.DisplayNames("en", { type: "region" });

const shortCountries: Record<string, string> = { US: "USA", GB: "UK" };
const linkNames: Record<string, string> = {
  linkedin: "LinkedIn",
  github: "GitHub",
  x: "X",
};

const dayNumber = (at: number) => Date.parse(dayFormat.format(at)) / dayMs;

function countryName(code: string) {
  try {
    return shortCountries[code] ?? countryNames.of(code);
  } catch {
    return code;
  }
}

// "studio-email" reads "Studio email"
function linkName(tag?: string) {
  if (!tag) return "No tag";
  const words = tag.replaceAll("-", " ");
  return linkNames[tag] ?? words.charAt(0).toUpperCase() + words.slice(1);
}

// A play the way the log shows it, in Eastern time
export function describePlay(play: Play, now: number) {
  const country = play.country && countryName(play.country);
  return {
    daysAgo: dayNumber(now) - dayNumber(play.at),
    time: timeFormat.format(play.at),
    place: [play.city, country].filter(Boolean).join(", ") || "Unknown place",
    device: play.device ?? "Unknown device",
    link: linkName(play.from),
    kicks: play.kicks,
    goals: play.goals,
  };
}

// The date that many days ago, like "Wednesday, December 30"
export function dayLabel(
  daysAgo: number,
  now: number,
  options: Intl.DateTimeFormatOptions = {
    weekday: "long",
    month: "long",
    day: "numeric",
  },
) {
  const day = new Date((dayNumber(now) - daysAgo) * dayMs);
  return day.toLocaleDateString("en-US", { ...options, timeZone: "UTC" });
}
