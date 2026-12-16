<script setup lang="ts">
import {
  appPhones,
  bookingFlow,
  cover,
  links,
  team,
  waitlist,
  waitlistPhones,
} from "~/data/travu";

definePageMeta({ scrollProgress: true });

useSeoMeta({
  title: "Travu - Oluwatobiloba Adegbaju",
  description: "Travel planning and booking, all in one place.",
});
</script>

<template>
  <main>
    <CaseStudyIntro
      title="Travu"
      summary="Travel planning and booking, all in one place."
      :columns="5"
    >
      <template #meta>
        <UiMetaItem label="Role">Designer<br />Developer</UiMetaItem>
        <UiMetaItem label="Team">
          <CaseStudyMetaLinks :links="team" :arrows="false" />
        </UiMetaItem>
        <UiMetaItem label="Year">2021–2022</UiMetaItem>
        <UiMetaItem label="Tools">Figma<br />Vue<br />Nuxt</UiMetaItem>
        <UiMetaItem label="Waitlist">
          <CaseStudyMetaLinks
            :links="[{ label: 'travu.netlify.app', href: links.waitlist }]"
          />
        </UiMetaItem>
      </template>
    </CaseStudyIntro>

    <CaseStudyCover color="bg-project-travu-blue" :screen="cover" />

    <!-- A lighter project page: no TL;DR, no sticky contents, no CTA band -->
    <CaseStudyBody>
      <CaseStudySection
        id="about"
        heading="Travu was a travel planner for the whole trip."
      >
        <p>
          The idea was to plan and book everything in one place. The first
          version focused on flights. You could fund a wallet in naira, search
          for a flight, add travelers and pay from your balance.
        </p>
        <p>
          Additional features, like discovering places to visit and booking
          hotels, were planned for later versions.
        </p>
      </CaseStudySection>

      <CaseStudySection id="waitlist" heading="We started with a waitlist.">
        <p>
          Its only job was to get people signed up before the app was ready. The
          page has a single Notify me button, and once you sign up, it asks you
          to share Travu on X (formerly Twitter).
        </p>
        <p>I designed it for desktop and mobile, then built it with Nuxt.</p>
        <template #visual>
          <div class="flex flex-col gap-16">
            <!-- The whole page, no panel around it -->
            <CaseStudyScreenButton
              v-reveal
              :screen="waitlist"
              class="overflow-hidden rounded-16"
            >
              <img
                :src="waitlist.src"
                :alt="waitlist.alt"
                loading="lazy"
                decoding="async"
                class="aspect-16/10 w-full object-cover transition-transform duration-300 ease-out motion-safe:pointer-fine:group-hover:scale-103"
              />
            </CaseStudyScreenButton>
            <!-- These screenshots are taller than the usual phone shape -->
            <CaseStudyPhoneRow
              :screens="waitlistPhones"
              aspect="aspect-[750/1852]"
            />
          </div>
        </template>
      </CaseStudySection>

      <CaseStudySection id="app" heading="Then I designed the app.">
        <p>
          I designed every screen of the booking flow, from sign-up to
          confirmation. The sidebar holds home, flights, bookings, plans,
          bookmarks and settings.
        </p>
        <p>Each screen has a desktop, tablet and mobile version.</p>
        <template #visual>
          <div class="flex flex-col gap-48">
            <CaseStudyCarousel
              v-reveal
              title="Booking a flight"
              :slides="bookingFlow"
              :name-in-caption="false"
              aspect="aspect-16/10"
            />
            <CaseStudyPhoneRow :screens="appPhones" />
          </div>
        </template>
      </CaseStudySection>
    </CaseStudyBody>

    <CaseStudyUpNext slug="footyseasons" />
  </main>
</template>
