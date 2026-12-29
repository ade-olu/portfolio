<script setup lang="ts">
import { email } from "~/data/links";
import type { IconName } from "~/components/ui/Icon.vue";

import { projectRows, projects } from "~/data/projects";
import { otherPages } from "~/data/work-design";
import { feedback, research, takeaways } from "~/data/talkease";

const demoContents: ContentsSection[] = [
  { id: "demo-research", label: "Research" },
  { id: "demo-design", label: "Design" },
  { id: "demo-testing", label: "Testing" },
  { id: "demo-takeaways", label: "Takeaways" },
];

// Dev only page to check the tokens against Figma
useSeoMeta({ title: "Foundations", robots: "noindex" });
definePageMeta({ scrollProgress: true });

const idleActivities: IdleActivity[] = [
  "working",
  "asleep",
  "church",
  "movie",
  "anime",
  "gaming",
];
const liveScore = ref<[number, number]>([2, 1]);
// Steps through every activity, to watch the swap
const swapSteps = ["loading", ...idleActivities, "match"] as const;
const swapStep = ref(0);
const swapDemo = computed(() => {
  const step = swapSteps[swapStep.value % swapSteps.length]!;
  if (step === "loading" || step === "match") return { state: step };
  return { state: "idle" as const, idle: step };
});

const lightbox = useTemplateRef("lightbox");
const lightboxItems: LightboxItem[] = [
  {
    src: "/images/talkease/persona-funmi.webp",
    alt: "Persona card for Funmi, a nurse assistant",
    name: "Persona: Funmi",
  },
  ...otherPages.slice(0, 1),
  {
    src: "/images/talkease/flowchart.webp",
    alt: "TalkEase interaction flowchart of every screen and how to reach it",
    name: "Interaction flowchart",
  },
];

const colorGroups: { title: string; tokens: string[] }[] = [
  {
    title: "Background",
    tokens: [
      "bg-page",
      "bg-surface",
      "bg-subtle",
      "bg-inverse",
      "bg-accent",
      "bg-accent-subtle",
      "bg-footer",
      "bg-callout",
      "bg-navbar-blur",
      "bg-skeleton",
      "bg-skeleton-footer",
    ],
  },
  {
    title: "Text",
    tokens: [
      "text-primary",
      "text-secondary",
      "text-tertiary",
      "text-inverse",
      "text-inverse-muted",
      "text-accent",
      "text-on-accent",
      "text-on-footer",
      "text-on-footer-muted",
      "text-on-footer-dim",
    ],
  },
  {
    title: "Border",
    tokens: ["border-default", "border-strong", "border-footer"],
  },
  {
    title: "Project",
    tokens: [
      "project-footyseasons",
      "project-footyseasons-text",
      "project-talkease",
      "project-vect",
      "project-workdesign",
      "project-travu",
      "project-travu-blue",
      "project-weatherly",
      "project-findfont",
    ],
  },
  {
    title: "Gallery",
    tokens: [
      "gallery-neutral",
      "gallery-snkrs",
      "gallery-justvibe",
      "gallery-wallet",
      "gallery-ear1",
      "gallery-tripvoyager",
      "gallery-liveaccess",
    ],
  },
  {
    title: "Tooltip and status",
    tokens: [
      "tooltip-orange",
      "tooltip-green",
      "tooltip-blue",
      "tooltip-red",
      "tooltip-pink",
      "tooltip-mint",
      "status-available",
    ],
  },
];

