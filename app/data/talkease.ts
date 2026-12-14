// TalkEase case study copy from Figma
export const contents: ContentsSection[] = [
  { id: "problem", label: "Problem" },
  { id: "research", label: "Research" },
  { id: "design", label: "Design" },
  { id: "testing", label: "Testing" },
  { id: "iteration", label: "Iteration" },
  { id: "takeaways", label: "Takeaways" },
];

export const research: CaseStudyPoint[] = [
  {
    title: "Accents over vocabulary",
    description:
      "People struggled more with accents, fast speech and similar-sounding words than with words they didn’t know.",
  },
  {
    title: "Lost in translation",
    description:
      "A translation can be word-for-word correct and still miss what the person meant.",
  },
  {
    title: "Real-time translation",
    description:
      "People wanted translations fast enough to keep a conversation going.",
  },
  {
    title: "Simplicity under pressure",
    description:
      "In the moment, nobody wants to learn an app. It has to make sense from the first tap.",
  },
];

export const feedback: CaseStudyPoint[] = [
  {
    title: "Easy to use",
    description:
      "People found their way around without help and liked how clean it looked.",
  },
  {
    title: "Top features",
    description: "Voice and camera translation were the favorites.",
  },
  {
    title: "Areas to improve",
    description:
      "Some wanted clearer guidance and quicker access to the languages they use most.",
  },
];

export const takeaways: CaseStudyPoint[] = [
  {
    title: "Do the research first",
    description:
      "I was tempted to jump straight into Figma. Instead, Favorites, camera translation and the simple navigation all came out of the interviews.",
  },
  {
    title: "Slow at the start pays off",
    description:
      "Research took longer than any other stage, but it made every decision after it easier.",
  },
  {
    title: "Testing is where it really starts",
    description:
      "After testing, I went back to my research and found needs the design didn’t cover yet. An accessibility check also found that one color caused most of the contrast problems.",
  },
];
