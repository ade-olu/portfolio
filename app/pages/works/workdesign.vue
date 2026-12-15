<script setup lang="ts">
import {
  artifacts,
  beforeAfter,
  contents,
  cover,
  details,
  home,
  insights,
  links,
  otherPages,
  pages,
  sketch,
  subscribe,
  takeaways,
  team,
  teamwork,
  understood,
} from "~/data/work-design";

definePageMeta({ scrollProgress: true });

useSeoMeta({
  title: "Work Design - Oluwatobiloba Adegbaju",
  description: "UX research and a redesign for a workplace magazine’s website.",
});
</script>

<template>
  <main>
    <CaseStudyIntro
      title="Work Design"
      summary="UX research and a redesign for a workplace magazine’s website."
    >
      <template #meta>
        <UiMetaItem label="Role">Lead Designer<br />UX Researcher</UiMetaItem>
        <UiMetaItem label="Year">2026</UiMetaItem>
        <UiMetaItem label="Team">
          <CaseStudyMetaLinks :links="team" :arrows="false" />
        </UiMetaItem>
        <UiMetaItem label="Client">
          <CaseStudyMetaLinks
            :links="[{ label: 'Work Design', href: links.client }]"
            :arrows="false"
          />
        </UiMetaItem>
      </template>
    </CaseStudyIntro>

    <CaseStudyCover
      color="bg-project-workdesign"
      aspect="aspect-392/280 md:aspect-2/1"
    >
      <!-- One screen cut off by the bottom edge: 96 inset on 1280, 24 on 392 -->
      <img
        :src="cover.src"
        :alt="cover.alt"
        class="absolute top-[calc(24/392*100cqw)] left-[calc(24/392*100cqw)] w-[calc(344/392*100cqw)] rounded-t-screen shadow-mockup [--screen-width:calc(344/392*100cqw)] md:top-[7.5cqw] md:left-[7.5cqw] md:w-[85cqw] md:[--screen-width:85cqw]"
      />
    </CaseStudyCover>

    <CaseStudyTldr
      problem="Work Design’s archive kept growing and its articles were getting harder to find. Most first-time visitors couldn’t tell what the site was for."
      solution="A redesign of 11 pages built on our research, with article cards that show summaries and search on every page. We also handed over a style guide and a roadmap for their developers."
      outcome="Work Design signed off on the redesign and has put our navigation, footer and article cards on the live site."
    />

    <CaseStudyBody :sections="contents">
      <CaseStudySection
        id="problem"
        heading="As more articles were published, the website got harder to navigate."
      >
        <p>
          Work Design publishes for architects, designers and workplace leaders.
          Articles got harder to find, and the site never made clear what the
          magazine was about. Five of us at the University of Maryland took it
          on as our capstone project for Work Design.
        </p>
        <template #visual>
          <CaseStudyDesignQuestion>
            What would help a first-time visitor understand Work Design and
            <em>find an article worth reading</em>?
          </CaseStudyDesignQuestion>
        </template>
      </CaseStudySection>

      <CaseStudySection
        id="research"
        heading="Most visitors couldn’t tell what the site was for."
      >
        <p>
          We audited the site and surveyed 21 people, 20 of them readers outside
          Work Design. Only 6 of those 20 quickly understood what the site was
          about, and 15 said it wouldn’t make them subscribe.
        </p>
        <template #visual>
          <div v-reveal class="grid gap-24 md:grid-cols-2 md:gap-32">
            <CaseStudyBarChart :chart="understood" />
            <CaseStudySplitBar :chart="subscribe" />
          </div>
          <div class="grid gap-24 md:grid-cols-2 md:gap-32">
            <CardsCaseStudyCard
              v-for="insight in insights"
              :key="insight.title"
              v-reveal="80"
              :title="insight.title"
              :description="insight.description"
            />
          </div>
          <div v-reveal class="flex flex-col gap-16">
            <p class="text-body-16 text-secondary">
              Personas and journey maps, built from the survey.
            </p>
            <CaseStudyThumbnails :items="artifacts" />
          </div>
        </template>
      </CaseStudySection>

      <CaseStudySection
        id="design"
        heading="I led the redesign, and every change traces back to the research."
      >
        <p>
          Grace Fu and I designed 11 pages in Figma, from a low-fidelity sketch
          to a clickable prototype. We kept Work Design’s logo and colors and
          changed how the pages are organized. Readers first met the site in
          search results, so we also recommended a clear search description.
        </p>
        <template #visual>
          <div class="flex flex-col gap-48">
            <!-- The whiteboard photo is shown whole, centered in its panel -->
            <CaseStudyFeature v-reveal :feature="sketch">
              <template #visual>
                <div
                  class="flex justify-center rounded-16 bg-subtle py-24 md:py-40"
                >
                  <CaseStudyScreenButton
                    :screen="sketch.screen"
                    class="w-[15.5rem] rounded-screen [--screen-width:15.5rem] md:w-[24.75rem] md:[--screen-width:24.75rem]"
                  >
                    <img
                      :src="sketch.screen.src"
                      :alt="sketch.screen.alt"
                      loading="lazy"
                      decoding="async"
                      class="aspect-1810/2564 w-full rounded-screen shadow-mockup transition-transform duration-300 ease-out motion-safe:pointer-fine:group-hover:scale-103"
                    />
                  </CaseStudyScreenButton>
                </div>
              </template>
            </CaseStudyFeature>

            <CaseStudyFeature
              v-reveal
              :feature="home"
              color="bg-project-workdesign"
              aspect="aspect-344/256 md:aspect-856/552"
            />

            <div class="grid gap-48 md:grid-cols-3 md:gap-32">
              <CaseStudyFeature
                v-for="page in pages"
                :key="page.title"
                v-reveal="80"
                :feature="page"
                inset="small"
                aspect="aspect-344/216 md:aspect-248/176"
              />
            </div>

            <CaseStudyFeature v-reveal :feature="details">
              <template #visual>
                <div class="flex flex-col gap-16">
                  <div class="grid gap-16 md:grid-cols-2">
                    <CaseStudyScreenPanel
                      :screen="details.article"
                      inset="medium"
                      aspect="aspect-344/216 md:aspect-404/288"
                    />
                    <CaseStudyScreenPanel
                      :screen="details.episode"
                      inset="medium"
                      aspect="aspect-344/216 md:aspect-404/288"
                    />
                  </div>
                  <CaseStudyScreenPanel
                    :screen="details.footer"
                    aspect="aspect-856/226"
                    whole
                  />
                </div>
              </template>
            </CaseStudyFeature>

            <CaseStudyCarousel
              v-reveal
              title="More pages from the redesign"
              :slides="otherPages"
            />

            <CaseStudyProjectCta
              text="Want to click through it yourself?"
              :primary="{ label: 'Open prototype', href: links.prototype }"
            />
          </div>
        </template>
      </CaseStudySection>

      <CaseStudySection
        id="teamwork"
        heading="Five of us worked on it over six sprints."
      >
        <p>
          Shafiqat Alao, Elle Burke and Grace Yu led the audit and survey while
          Grace Fu and I designed. I also helped plan our sprints, and we met
          Work Design every two weeks to review progress.
        </p>
        <template #visual>
          <ul class="grid gap-24 md:grid-cols-3 md:gap-32">
            <ListsCaseStudyItem
              v-for="point in teamwork"
              :key="point.title"
              v-reveal="80"
              :title="point.title"
              :description="point.description"
            />
          </ul>
        </template>
      </CaseStudySection>

      <CaseStudySection
        id="outcome"
        heading="Work Design has already shipped parts of it."
      >
        <p>
          The live site now uses our navigation, footer and article cards with
          summaries. Below, the old pages next to our redesign.
        </p>
        <template #visual>
          <div class="grid gap-48 md:grid-cols-2 md:gap-32">
            <CaseStudyBeforeAfter
              v-for="pair in beforeAfter"
              :key="pair.caption"
              v-reveal="80"
              :pair="pair"
            />
          </div>
        </template>
      </CaseStudySection>

      <CaseStudySection id="takeaways" heading="What we learned">
        <template #visual>
          <ul class="grid gap-24 md:grid-cols-3 md:gap-32">
            <ListsCaseStudyItem
              v-for="takeaway in takeaways"
              :key="takeaway.title"
              v-reveal="80"
              :title="takeaway.title"
              :description="takeaway.description"
            />
          </ul>
        </template>
      </CaseStudySection>
    </CaseStudyBody>

    <CaseStudyUpNext slug="talkease" />
  </main>
</template>
