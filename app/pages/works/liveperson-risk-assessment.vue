<script setup lang="ts">
import {
  approach,
  charts,
  contents,
  links,
  recommendations,
  reportCover,
  risks,
  takeaways,
} from "~/data/liveperson";

definePageMeta({ scrollProgress: true });

useSeoMeta({
  title: "LivePerson risk assessment - Oluwatobiloba Adegbaju",
  description:
    "What a cyberattack could cost LivePerson, and which fixes would save the most.",
});
</script>

<template>
  <main>
    <CaseStudyIntro
      title="LivePerson risk assessment"
      summary="What a cyberattack could cost LivePerson, and which fixes would save the most."
      :columns="5"
    >
      <template #meta>
        <UiMetaItem label="Type">Class Project<br />Cybersecurity</UiMetaItem>
        <UiMetaItem label="Role">Risk Analyst</UiMetaItem>
        <UiMetaItem label="Year">2026</UiMetaItem>
        <UiMetaItem label="Method">NIST RMF<br />FAIR</UiMetaItem>
        <UiMetaItem label="Report">
          <CaseStudyMetaLinks
            :links="[{ label: 'Read the full report', href: links.report }]"
          />
        </UiMetaItem>
      </template>
    </CaseStudyIntro>

    <!-- The report's cover page, centered and cut off by the bottom edge -->
    <CaseStudyCover color="bg-subtle" flat>
      <img
        :src="reportCover"
        alt="The cover page of the risk assessment report"
        class="absolute inset-x-0 top-24 mx-auto w-[53.125cqw] rounded-t-screen shadow-screen [--screen-width:53.125cqw] md:top-[7.5cqw]"
      />
    </CaseStudyCover>

    <CaseStudyTldr
      problem="LivePerson runs AI chat for businesses in banking, telecom, travel and healthcare. Its code, its customers’ conversations and its cloud are all targets."
      solution-label="Approach"
      solution="I followed NIST’s Risk Management Framework and used FAIR to estimate, in dollars, what its three key risks could cost. I used public information only."
      outcome="Three fixes, costing at most $235K a year, cut the expected yearly loss from about $3.7M to about $1.4M."
    />

    <CaseStudyBody :sections="contents">
      <CaseStudySection
        id="context"
        heading="LivePerson holds a lot that attackers want."
      >
        <p>
          I did this over a semester in my Cybersecurity Risk Assessment class.
          <a
            :href="links.company"
            target="_blank"
            class="text-primary underline underline-offset-2 transition-colors duration-200 hover:text-secondary"
            >LivePerson</a
          >’s AI answers customer chats for other businesses, so one breach
          could expose their customers too. I worked only from public sources,
          like annual reports, press releases and developer docs.
        </p>
        <template #visual>
          <CaseStudyDesignQuestion label="The question">
            Which attack would cost LivePerson the most, and what’s
            <em>the cheapest way to shrink that cost</em>?
          </CaseStudyDesignQuestion>
        </template>
      </CaseStudySection>

      <CaseStudySection
        id="approach"
        heading="I estimated what each risk could cost."
      >
        <p>
          I followed the NIST Risk Management Framework, the US government’s
          step-by-step process for managing security risk. To estimate those
          costs, I used FAIR, which splits a risk into how often it’s likely to
          happen and how much it costs when it does. A Monte Carlo simulation
          then ran 10,000 trials, with and without each fix.
        </p>
        <template #visual>
          <div class="grid gap-24 md:grid-cols-2 md:gap-32">
            <CardsCaseStudyCard
              v-for="point in approach"
              :key="point.title"
              v-reveal="80"
              :title="point.title"
              :description="point.description"
            />
          </div>
        </template>
      </CaseStudySection>

      <CaseStudySection id="risks" heading="Three risks stood out.">
        <p>
          I focused on the three risks that matter most to LivePerson. Customer
          data exposure ranked highest because it’s likely to happen and the
          damage would be extreme.
        </p>
        <template #visual>
          <CaseStudyHeatMap :risks="risks" />
          <!-- Stacked until 1440, where three fit beside the contents -->
          <ul class="grid gap-24 md:gap-32 min-[90rem]:grid-cols-3">
            <li v-for="(risk, i) in risks" :key="risk.title" v-reveal="80">
              <CardsRiskCard :risk="risk" :n="i + 1" />
            </li>
          </ul>
        </template>
      </CaseStudySection>

      <CaseStudySection
        id="findings"
        heading="Each fix cuts the expected loss by more than half."
      >
        <p>Expected yearly loss is what a risk costs on average each year.</p>
        <template #visual>
          <CaseStudyLossChart :risks="risks" />
          <div v-reveal class="flex flex-col gap-16">
            <p class="text-body-16 text-secondary">
              Charts from the FAIR model. The full report has all of them.
            </p>
            <CaseStudyThumbnails :items="charts" flow="row" :columns="2" />
          </div>
        </template>
      </CaseStudySection>

      <CaseStudySection
        id="recommendations"
        heading="Start with stronger logins."
      >
        <p>
          I ranked the fixes by how serious the risk they address is, starting
          with customer data.
        </p>
        <template #visual>
          <div class="flex flex-col gap-32">
            <ul class="flex max-w-text flex-col gap-24">
              <ListsCaseStudyItem
                v-for="fix in recommendations"
                :key="fix.title"
                v-reveal
                :title="fix.title"
                :description="fix.description"
              />
            </ul>
            <CaseStudyProjectCta
              text="Want the full analysis?"
              :primary="{ label: 'Read the full report', href: links.report }"
            />
          </div>
        </template>
      </CaseStudySection>

      <CaseStudySection id="takeaways" heading="What I learned">
        <template #visual>
          <ul class="grid gap-24 md:grid-cols-2 md:gap-32">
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

    <CaseStudyUpNext slug="travu" />
  </main>
</template>
