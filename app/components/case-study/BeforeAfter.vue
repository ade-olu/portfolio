<script setup lang="ts">
const { pair, phone = false } = defineProps<{
  pair: CaseStudyBeforeAfter;
  // Phone screens in phone frames instead of web pages
  phone?: boolean;
}>();

// Before is muted (secondary in dark, like every label on bg-subtle), After is in the accent color
const sides = computed(() => [
  {
    label: "Before",
    screen: pair.before,
    tone: "text-tertiary dark:text-secondary",
  },
  { label: "After", screen: pair.after, tone: "text-accent-on-subtle" },
]);
</script>

<template>
  <!-- Old page and redesign side by side (up to 160 wide on phones, 180 from tablet), whole and top-aligned, labels centered -->
  <figure class="flex flex-col gap-24">
    <div
      class="flex flex-1 justify-center gap-24 rounded-16 bg-subtle p-24 md:py-48"
    >
      <div
        v-for="side in sides"
        :key="side.label"
        class="@container flex max-w-[10rem] flex-1 flex-col items-center gap-16 md:max-w-[11.25rem]"
      >
        <span class="text-label-12-caps" :class="side.tone">{{
          side.label
        }}</span>
        <CaseStudyScreenButton
          v-if="phone"
          :screen="side.screen"
          phone
          class="w-full rounded-[calc(100cqw*16/240)]"
        >
          <UiPhone
            :src="side.screen.src"
            :alt="side.screen.alt"
            class="rounded-[calc(100cqw*16/240)] transition-transform duration-300 ease-out motion-safe:pointer-fine:group-hover:scale-103"
          />
        </CaseStudyScreenButton>
        <CaseStudyScreenButton
          v-else
          :screen="side.screen"
          class="w-full rounded-screen"
        >
          <img
            :src="side.screen.src"
            :alt="side.screen.alt"
            loading="lazy"
            decoding="async"
            class="w-full rounded-screen shadow-screen transition-transform duration-300 ease-out motion-safe:pointer-fine:group-hover:scale-103"
          />
        </CaseStudyScreenButton>
      </div>
    </div>
    <figcaption class="text-body-16 text-secondary">
      {{ pair.caption }}
    </figcaption>
  </figure>
</template>
