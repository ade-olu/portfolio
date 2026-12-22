<script setup lang="ts">
import { projectRows } from "~/data/projects";

const { current } = defineProps<{ current: GalleryId }>();

// The same gallery rows as the Home archive, minus the one being viewed
const rows = computed(() =>
  projectRows.filter(
    (row) =>
      row.filters.includes("galleries") && row.to !== `/designs/${current}`,
  ),
);
</script>

<template>
  <section
    class="page-container flex flex-col gap-24 pb-80 md:gap-32 md:pb-120"
  >
    <UiSectionHeading v-reveal>More galleries</UiSectionHeading>
    <ListsProjectRows :rows="rows" />
  </section>
</template>
