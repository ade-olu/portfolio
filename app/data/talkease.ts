// TalkEase case study copy from Figma
import type { Thumbnail } from "~/components/case-study/Thumbnails.vue";

const images = "/images/talkease";

export const links = {
  // The ending keeps iPhones in the browser instead of the Figma app
  prototype:
    "https://www.figma.com/proto/CygYWPXu7RDKHe3WY1J9Q9/TalkEase-Project?node-id=2072-1138&starting-point-node-id=2072%3A1138&scaling=scale-down&content-scaling=fixed&show-proto-sidebar=1&page-id=0%3A1#no_universal_links",
};

export const contents: ContentsSection[] = [
  { id: "problem", label: "Problem" },
  { id: "research", label: "Research" },
  { id: "design", label: "Design" },
  { id: "testing", label: "Testing" },
  { id: "iteration", label: "Iteration" },
  { id: "takeaways", label: "Takeaways" },
];

// Left, center and right, like the Home card
export const cover: [CaseStudyScreen, CaseStudyScreen, CaseStudyScreen] = [
  {
    src: `${images}/phone-translate.webp`,
    alt: "Translate screen with a context note under the translation",
  },
  {
    src: `${images}/phone-conversation.webp`,
    alt: "Conversation mode with each person on their own half of the screen",
  },
  {
    src: `${images}/phone-voice.webp`,
    alt: "Voice translation showing the words it heard",
  },
];

export const artifacts: Thumbnail[] = [
  {
    name: "Persona: Excellence",
    src: `${images}/persona-excellence.webp`,
    alt: "Persona of Excellence, one of the people I interviewed",
    wholeOnPhones: true,
    aspect: "aspect-184/232 md:aspect-296/240",
  },
  {
    name: "Persona: Funmi",
    src: `${images}/persona-funmi.webp`,
    alt: "Persona of Funmi, one of the people I interviewed",
    wholeOnPhones: true,
    aspect: "aspect-184/232 md:aspect-296/240",
  },
  {
    name: "Interaction flowchart",
    src: `${images}/flowchart.webp`,
    alt: "Flowchart of how you move between the screens of the app",
    whole: true,
    wide: true,
    aspect: "aspect-392/240 md:aspect-296/240",
  },
];

// Conversation mode: what it heard, the translation, then an idiom note
export const conversation: CaseStudyScreen[] = [
  {
    src: `${images}/phone-did-you-mean.webp`,
    name: "Conversation: Did you mean",
    alt: "Conversation mode asking “Did you mean…” with three options to pick from",
  },
  {
    src: `${images}/phone-conversation.webp`,
    name: "Conversation: Translated",
    alt: "Conversation mode showing a translated message on each half",
  },
  {
    src: `${images}/phone-idiom.webp`,
    name: "Conversation: Idiom note",
    alt: "Conversation mode translating “It’s raining cats and dogs”",
  },
];

export const conversationFeature: CaseStudyPoint = {
  title: "Face-to-face conversation",
  description:
    "The phone sits flat between you. Each person gets their own half of the screen, language and mic. If it isn’t sure what you said, it asks, and idioms like “raining cats and dogs” get a short note.",
};

export const features: CaseStudyFeature[] = [
  {
    title: "Voice translation",
    description:
      "It shows the words it heard, so you can spot a mistake and fix it with one tap.",
    screen: {
      src: `${images}/phone-voice.webp`,
      name: "Voice translation",
      alt: "Voice translation showing the words it heard",
    },
  },
  {
    title: "Camera translation",
    description:
      "Point it at a sign, menu or document and read it in your language.",
    screen: {
      src: `${images}/phone-camera.webp`,
      name: "Camera translation",
      alt: "Camera translation pointed at a street sign at night",
    },
  },
  {
    title: "Favorites",
    description:
      "Star a phrase you use a lot and it stays on the main screen instead of in settings.",
    screen: {
      src: `${images}/phone-favorites.webp`,
      name: "Favorites",
      alt: "Favorites with starred phrases in Spanish, Yoruba and French",
    },
  },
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

export const beforeAfter: CaseStudyBeforeAfter[] = [
  {
    before: {
      src: `${images}/onboarding-before.webp`,
      name: "Onboarding, before",
      alt: "The old Get started screen with just a logo and a button",
    },
    after: {
      src: `${images}/onboarding-after.webp`,
      name: "Onboarding, after",
      alt: "Set up your languages, with the language you speak and the ones you often need",
    },
    caption:
      "Onboarding now asks which languages you need, so they’re one tap away from the start.",
  },
  {
    before: {
      src: `${images}/tips-before.webp`,
      name: "First use, before",
      alt: "The old Translate screen with empty text boxes and no guidance",
    },
    after: {
      src: `${images}/tips-after.webp`,
      name: "First use, after",
      alt: "The Translate screen with a first-use tip pointing to Voice",
    },
    caption:
      "Instead of a tutorial, a short tip shows up the first time you use each feature.",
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
