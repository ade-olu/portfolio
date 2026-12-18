// The footer Barça line, from /api/match; idle when Barça isn't playing
export type MatchLine =
  | { state: "idle" }
  | {
      state: "live";
      home: string;
      away: string;
      // Home first, like the scoreboard
      score: [number, number];
      // "67’", "90+2’", "HT" or "Pens"
      minute: string;
    };
