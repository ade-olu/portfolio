<script setup lang="ts">
import {
  artifacts,
  beforeAfter,
  contents,
  conversation,
  conversationFeature,
  cover,
  features,
  feedback,
  links,
  research,
  takeaways,
} from "~/data/talkease";

definePageMeta({ scrollProgress: true });

useSeoMeta({
  title: "TalkEase — Oluwatobiloba Adegbaju",
  description:
    "Translation for face-to-face conversations, with one phone between two people.",
});
</script>

<template>
  <main>
    <CaseStudyIntro
      title="TalkEase"
      summary="Translation for face-to-face conversations, with one phone between two people."
    >
      <template #meta>
        <UiMetaItem label="Role">Designer<br />Researcher</UiMetaItem>
        <UiMetaItem label="Year">2026</UiMetaItem>
        <UiMetaItem label="Tools">Figma</UiMetaItem>
        <UiMetaItem label="Prototype">
          <CaseStudyMetaLinks
            :links="[{ label: 'View in Figma', href: links.prototype }]"
          />
        </UiMetaItem>
      </template>
    </CaseStudyIntro>

    <CaseStudyCover color="bg-project-talkease">
      <CaseStudyCoverPhones :screens="cover" />
    </CaseStudyCover>

    <CaseStudyTldr
      problem="Translation apps make you type, wait for the result, then pass your phone to the other person. That’s a lot of steps for one sentence."
      solution="A translation app designed around talking to someone. Each person gets their own half of the screen, and you can fix a misheard word with a tap."
      outcome="I tested it with 10 people. Nobody needed the navigation explained, and I fixed the things they did struggle with."
    />

    <CaseStudyBody :sections="contents">
      <CaseStudySection
        id="problem"
        heading="Talking through a translation app is slow and awkward."
      >
        <p>
          Language barriers come up in class, at work and out with friends.
          Translation apps help, but using one mid-conversation means typing,
          waiting and handing your phone back and forth. The conversation stalls
          every time.
        </p>
        <template #visual>
          <CaseStudyDesignQuestion>
            What does a translation app feel like when it’s built around
            <em>how people actually talk</em> to each other, rather than how
            they look up words?
          </CaseStudyDesignQuestion>
        </template>
      </CaseStudySection>

      <CaseStudySection
        id="research"
        heading="Accents were a bigger problem than vocabulary."
      >
        <p>
          I surveyed and interviewed 10 people who deal with language barriers
          regularly. Unfamiliar words turned out to be the smaller problem.
          Accents, fast speech and words that sound alike caused far more
          trouble.
        </p>
        <template #visual>
          <div class="grid gap-24 md:grid-cols-2 md:gap-32">
            <CardsCaseStudyCard
              v-for="insight in research"
              :key="insight.title"
              v-reveal="80"
              :title="insight.title"
              :description="insight.description"
            />
          </div>
          <div v-reveal class="flex flex-col gap-16">
            <p class="text-body-16 text-secondary">
              Personas and the app flow, built from the research.
            </p>
            <CaseStudyThumbnails :items="artifacts" flow="row" />
          </div>
        </template>
      </CaseStudySection>

      <CaseStudySection
        id="design"
        heading="I designed for two people talking, with one phone between them."
      >
        <p>
          I started with conversation mode and designed the rest of the app
          around it, then built it as a high-fidelity prototype in Figma.
        </p>
        <template #visual>
          <div class="flex flex-col gap-40">
            <CaseStudyFeature v-reveal :feature="conversationFeature">
              <template #visual>
                <CaseStudyPhoneRow
                  :screens="conversation"
                  color="bg-project-talkease"
                />
              </template>
            </CaseStudyFeature>

            <div class="grid gap-40 md:grid-cols-3 md:gap-32">
              <CaseStudyFeature
                v-for="feature in features"
                :key="feature.title"
                v-reveal="80"
                :feature="feature"
                phone
              />
            </div>

            <CaseStudyProjectCta
              text="Want to click through it yourself?"
              :primary="{ label: 'Open prototype', href: links.prototype }"
            />
          </div>
        </template>
      </CaseStudySection>

      <CaseStudySection
        id="testing"
        heading="Nobody needed the navigation explained."
      >
        <p>
          I watched 10 people from different cultural backgrounds use the
          prototype, noting where they got stuck and where they didn’t, then
          surveyed them afterward.
        </p>
        <template #visual>
          <ul class="grid gap-24 md:grid-cols-3 md:gap-32">
            <ListsCaseStudyItem
              v-for="point in feedback"
              :key="point.title"
              v-reveal="80"
              :title="point.title"
              :description="point.description"
            />
          </ul>
        </template>
      </CaseStudySection>

      <CaseStudySection
        id="iteration"
        heading="Testing turned up a few things I’d missed."
      >
        <p>
          I reworked the parts people struggled with. You can now translate
          before making an account, and I fixed low-contrast text and touch
          targets that were too small.
        </p>
        <template #visual>
          <div class="grid gap-40 md:grid-cols-2 md:gap-32">
            <CaseStudyBeforeAfter
              v-for="pair in beforeAfter"
              :key="pair.caption"
              v-reveal="80"
              :pair="pair"
              phone
            />
          </div>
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
    </CaseStudyBody>

    <CaseStudyUpNext slug="vect" />
  </main>
</template>
