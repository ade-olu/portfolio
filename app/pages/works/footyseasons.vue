<script setup lang="ts">
import {
  contents,
  cover,
  features,
  links,
  phones,
  pipeline,
  stats,
  takeaways,
} from "~/data/footyseasons";

definePageMeta({ scrollProgress: true });
useSeoMeta({
  title: "FootySeasons - Oluwatobiloba Adegbaju",
  description: "Football stats for Europe’s top 5 leagues, season by season.",
});

const [lead, ...others] = features;
</script>

<template>
  <main>
    <CaseStudyIntro
      title="FootySeasons"
      summary="Football stats for Europe’s top 5 leagues, season by season."
    >
      <template #meta>
        <UiMetaItem label="Role">Designer<br />Developer</UiMetaItem>
        <UiMetaItem label="Year">2026</UiMetaItem>
        <UiMetaItem label="Tools">
          Figma<br />React<br />TypeScript<br />Express<br />Python<br />SQLite
        </UiMetaItem>
        <UiMetaItem label="Links">
          <CaseStudyMetaLinks
            :links="[
              { label: 'Live site', href: links.live },
              { label: 'GitHub', href: links.github },
            ]"
          />
        </UiMetaItem>
      </template>
    </CaseStudyIntro>

    <CaseStudyCover color="bg-project-footyseasons">
      <!-- Desktop: one screen cut off by the bottom edge; phones: one phone, corners 16 on 240 -->
      <img
        :src="cover.desktop.src"
        :alt="cover.desktop.alt"
        class="absolute top-[7.5cqw] left-[7.5cqw] w-[85cqw] rounded-t-screen shadow-mockup [--screen-width:85cqw] max-md:hidden"
      />
      <UiPhone
        :src="cover.phone.src"
        :alt="cover.phone.alt"
        class="absolute top-[calc(56/392*100cqw)] left-1/2 w-[calc(224/392*100cqw)] -translate-x-1/2 rounded-[calc(224/392*100cqw*16/240)] md:hidden"
      />
    </CaseStudyCover>

    <CaseStudyTldr
      problem="Football apps are great for the current season but thin on past ones. Looking back at an old season usually means digging through Wikipedia tables."
      solution="A stats app that makes past seasons as easy to explore as this one, from the final table to every club’s results and squad."
      outcome="It’s live, covers 60 league seasons and works from small phones to wide screens."
    />

    <CaseStudyBody :sections="contents">
      <CaseStudySection
        id="problem"
        heading="Football apps are built around the current season."
      >
        <p>
          FotMob, Sofascore and the official league apps are great for live
          scores and the next fixture, but their history pages are thin. Looking
          back at an old season usually means digging through Wikipedia tables.
          I wanted past seasons to be as easy to look at as this one.
        </p>
        <template #visual>
          <CaseStudyDesignQuestion>
            What would make <em>an old season</em> as easy to explore as the
            current one?
          </CaseStudyDesignQuestion>
        </template>
      </CaseStudySection>

      <CaseStudySection
        id="features"
        heading="Every page tells one part of the season."
      >
        <p>
          I built every page around two choices, a league and a season. Pick
          them once in the sidebar and every page follows. Each view has its own
          link you can share, and switching leagues keeps you on the same page.
        </p>
        <template #visual>
          <div class="flex flex-col gap-48">
            <CaseStudyFeature
              v-if="lead"
              v-reveal
              :feature="lead"
              color="bg-project-footyseasons"
            />
            <div class="grid gap-48 md:grid-cols-2 md:gap-x-32">
              <CaseStudyFeature
                v-for="feature in others"
                :key="feature.title"
                v-reveal="80"
                :feature="feature"
              />
            </div>
          </div>
        </template>
      </CaseStudySection>

      <CaseStudySection id="mobile" heading="Every page works on a phone.">
        <p>
          I reworked every page for phones instead of shrinking the desktop. The
          player table has 9 stats, so it now shows 3 at a time, with a Stats
          dropdown to switch between groups. Standings has Short, Full and Form
          views, and the header stays on screen as you scroll. Long names
          shorten to fit, so Wolverhampton Wanderers becomes Wolves.
        </p>
        <template #visual>
          <CaseStudyPhoneRow :screens="phones" />
        </template>
      </CaseStudySection>

      <CaseStudySection
        id="build"
        heading="Behind the pages, a data pipeline fills in what’s missing."
      >
        <p>
          Older seasons come with results but no tables, so I wrote a Python
          pipeline that builds each table from the results, following each
          league’s rules. Every table matches its final table on Wikipedia. The
          pipeline also pulls data from 5 sources and matches players across
          them, so almost every player has a photo. The full details are on
          GitHub.
        </p>
        <template #visual>
          <CaseStudyPipeline
            :sources="pipeline.sources"
            :steps="pipeline.steps"
          />
          <CaseStudyStats :stats="stats" />
        </template>
      </CaseStudySection>

      <CaseStudySection
        id="takeaways"
        heading="What I’d tell myself at the start"
      >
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

      <CaseStudyProjectCta
        text="Want to see it for yourself?"
        :primary="{ label: 'Open FootySeasons', href: links.live }"
        :secondary="{ label: 'View on GitHub', href: links.github }"
      />
    </CaseStudyBody>

    <CaseStudyUpNext slug="workdesign" />
  </main>
</template>