const [emailStart, emailEnd] = email.split(/(?=adegbaju)/);
// Real copy from the site, same as Foundations in Figma
const textStyles: { name: string; class: string; sample: string }[] = [
  { name: "display/113", class: "text-display-113", sample: emailStart! },
  {
    name: "display/80",
    class: "text-display-80",
    sample: "I design and\nbuild products.",
  },
  {
    name: "display/72",
    class: "text-display-72",
    sample: "I design and\nbuild products.",
  },
  {
    name: "display/64",
    class: "text-display-64",
    sample: "I design and\nbuild products.",
  },
  {
    name: "display/61",
    class: "text-display-61",
    sample: `${emailStart}\n${emailEnd}`,
  },
  { name: "display/56", class: "text-display-56", sample: "TalkEase" },
  {
    name: "display/48",
    class: "text-display-48",
    sample: "I design and\nbuild products.",
  },
  {
    name: "display/44",
    class: "text-display-44",
    sample: "I design and\nbuild products.",
  },
  { name: "display/40", class: "text-display-40", sample: "TalkEase" },
  {
    name: "heading/40",
    class: "text-heading-40",
    sample: "I came to design through code.",
  },
  {
    name: "heading/32",
    class: "text-heading-32",
    sample: "I came to design through code.",
  },
  { name: "heading/28", class: "text-heading-28", sample: "Selected work" },
  { name: "heading/24", class: "text-heading-24", sample: "Selected work" },
  { name: "heading/20", class: "text-heading-20", sample: "FootySeasons" },
  {
    name: "body/18-paragraph",
    class: "text-body-18",
    sample:
      "I’m Tobi. I design websites and apps, build them in code and work with the data behind them.",
  },
  {
    name: "body/16-paragraph",
    class: "text-body-16",
    sample: "Football stats for Europe’s top 5 leagues, season by season.",
  },
  {
    name: "body/16-semibold",
    class: "text-body-16-semibold",
    sample: "View my work",
  },
  {
    name: "label/14-semibold",
    class: "text-label-14-semibold",
    sample: "Take a shot",
  },
  {
    name: "label/14-medium",
    class: "text-label-14-medium",
    sample: "0 goals from 0 kicks. Barça would be proud.",
  },
  {
    name: "label/12-medium",
    class: "text-label-12-medium",
    sample: "View case study",
  },
  {
    name: "label/12-semibold",
    class: "text-label-12-semibold",
    sample: "FootySeasons",
  },
  {
    name: "label/12-caps",
    class: "text-label-12-caps",
    sample: "Available for work · Maryland, USA",
  },
  { name: "handwriting/32", class: "text-handwriting-32", sample: "that’s me" },
  { name: "handwriting/20", class: "text-handwriting-20", sample: "that’s me" },
];

const spacing = [
  0, 4, 8, 12, 16, 24, 32, 40, 48, 56, 64, 80, 96, 120, 160,
] as const;
const radii = ["0", "4", "8", "16", "24", "full"] as const;

const cssVar = (token: string) => `var(--color-${token})`;

const icons: IconName[] = [
  "arrow-up-right",
  "arrow-left",
  "arrow-right",
  "arrow-up",
  "moon",
  "lock",
  "sound",
  "sound-off",
  "linkedin",
  "github",
  "dribbble",
];
const tooltipColors = [
  "orange",
  "green",
  "blue",
  "red",
  "pink",
  "mint",
] as const;
</script>

