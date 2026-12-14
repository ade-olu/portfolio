// Selected work cards, also used for Up next
export const projects: Project[] = [
  {
    slug: "footyseasons",
    title: "FootySeasons",
    year: "2026",
    description: "Football stats for Europe’s top 5 leagues, season by season.",
    role: "Data engineering / Full-stack / UI design",
    to: "/works/footyseasons",
    label: "View case study",
    cover: "bg-project-footyseasons",
    screen: { kind: "site", src: "/images/projects/footyseasons.webp" },
  },
  {
    slug: "workdesign",
    title: "Work Design",
    year: "2026",
    description: "UX research and a redesign for a workplace magazine.",
    role: "Client work / UX research / Web design",
    to: "/works/workdesign",
    label: "View case study",
    cover: "bg-project-workdesign",
    screen: { kind: "site", src: "/images/projects/work-design.webp" },
  },
  {
    slug: "talkease",
    title: "TalkEase",
    year: "2025",
    description:
      "Translation for face-to-face conversations, with one phone between two people.",
    role: "Product design / UX research",
    to: "/works/talkease",
    label: "View case study",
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
    role: "UI design / Web development",
    to: "/works/vect",
    label: "View project",
    cover: "bg-project-vect",
    screen: { kind: "site", src: "/images/projects/vect.webp", edge: true },
  },
];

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
    category: "UI design / Full-stack",
    filters: ["design", "development"],
    chipCategory: { development: "Full-stack" },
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
    category: "Product design / Web development",
    filters: ["design", "development"],
    chipCategory: { development: "Web development" },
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
    category: "App design",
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
    category: "UI design / Gallery",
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
    year: "Ongoing",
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
    year: "Ongoing",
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
