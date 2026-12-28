import type { CarouselSlide } from "~/components/case-study/Carousel.vue";
import type { Thumbnail } from "~/components/case-study/Thumbnails.vue";

// Work Design case study copy from Figma
const images = "/images/work-design";

export const links = {
  client: "https://workdesign.beehiiv.com/",
  prototype:
    "https://www.figma.com/proto/Q7dsWkR0m4LJwho7hN4RZ3/Work-Design-Magazine-x-UMD-UX-Research-and-Web-Design?node-id=115-23&starting-point-node-id=115%3A23#no_universal_links",
};

// Teammates link to their LinkedIn profiles
export const team: CaseStudyLink[] = [
  { label: "Grace Fu", href: "https://www.linkedin.com/in/grace-fu700" },
  { label: "Shafiqat Alao", href: "https://www.linkedin.com/in/shafiqat-alao" },
  { label: "Elle Burke", href: "https://www.linkedin.com/in/elleburke" },
  {
    label: "Grace Yu",
    href: "https://www.linkedin.com/in/grace-yu-87175b26b",
  },
];

export const contents: ContentsSection[] = [
  { id: "problem", label: "Problem" },
  { id: "research", label: "Research" },
  { id: "design", label: "Design" },
  { id: "teamwork", label: "Teamwork" },
  { id: "outcome", label: "Outcome" },
  { id: "takeaways", label: "Takeaways" },
];

export const cover: CaseStudyScreen = {
  src: `${images}/home.webp`,
  alt: "The redesigned Work Design homepage with a featured story and three more beside it",
};

// Survey answers from the 20 readers (the 1 team member left out)
export const understood: CaseStudyBarChart = {
  title: "Understood the site quickly",
  value: "6 of 20",
  axis: "Rating from 1 to 5",
  bars: [
    { label: "1", count: 2 },
    { label: "2", count: 5 },
    { label: "3", count: 7 },
    { label: "4", count: 5, highlight: true },
    { label: "5", count: 1, highlight: true },
  ],
};

export const subscribe: CaseStudySplitBar = {
  title: "Wouldn’t subscribe",
  value: "15 of 20",
  parts: [
    { label: "No", count: 15, highlight: true },
    { label: "Yes", count: 5 },
  ],
};

export const insights: CaseStudyPoint[] = [
  {
    title: "No clear purpose",
    description:
      "The site never said what Work Design covered, so first-time visitors had to guess.",
  },
  {
    title: "Cluttered and hard to scan",
    description:
      "Readers called the layout cluttered, with sections that didn’t line up and no clear place for the eye to land.",
  },
  {
    title: "Articles were hard to find",
    description:
      "Search was easy to miss, and podcast titles had no summaries, so readers had to open them to see what they covered.",
  },
  {
    title: "Small things were broken",
    description:
      "Subscribe and Login went to the same page, the About page failed color contrast and a report’s download link was broken.",
  },
];

// Personas first, then their journey maps (the grid puts each map beside its persona on phones)
export const artifacts: Thumbnail[] = [
  {
    name: "Persona: Catherine",
    src: `${images}/persona-catherine.webp`,
    alt: "Persona of Catherine, one of Work Design’s readers",
  },
  {
    name: "Persona: Aaron",
    src: `${images}/persona-aaron.webp`,
    alt: "Persona of Aaron, one of Work Design’s readers",
  },
  {
    name: "Persona: Leanne",
    src: `${images}/persona-leanne.webp`,
    alt: "Persona of Leanne, one of Work Design’s readers",
  },
  {
    name: "Journey map: Catherine",
    src: `${images}/journey-catherine.webp`,
    alt: "Catherine’s journey from a search result to reading an article",
    whole: true,
  },
  {
    name: "Journey map: Aaron",
    src: `${images}/journey-aaron.webp`,
    alt: "Aaron’s journey from a search result to reading an article",
    whole: true,
  },
  {
    name: "Journey map: Leanne",
    src: `${images}/journey-leanne.webp`,
    alt: "Leanne’s journey from a search result to reading an article",
    whole: true,
  },
];

export const sketch: CaseStudyPoint & { screen: CaseStudyScreen } = {
  title: "It started on a whiteboard",
  description:
    "We sketched the homepage together and listed what had to change, like a bolder search bar and articles that stand apart, before anyone opened Figma.",
  screen: {
    name: "Whiteboard sketch",
    full: `${images}/full/whiteboard.webp`,
    src: `${images}/whiteboard.webp`,
    alt: "Whiteboard sketch of the homepage with notes on what had to change",
  },
};

export const home: CaseStudyFeature = {
  title: "A homepage you can scan",
  description:
    "Open with a featured story and three more beside it, then browse each section as a row of cards with summaries.",
  screen: {
    ...cover,
    name: "Homepage",
    full: `${images}/full/home.webp`,
  },
};

