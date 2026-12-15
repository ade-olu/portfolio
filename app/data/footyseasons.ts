// FootySeasons case study copy from Figma
const images = "/images/footyseasons";

export const links = {
  live: "https://footyseasons.vercel.app",
  github: "https://github.com/ade-olu/footyseasons",
};

export const contents: ContentsSection[] = [
  { id: "problem", label: "Problem" },
  { id: "features", label: "Features" },
  { id: "mobile", label: "Mobile" },
  { id: "build", label: "Build" },
  { id: "takeaways", label: "Takeaways" },
];

export const cover = {
  desktop: {
    src: `${images}/overview.webp`,
    alt: "The FootySeasons overview page for a past season",
  },
  phone: {
    src: `${images}/phone-overview.webp`,
    alt: "The FootySeasons overview page on a phone",
  },
} satisfies Record<string, CaseStudyScreen>;

// The big feature first, then the rest two per row
export const features: CaseStudyFeature[] = [
  {
    title: "Standings",
    description:
      "See the final table with Overall, Home and Away views, recent form and the European and relegation places. Points deductions are marked and explained in a footnote.",
    screen: {
      src: `${images}/standings.webp`,
      name: "Standings",
      full: `${images}/full/standings.webp`,
      alt: "A final league table with form and qualification places",
    },
  },
  {
    title: "Overview",
    description:
      "Follow the whole season on one page, from the champion and the title race to the awards, the top scorers and the final day.",
    screen: {
      src: `${images}/overview.webp`,
      name: "Overview",
      full: `${images}/full/overview.webp`,
      alt: "A season overview with the champion and the title race",
    },
  },
  {
    title: "Matches",
    description:
      "Browse every result by matchweek, with a summary of each round and the match of the season.",
    screen: {
      src: `${images}/matches.webp`,
      name: "Matches",
      full: `${images}/full/matches.webp`,
      alt: "Match results grouped by matchweek",
    },
  },
  {
    title: "Player Stats",
    description:
      "Start with the season’s leaders, then sort, filter and search every player in one table.",
    screen: {
      src: `${images}/players.webp`,
      name: "Player Stats",
      full: `${images}/full/players.webp`,
      alt: "The season’s top players and a sortable player table",
    },
  },
  {
    title: "Clubs",
    description:
      "Every club gets its own page, from its position after each round to its trophies, most-used XI and squad.",
    screen: {
      src: `${images}/clubs.webp`,
      name: "Clubs",
      full: `${images}/full/clubs.webp`,
      alt: "Arsenal’s club page with its league position through the season",
    },
  },
];

export const phones: CaseStudyScreen[] = [
  {
    src: `${images}/phone-standings.webp`,
    name: "Standings on a phone",
    full: `${images}/full/phone-standings.webp`,
    alt: "The standings table on a phone",
  },
  {
    src: `${images}/phone-players.webp`,
    name: "Player table on a phone",
    full: `${images}/full/phone-players.webp`,
    alt: "The player table on a phone with the Stats dropdown",
  },
  {
    src: `${images}/phone-standings-scrolled.webp`,
    name: "Standings scrolled on a phone",
    full: `${images}/full/phone-standings-scrolled.webp`,
    alt: "The standings table scrolled, with its header still on screen",
  },
];

export const pipeline = {
  sources: [
    "football-data.org",
    "Understat",
    "FotMob",
    "Transfermarkt",
    "footylogos.com",
  ],
  steps: [
    { name: "Python pipeline", note: "13 scripts" },
    { name: "SQLite", note: "One database" },
    { name: "Express API", note: "12 endpoints" },
    { name: "React app", note: "6 pages" },
  ] satisfies PipelineStep[],
};

export const stats: CaseStudyStat[] = [
  { value: "60", label: "League seasons" },
  { value: "21,500+", label: "Matches" },
  { value: "9,500+", label: "Players" },
  { value: "95%", label: "With photos" },
];

export const takeaways: CaseStudyPoint[] = [
  {
    title: "Test with the awkward cases",
    description:
      "Arsenal’s title season looked fine in every design. Relegated clubs, missing seasons and long names are what showed me where layouts broke.",
  },
  {
    title: "Design for phones from day one",
    description:
      "I designed for desktop first and fixed phones later, which took more than a week. Designing both side by side from the start would have saved most of that.",
  },
  {
    title: "Don’t trust one source",
    description:
      "Even the data API had wrong tables. Checking every table against Wikipedia is what caught them.",
  },
];
