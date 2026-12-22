<script setup lang="ts">
import { build, cover, designs, links } from "~/data/vect";

definePageMeta({ scrollProgress: true });

useSeoMeta({
  title: "Vect - Oluwatobiloba Adegbaju",
  description:
    "Sketching and drawing in the browser, with pencils, brushes and shapes.",
});
</script>

<template>
  <main>
    <CaseStudyIntro
      title="Vect"
      summary="Sketching and drawing in the browser, with pencils, brushes and shapes."
      :columns="5"
    >
      <template #meta>
        <UiMetaItem label="Type">Personal Project</UiMetaItem>
        <UiMetaItem label="Role">Designer<br />Developer</UiMetaItem>
        <UiMetaItem label="Year">2026</UiMetaItem>
        <UiMetaItem label="Tools">
          Figma<br />HTML<br />SCSS<br />JavaScript
        </UiMetaItem>
        <UiMetaItem label="Live site" class="max-md:col-span-2">
          <CaseStudyMetaLinks
            :links="[{ label: 'vectstudio.vercel.app', href: links.live }]"
          />
        </UiMetaItem>
      </template>
    </CaseStudyIntro>

    <CaseStudyCover color="bg-project-vect" :screen="cover" edge />

    <!-- A lighter project page: no TL;DR, no sticky contents -->
    <CaseStudyBody>
      <CaseStudySection
        id="about"
        heading="Vect is a drawing tool I designed and built."
      >
        <p>I made Vect because I thought it would be a fun little project.</p>
        <p>
          You get a pencil, brush, marker, airbrush, eraser and shapes, plus a
          color picker, undo, redo and a save button. It runs in the browser on
          a desktop or tablet.
        </p>
      </CaseStudySection>

      <CaseStudySection id="design" heading="I designed it in Figma first.">
        <p>My main goal was to keep it simple and easy to understand.</p>
        <p>
          The drawing tools sit on the left, and stroke size, opacity, undo,
          redo, clear and save are on the right. Grouping them like this makes
          each set easier to find.
        </p>
        <template #visual>
          <div v-reveal class="grid gap-16 md:grid-cols-2">
            <CaseStudyScreenPanel
              :screen="designs.landing"
              aspect="aspect-[344/270] md:aspect-[536/432]"
            />
            <CaseStudyScreenPanel
              :screen="designs.editor"
              aspect="aspect-[344/246] md:aspect-[536/384]"
              whole
            />
          </div>
        </template>
      </CaseStudySection>

      <CaseStudySection
        id="build"
        heading="Then I built it with HTML, SCSS and JavaScript."
      >
        <p>
          I didn’t use any libraries. Each tool lives in its own file, and
          everything draws onto one HTML canvas. The color picker took the most
          code. It converts between HEX, RGB and HSL, and remembers your saved
          colors.
        </p>
        <p>
          Your drawing saves in the browser as you go, so a refresh doesn’t lose
          it, and Save downloads it as a PNG. Lines stay sharp on
          high-resolution screens, and it works with touch on a tablet.
        </p>
        <template #visual>
          <div class="flex flex-col gap-16">
            <CaseStudyScreenPanel v-reveal :screen="build.shapes" />
            <div v-reveal class="grid gap-16 md:grid-cols-2">
              <CaseStudyScreenPanel
                :screen="build.colorPicker"
                aspect="aspect-[344/276] md:aspect-[536/432]"
              />
              <CaseStudyScreenPanel
                :screen="build.strokeSize"
                aspect="aspect-[344/276] md:aspect-[536/432]"
              />
            </div>
          </div>
        </template>
      </CaseStudySection>

      <CaseStudyProjectCta
        text="Want to try it yourself?"
        :primary="{ label: 'Open Vect', href: links.live }"
        :secondary="{ label: 'View on GitHub', href: links.github }"
      />
    </CaseStudyBody>

    <CaseStudyUpNext slug="liveperson" />
  </main>
</template>
