import type { CarouselSlide } from "~/components/case-study/Carousel.vue";

// "More pages from the redesign" carousel, slide copy from Figma
export const otherPages: CarouselSlide[] = [
  {
    name: "Expert Insights",
    description:
      "each section opens with a short intro, its own search and article cards.",
    src: "/images/work-design/expert-insights.png",
    alt: "Expert Insights page with a search bar and a grid of article cards",
  },
  {
    name: "Article page",
    description:
      "articles open with the title, a short summary, the author and the read time.",
    src: "/images/work-design/article.png",
    alt: "Article page with the title, summary, author and read time at the top",
  },
  {
    name: "Subscribe pop-up",
    description:
      "Subscribe opens its own pop-up, so it no longer shares a page with Login.",
    src: "/images/work-design/subscribe.png",
    alt: "Subscribe pop-up over the home page",
  },
  {
    name: "Industry Report",
    description:
      "downloading the report is now a button next to the email field, not a link inside the text.",
    src: "/images/work-design/industry-report.png",
    alt: "Industry Report page with a download button next to the email field",
  },
  {
    name: "Editorial Calendar",
    description:
      "writers can see each quarter’s theme and the article guidelines on one page.",
    src: "/images/work-design/editorial-calendar.png",
    alt: "Editorial Calendar page with quarterly themes and article guidelines",
  },
];
