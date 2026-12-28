<script setup lang="ts">
const { color = "bg-subtle" } = defineProps<{
  screens: CaseStudyScreen[];
  // Panel class, e.g. bg-project-talkease for a lead panel
  color?: string;
  // Phone screen shape, passed to UiPhone
  aspect?: string;
}>();
</script>

<template>
  <!-- Phones swipe sideways on mobile, no scrollbar; from tablet up they shrink to fit, centered -->
  <ul
    v-reveal
    class="flex snap-x snap-mandatory [scrollbar-width:none] gap-16 overflow-x-auto rounded-16 py-40 pl-24 md:snap-none md:justify-center md:gap-32 md:overflow-visible md:p-48"
    :class="color"
  >
    <li
      v-for="screen in screens"
      :key="screen.src"
      class="@container w-[12.5rem] shrink-0 snap-start scroll-ml-24 md:w-auto md:max-w-[15rem] md:flex-1 md:shrink"
    >
      <CaseStudyPhoneButton :screen="screen" :aspect="aspect" eager />
    </li>
    <!-- Room after the last phone, padding-right doesn't count in a scroller -->
    <li aria-hidden="true" class="w-8 shrink-0 md:hidden" />
  </ul>
</template>