export const pages: CaseStudyFeature[] = [
  {
    title: "Search from any page",
    description:
      "Open search over any page and look through every article and podcast.",
    screen: {
      name: "Search",
      full: `${images}/full/search.webp`,
      src: `${images}/search.webp`,
      alt: "Search open over a page, with results for articles and podcasts",
    },
  },
  {
    title: "Listen or watch",
    description:
      "Each episode links straight to where you can listen or watch it.",
    screen: {
      name: "Podcast page",
      full: `${images}/full/podcast.webp`,
      src: `${images}/podcast.webp`,
      alt: "Podcast page with episode cards",
    },
  },
  {
    title: "About page with purpose",
    description:
      "Learn what Work Design covers and meet the team behind it, with photos.",
    screen: {
      name: "About page",
      full: `${images}/full/about.webp`,
      src: `${images}/about.webp`,
      alt: "About page describing what Work Design covers",
    },
  },
];

export const details = {
  title: "Small details matter",
  description:
    "Every article shows its read time and a Read More link, episodes link straight to Spotify and YouTube, and a new footer links to About, Contact and the Industry Report.",
  article: {
    name: "Article card",
    full: `${images}/full/detail-article.webp`,
    src: `${images}/detail-article.webp`,
    alt: "Article card with its read time and a Read More link",
  },
  episode: {
    name: "Episode card",
    full: `${images}/full/detail-episode.webp`,
    src: `${images}/detail-episode.webp`,
    alt: "Episode card with Spotify and YouTube links",
  },
  footer: {
    name: "Footer",
    full: `${images}/full/detail-footer.webp`,
    src: `${images}/detail-footer.webp`,
    alt: "New footer with links to About, Contact and the Industry Report",
  },
} satisfies CaseStudyPoint &
  Record<"article" | "episode" | "footer", CaseStudyScreen>;

export const teamwork: CaseStudyPoint[] = [
  {
    title: "Split by skill",
    description:
      "Research and design happened at the same time, so we changed the designs as new survey results came in.",
  },
  {
    title: "One shared file",
    description:
      "Personas, journey maps and every page lived in one Figma file, so anyone could see where a design came from.",
  },
  {
    title: "Review before every delivery",
    description:
      "We reviewed each sprint as a team before sending it to Work Design, then used their feedback in the next one.",
  },
];

export const beforeAfter: CaseStudyBeforeAfter[] = [
  {
    before: {
      name: "Homepage before",
      full: `${images}/full/before-home.webp`,
      src: `${images}/before-home.webp`,
      alt: "The old homepage, one long column of posts",
    },
    after: {
      name: "Homepage after",
      full: `${images}/full/home.webp`,
      src: `${images}/after-home.webp`,
      alt: "The redesigned homepage with a featured story and rows of cards",
    },
    caption:
      "The homepage now leads with a featured story and three more beside it, and every card shows its read time.",
  },
  {
    before: {
      name: "Project Profiles before",
      full: `${images}/full/before-profiles.webp`,
      src: `${images}/before-profiles.webp`,
      alt: "The old Project Profiles page, a long list",
    },
    after: {
      name: "Project Profiles after",
      full: `${images}/full/after-profiles.webp`,
      src: `${images}/after-profiles.webp`,
      alt: "The redesigned Project Profiles page, a grid of cards with search",
    },
    caption:
      "Project Profiles went from a long list to a grid of cards you can search.",
  },
];

export const takeaways: CaseStudyPoint[] = [
  {
    title: "Research settles arguments",
    description:
      "Every change came with a survey answer or audit finding behind it, so client reviews were about what to fix first, not personal taste.",
  },
  {
    title: "Design inside the client’s limits",
    description:
      "Work Design runs on beehiiv and had limits on what could change. Designing inside them made our ideas easier to adopt.",
  },
  {
    title: "Give every task a name and a date",
    description:
      "With five schedules, writing down who owns what and when it’s due kept our sprints on track.",
  },
];

// "More pages from the redesign" carousel, slide copy from Figma
export const otherPages: CarouselSlide[] = [
  {
    name: "Expert Insights",
    description:
      "Each section opens with a short intro, its own search and article cards.",
    src: `${images}/expert-insights.webp`,
    full: `${images}/full/expert-insights.webp`,
    alt: "Expert Insights page with a search bar and a grid of article cards",
  },
  {
    name: "Article page",
    description:
      "Articles open with the title, a short summary, the author and the read time.",
    src: `${images}/article.webp`,
    full: `${images}/full/article.webp`,
    alt: "Article page with the title, summary, author and read time at the top",
  },
  {
    name: "Subscribe pop-up",
    description:
      "Subscribe opens its own pop-up, so it no longer shares a page with Login.",
    src: `${images}/subscribe.webp`,
    full: `${images}/full/subscribe.webp`,
    alt: "Subscribe pop-up over the home page",
  },
  {
    name: "Industry Report",
    description:
      "Downloading the report is now a button next to the email field, not a link inside the text.",
    src: `${images}/industry-report.webp`,
    full: `${images}/full/industry-report.webp`,
    alt: "Industry Report page with a download button next to the email field",
  },
  {
    name: "Editorial Calendar",
    description:
      "Writers can see each quarter’s theme and the article guidelines on one page.",
    src: `${images}/editorial-calendar.webp`,
    full: `${images}/full/editorial-calendar.webp`,
    alt: "Editorial Calendar page with quarterly themes and article guidelines",
  },
];
