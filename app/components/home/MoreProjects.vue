<script setup lang="ts">
import { projectRows } from "~/data/projects";

const chips: { id: RowFilter | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "design", label: "Design" },
  { id: "development", label: "Development" },
  { id: "research", label: "Research" },
  { id: "galleries", label: "Galleries" },
];

const selected = ref<RowFilter | "all">("all");
// Rows only animate in after a pick, not on page load
const picked = ref(false);
watch(selected, () => (picked.value = true));

const rows = computed(() =>
  selected.value === "all"
    ? projectRows
    : projectRows.filter((row) =>
        row.filters.includes(selected.value as RowFilter),
      ),
);
</script>

<template>
  <section
    id="archive"
    class="page-container flex flex-col gap-24 pt-80 md:gap-32 md:pt-120"
  >
    <UiSectionHeading v-reveal
      >More projects &amp; explorations</UiSectionHeading
    >
    <UiChipGroup
      v-model="selected"
      v-reveal
      :items="chips"
      label="Filter projects"
    />
    <p class="sr-only" aria-live="polite">
      {{ rows.length }} {{ rows.length === 1 ? "project" : "projects" }}
    </p>
    <!-- New key per filter, so the picked rows play their entrance -->
    <ListsProjectRows
      :key="selected"
      :rows="rows"
      :enter="picked"
      :filter="selected"
    />
  </section>
</template>