<template>
  <main class="page-container py-80">
    <!-- Dark mode is the navbar's theme toggle -->
    <h1 class="pb-64 text-display-64 wrap-anywhere">Foundations</h1>

    <section class="pb-96">
      <h2 class="border-b border-default pb-16 text-heading-32">
        Color tokens
      </h2>
      <div v-for="group in colorGroups" :key="group.title" class="pt-32">
        <h3 class="pb-16 text-label-12-caps text-tertiary">
          {{ group.title }}
        </h3>
        <ul class="grid grid-cols-2 gap-16 md:grid-cols-4 xl:grid-cols-6">
          <li
            v-for="token in group.tokens"
            :key="token"
            class="flex flex-col gap-8"
          >
            <span
              class="h-64 rounded-8 border border-default"
              :style="{ backgroundColor: cssVar(token) }"
            />
            <span class="text-label-14-medium">{{ token }}</span>
          </li>
        </ul>
      </div>
    </section>

    <section class="pb-96">
      <h2 class="border-b border-default pb-16 text-heading-32">Typography</h2>
      <ul>
        <li
          v-for="style in textStyles"
          :key="style.name"
          class="flex flex-col gap-8 border-b border-default py-24 md:flex-row md:items-baseline md:gap-32"
        >
          <span class="text-label-12-caps text-tertiary md:w-160 md:shrink-0">
            {{ style.name }}
          </span>
          <span
            class="min-w-0 wrap-anywhere whitespace-pre-line"
            :class="style.class"
          >
            {{ style.sample }}
          </span>
        </li>
      </ul>
    </section>

    <section class="pb-96">
      <h2 class="border-b border-default pb-16 text-heading-32">Spacing</h2>
      <ul class="flex flex-col gap-8 pt-32">
        <li
          v-for="value in spacing"
          :key="value"
          class="flex items-center gap-16"
        >
          <span class="w-96 shrink-0 text-label-14-medium"
            >spacing/{{ value }}</span
          >
          <span
            class="h-16 bg-accent"
            :style="{ width: `var(--spacing-${value})` }"
          />
        </li>
      </ul>
    </section>

    <section class="pb-96">
      <h2 class="border-b border-default pb-16 text-heading-32">Radius</h2>
      <ul class="flex flex-wrap gap-24 pt-32">
        <li
          v-for="value in radii"
          :key="value"
          class="flex flex-col items-center gap-8"
        >
          <span
            class="size-96 bg-subtle"
            :style="{ borderRadius: `var(--radius-${value})` }"
          />
          <span class="text-label-14-medium">radius/{{ value }}</span>
        </li>
      </ul>
    </section>

    <section class="pb-96">
      <h2 class="border-b border-default pb-16 text-heading-32">Effects</h2>
      <div class="mt-32 grid gap-48 rounded-16 bg-subtle p-48 md:grid-cols-2">
        <div
          class="flex h-160 items-end rounded-8 bg-surface p-24 shadow-mockup"
        >
          <span class="text-label-14-medium">shadow/mockup</span>
        </div>
        <div class="relative h-160 overflow-hidden rounded-8">
          <div class="absolute inset-0 bg-project-talkease" />
          <div
            class="absolute top-24 left-24 size-80 rounded-full bg-project-footyseasons"
          />
          <div
            class="absolute inset-x-0 bottom-0 flex h-80 items-center border-t border-default bg-navbar-blur px-24 backdrop-blur-navbar"
          >
            <span class="text-label-14-medium">blur/navbar</span>
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2 class="border-b border-default pb-16 text-heading-32">Components</h2>
      <div class="flex flex-col gap-48 pt-32">
        <div class="flex flex-wrap items-center gap-16">
          <BrandLogo />
          <UiIcon v-for="icon in icons" :key="icon" :name="icon" />
        </div>

        <div class="flex flex-wrap items-center gap-16">
          <UiButton>Get in touch</UiButton>
          <UiButton variant="secondary" icon>View live site</UiButton>
          <UiButton size="large">Get in touch</UiButton>
          <UiButton variant="secondary" size="large" icon>
            View live site
          </UiButton>
        </div>

        <div class="flex flex-wrap items-center gap-32">
          <UiTextLink to="/foundations" active>Work</UiTextLink>
          <UiTextLink to="/foundations">Archive</UiTextLink>
          <UiTextLink to="https://github.com/ade-olu" external>
            GitHub
          </UiTextLink>
        </div>

        <div class="flex flex-wrap items-center gap-16">
          <UiTag>Product design</UiTag>
          <UiStatusPill>Available for work</UiStatusPill>
          <UiCursorLabel>View case study</UiCursorLabel>
          <UiCursorLabel locked>Still in the works</UiCursorLabel>
        </div>

        <dl class="grid gap-24 md:grid-cols-4">
          <UiMetaItem label="Role">Product designer</UiMetaItem>
          <UiMetaItem label="Year">2025</UiMetaItem>
        </dl>

        <UiSectionHeading note="See all">
          Things I’ve designed &amp; built
        </UiSectionHeading>

        <div class="flex flex-wrap gap-48 pt-24">
          <span
            v-for="color in tooltipColors"
            :key="color"
            class="group/tooltip relative inline-flex size-48 rounded-8 bg-subtle"
            tabindex="0"
          >
            <UiTooltip
              :color="color"
              class="absolute top-full left-1/2 mt-8 -translate-x-1/2"
            >
              Kick it in the footer
            </UiTooltip>
          </span>
        </div>

        <div
          class="flex flex-wrap items-center gap-24 rounded-16 bg-footer p-32"
        >
          <UiPillButton>Back to top</UiPillButton>
          <UiTextLink to="https://www.linkedin.com" surface="footer" external>
            LinkedIn
          </UiTextLink>
          <div class="flex items-center gap-16" aria-busy="true">
            <UiSkeleton surface="footer" shape="block" />
            <UiSkeleton surface="footer" />
          </div>
        </div>

        <div class="grid gap-48 rounded-16 bg-footer p-32 md:grid-cols-3">
          <div class="flex flex-col gap-24">
            <UiNowPlaying state="playing" track="Song title · Artist" />
            <UiActivity
              state="match"
              label="Watching"
              text="Barça vs Real Madrid, 5-2 (67’)"
              :score="[5, 2]"
              disc-out
            />
          </div>
          <div class="flex flex-col gap-24">
            <UiNowPlaying
              state="last-played"
              track="A song title long enough to scroll past the edge · Artist"
            />
            <UiActivity
              state="match"
              label="Watching"
              text="Barça vs Getafe, 10-0 (88’)"
              :score="[10, 0]"
            />
          </div>
          <div class="flex flex-col gap-24">
            <UiNowPlaying />
            <UiActivity />
          </div>
        </div>

        <div
          class="grid gap-24 rounded-16 bg-footer p-32 sm:grid-cols-2 md:grid-cols-3"
        >
          <UiActivity
            v-for="idle in idleActivities"
            :key="idle"
            state="idle"
            :idle="idle"
          />
          <div class="flex flex-col items-start gap-16">
            <UiActivity
              state="match"
              label="Watching"
              :text="`Barça vs Sevilla, ${liveScore[0]}-${liveScore[1]} (54’)`"
              :score="liveScore"
            />
            <UiPillButton @click="liveScore = [liveScore[0] + 1, liveScore[1]]">
              Barça scores
            </UiPillButton>
          </div>
          <div class="flex flex-col items-start gap-16">
            <UiActivity
              v-bind="swapDemo"
              label="Watching"
              :text="`Barça vs Sevilla, ${liveScore[0]}-${liveScore[1]} (54’)`"
              :score="liveScore"
            />
            <UiPillButton @click="swapStep++">Next activity</UiPillButton>
          </div>
        </div>

        <div class="grid gap-64 md:grid-cols-2">
          <CardsProjectCard
            v-for="project in projects"
            :key="project.slug"
            :project="project"
          />
        </div>
        <CardsProjectCard :project="projects[2]!" wide />

        <ListsProjectRows :rows="projectRows" />

        <div class="max-w-visual">
          <CaseStudyCarousel
            title="More pages from the redesign"
            :slides="otherPages"
          />
        </div>

        <div class="flex gap-16">
          <button
            v-for="(item, i) in lightboxItems"
            :key="item.src"
            type="button"
            class="w-120 overflow-hidden rounded-8 bg-subtle"
            :aria-label="`Open ${item.name}`"
            @click="lightbox?.open(i, $event.currentTarget)"
          >
            <img
              :src="item.src"
              :alt="item.alt"
              class="aspect-square object-cover"
            />
          </button>
          <UiLightbox ref="lightbox" :items="lightboxItems" />
        </div>

        <div class="flex items-center gap-16" aria-busy="true">
          <UiSkeleton shape="circle" />
          <UiSkeleton shape="block" />
          <UiSkeleton />
        </div>

        <!-- Case study parts in a mini TalkEase layout (contents is desktop only) -->
        <div class="grid gap-32 lg:grid-cols-[18.5rem_minmax(0,1fr)]">
          <CaseStudyContents :sections="demoContents" />
          <div class="flex max-w-visual flex-col gap-120">
            <section id="demo-research" class="flex flex-col gap-24 md:gap-32">
              <h3 class="text-heading-32">Research</h3>
              <div class="grid gap-24 md:grid-cols-2 md:gap-32">
                <CardsCaseStudyCard
                  v-for="point in research"
                  :key="point.title"
                  :title="point.title"
                  :description="point.description"
                />
              </div>
            </section>
            <section id="demo-design" class="flex flex-col gap-24 md:gap-32">
              <h3 class="text-heading-32">Design</h3>
              <UiMediaPlaceholder label="Screens" />
            </section>
            <section id="demo-testing" class="flex flex-col gap-24 md:gap-32">
              <h3 class="text-heading-32">Testing</h3>
              <ul class="grid gap-24 md:grid-cols-3 md:gap-32">
                <ListsCaseStudyItem
                  v-for="point in feedback"
                  :key="point.title"
                  :title="point.title"
                  :description="point.description"
                />
              </ul>
            </section>
            <section id="demo-takeaways" class="flex flex-col gap-24 md:gap-32">
              <h3 class="text-heading-32">Takeaways</h3>
              <ul class="grid gap-24 md:grid-cols-3 md:gap-32">
                <ListsCaseStudyItem
                  v-for="point in takeaways"
                  :key="point.title"
                  :title="point.title"
                  :description="point.description"
                />
              </ul>
            </section>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>
