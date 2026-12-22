<script setup lang="ts">
const { chart } = defineProps<{ chart: CaseStudyBarChart }>();

// The tallest bar is 160px (Figma); the rest scale from it
const max = computed(() => Math.max(...chart.bars.map((bar) => bar.count)));
const summary = computed(() =>
  chart.bars.map((bar) => `${bar.label}: ${bar.count}`).join(", "),
);
</script>

<template>
  <!-- Survey answers as columns; screen readers get the numbers as text -->
  <figure class="flex flex-col gap-16 rounded-16 bg-subtle p-24 md:p-32">
    <figcaption class="flex flex-col gap-8">
      <span class="text-label-12-caps text-secondary">{{ chart.title }}</span>
      <span class="text-heading-24 text-primary md:text-heading-28">{{
        chart.value
      }}</span>
    </figcaption>
    <div class="flex flex-col gap-8">
      <p class="sr-only">{{ chart.axis }}. {{ summary }}</p>
      <div class="flex items-end gap-16" aria-hidden="true">
        <div
          v-for="bar in chart.bars"
          :key="bar.label"
          class="flex flex-1 flex-col items-center gap-8"
        >
          <span class="text-label-14-semibold text-primary">{{
            bar.count
          }}</span>
          <span
            class="h-[calc(var(--share)*var(--spacing-160))] w-full rounded-t-4"
            :class="
              bar.highlight ? 'bg-(--orange-500)' : 'bg-(--color-text-tertiary)'
            "
            :style="{ '--share': bar.count / max }"
          />
          <span class="text-label-14-medium text-secondary">{{
            bar.label
          }}</span>
        </div>
      </div>
      <span class="text-label-14-medium text-secondary" aria-hidden="true">{{
        chart.axis
      }}</span>
    </div>
  </figure>
</template>
