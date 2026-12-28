// Selected work cards, also used for Up next
export const projects: Project[] = [
  {
    slug: "footyseasons",
    title: "FootySeasons",
    year: "2026",
    description: "Football stats for Europe’s top 5 leagues, season by season.",
    role: "Design / Development / Data",
    to: "/works/footyseasons",
    label: "View case study",
    logo: "/images/logos/footyseasons.svg",
    cover: "bg-project-footyseasons",
    screen: { kind: "site", src: "/images/projects/footyseasons.webp" },
  },
  {
    slug: "workdesign",
    title: "Work Design",
    year: "2026",
    description:
      "UX research and a redesign for a workplace magazine’s website.",
    role: "Client work / UX research / Design",
    to: "/works/workdesign",
    label: "View case study",
    logo: "/images/logos/work-design.svg",
    cover: "bg-project-workdesign",
    screen: { kind: "site", src: "/images/projects/work-design.webp" },
  },
  {
    slug: "talkease",
    title: "TalkEase",
    year: "2026",
    description:
      "Translation for face-to-face conversations, with one phone between two people.",
    role: "UX research / Design",
    to: "/works/talkease",
    label: "View case study",
    logo: "/images/logos/talkease.svg",
    cover: "bg-project-talkease",
    screen: {
      kind: "phones",
      screens: [
        "/images/talkease/phone-translate.webp",
        "/images/talkease/phone-conversation.webp",
        "/images/talkease/phone-voice.webp",
      ],
    },
  },
  {
    slug: "vect",
    title: "Vect",
    year: "2026",
    description:
      "Sketching and drawing in the browser, with pencils, brushes and shapes.",
    role: "Design / Development",
    to: "/works/vect",
    label: "View project",
    logo: "/images/logos/vect.svg",
    cover: "bg-project-vect",
    screen: { kind: "site", src: "/images/projects/vect.webp", edge: true },
  },
];

// Projects that aren't Selected work but still get an Up next card
export const upNextOnly: Project[] = [
  {
    slug: "travu",
    title: "Travu",
    year: "2022",
    description: "Travel planning and booking, all in one place.",
    role: "Design / Development",
    to: "/works/travu",
    label: "View project",
    logo: "/images/logos/travu.svg",
    cover: "bg-project-travu-blue",
    screen: {
      kind: "site",
      src: "/images/projects/travu.webp",
      appScreen: true,
    },
  },
  {
    slug: "liveperson-risk-assessment",
    title: "LivePerson risk assessment",
    year: "2026",
    description:
      "What a cyberattack could cost LivePerson, and which fixes would save the most.",
    role: "Risk assessment / Cybersecurity",
    to: "/works/liveperson-risk-assessment",
    label: "View case study",
    cover: "bg-subtle",
    screen: { kind: "document", src: "/images/liveperson/report-cover.webp" },
  },
];

export function findProject(slug: ProjectSlug) {
  return [...projects, ...upNextOnly].find((project) => project.slug === slug)!;
}

// More projects & explorations
export const projectRows: ProjectRowItem[] = [
  {
    title: "LivePerson risk assessment",
    category: "Risk assessment / Cybersecurity",
    filters: ["research"],
    year: "2026",
    to: "/works/liveperson-risk-assessment",
    label: "View case study",
    thumb: {
      kind: "image",
      desktop: "/images/thumbs/liveperson-desktop.png",
      mobile: "/images/thumbs/liveperson-mobile.png",
    },
  },
  {
    title: "Weatherly",
    category: "Design / Development",
    filters: ["design", "development"],
    year: "2023",
    to: "https://weatherly-website-app.vercel.app",
    external: true,
    label: "View live site",
    thumb: {
      kind: "image",
      desktop: "/images/thumbs/weatherly-desktop.png",
      mobile: "/images/thumbs/weatherly-mobile.png",
    },
  },
  {
    title: "Travu",
    category: "Design / Development",
    filters: ["design", "development"],
    year: "2022",
    to: "/works/travu",
    label: "View project",
    thumb: {
      kind: "image",
      desktop: "/images/thumbs/travu-desktop.png",
      mobile: "/images/thumbs/travu-mobile.png",
    },
  },
  {
    title: "FindFont",
    category: "Design",
    filters: ["design"],
    year: "Soon",
    label: "Still in the works",
    locked: true,
    thumb: {
      kind: "image",
      desktop: "/images/thumbs/findfont-desktop.png",
      mobile: "/images/thumbs/findfont-mobile.png",
    },
  },
  {
    title: "UI explorations",
    category: "Design / Gallery",
    filters: ["design", "galleries"],
    year: "Ongoing",
    to: "/designs/ui",
    label: "View gallery",
    thumb: {
      kind: "stack",
      images: [
        "/images/stacks/ui-1.webp",
        "/images/stacks/ui-2.webp",
        "/images/stacks/ui-3.webp",
      ],
    },
  },
  {
    title: "Illustrations",
    category: "Illustration / Gallery",
    filters: ["galleries"],
    year: "2021",
    to: "/designs/illustrations",
    label: "View gallery",
    thumb: {
      kind: "stack",
      images: [
        "/images/stacks/illustrations-1.webp",
        "/images/stacks/illustrations-2.webp",
        "/images/stacks/illustrations-3.webp",
      ],
    },
  },
  {
    title: "3D",
    category: "3D design / Gallery",
    filters: ["galleries"],
    year: "2021",
    to: "/designs/3d",
    label: "View gallery",
    thumb: {
      kind: "stack",
      images: [
        "/images/stacks/3d-1.webp",
        "/images/stacks/3d-2.webp",
        "/images/stacks/3d-3.webp",
      ],
    },
  },
];
