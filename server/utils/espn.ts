import type { MatchLine } from "#shared/types/match";

// ESPN's public soccer feed: no key, covers every competition, but unofficial, so all of it stays in this file
const espnApi = $fetch.create({
  baseURL: "https://site.api.espn.com/apis/site/v2/sports/soccer",
  timeout: 4000,
});

const barcelonaId = "83";
// Check a fixture from just before kickoff until extra time and penalties are surely over
const checkBeforeKickoffMs = 10 * 60_000;
const checkAfterKickoffMs = 4 * 60 * 60_000;

interface EspnCompetitor {
  homeAway: "home" | "away";
  team: { id: string; shortDisplayName: string };
  // A string on the scoreboard, an object on the schedule
  score?: string | { value: number };
}

interface EspnStatus {
  displayClock: string;
  type: { name: string; state: "pre" | "in" | "post" };
}

interface EspnEvent {
  id: string;
  date: string;
  league?: { slug: string };
  competitions: { status: EspnStatus; competitors: EspnCompetitor[] }[];
}

interface Fixture {
  id: string;
  league: string;
  kickoff: number;
}

// Barça's upcoming games in every competition; kickoff times can move, so refetch every 15 minutes
const upcomingFixtures = defineCachedFunction(
  async (): Promise<Fixture[]> => {
    const { events } = await espnApi<{ events: EspnEvent[] }>(
      `/all/teams/${barcelonaId}/schedule`,
      { query: { fixture: true } },
    );
    return events.flatMap((event) =>
      event.league
        ? [
            {
              id: event.id,
              league: event.league.slug,
              kickoff: Date.parse(event.date),
            },
          ]
        : [],
    );
  },
  { name: "barca-fixtures", maxAge: 15 * 60 },
);

// One game's score and clock, shared by every visitor for 20s
const fixtureScore = defineCachedFunction(
  (league: string, id: string) =>
    espnApi<EspnEvent>(`/${league}/scoreboard/${id}`),
  {
    name: "barca-score",
    maxAge: 20,
    // A stale score would show first
    swr: false,
    getKey: (league: string, id: string) => `${league}-${id}`,
  },
);

function teamName({ team }: EspnCompetitor) {
  return team.id === barcelonaId ? "Barça" : team.shortDisplayName;
}

function goals({ score }: EspnCompetitor) {
  return Number(typeof score === "object" ? score.value : score) || 0;
}

// ESPN's "90'+2'" reads "90+2’"
function matchMinute({ type, displayClock }: EspnStatus) {
  if (type.name === "STATUS_HALFTIME") return "HT";
  if (type.name === "STATUS_SHOOTOUT") return "Pens";
  return `${displayClock.replaceAll("'", "")}’`;
}

// Barça's game while it's on, else idle
export async function barcaMatch(now = Date.now()): Promise<MatchLine> {
  const fixture = (await upcomingFixtures()).find(
    ({ kickoff }) =>
      now >= kickoff - checkBeforeKickoffMs &&
      now <= kickoff + checkAfterKickoffMs,
  );
  if (!fixture) return { state: "idle" };

  const game = (await fixtureScore(fixture.league, fixture.id)).competitions[0];
  const home = game?.competitors.find((team) => team.homeAway === "home");
  const away = game?.competitors.find((team) => team.homeAway === "away");
  if (!game || game.status.type.state !== "in" || !home || !away)
    return { state: "idle" };

  return {
    state: "live",
    home: teamName(home),
    away: teamName(away),
    score: [goals(home), goals(away)],
    minute: matchMinute(game.status),
  };
}
