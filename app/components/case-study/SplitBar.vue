<script setup lang="ts">
defineProps<{ chart: CaseStudySplitBar }>();

const color = (part: ChartBar) =>
  part.highlight ? "bg-(--orange-500)" : "bg-(--color-text-tertiary)";
</script>

<template>
  <!-- One bar split by answer, with a legend; the chart sits at the bottom of the panel -->
  <figure
    class="flex flex-col justify-between gap-16 rounded-16 bg-subtle p-24 md:p-32"
  >
    <figcaption class="flex flex-col gap-8">
      <span class="text-label-12-caps text-secondary">{{ chart.title }}</span>
      <span class="text-heading-24 text-primary md:text-heading-28">{{
        chart.value
      }}</span>
    </figcaption>
    <div class="flex flex-col gap-16">
      <div class="flex h-24 gap-4 overflow-hidden rounded-4" aria-hidden="true">
        <span
          v-for="part in chart.parts"
          :key="part.label"
          class="grow-(--count)"
          :class="color(part)"
          :style="{ '--count': part.count }"
        />
      </div>
      <ul class="flex gap-24">
        <li
          v-for="part in chart.parts"
          :key="part.label"
          class="flex items-center gap-8"
        >
          <!-- Figma's 2px swatch radius has no token -->
          <span class="size-12 rounded-[2px]" :class="color(part)" />
          <span class="text-label-14-medium text-secondary">{{
            part.label
          }}</span>
          <span class="text-label-14-semibold text-primary">{{
            part.count
          }}</span>
        </li>
      </ul>
    </div>
  </figure>
</template>
