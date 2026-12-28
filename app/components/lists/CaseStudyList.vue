<script setup lang="ts">
const { columns = 3 } = defineProps<{
  items: CaseStudyPoint[];
  columns?: 2 | 3;
}>();

const grid = { 2: "md:grid-cols-2", 3: "md:grid-cols-3" };
</script>

<template>
  <!-- Feedback or takeaways side by side, one column on phones -->
  <ul class="grid gap-24 md:gap-32" :class="grid[columns]">
    <ListsCaseStudyItem
      v-for="item in items"
      :key="item.title"
      v-reveal="80"
      :title="item.title"
      :description="item.description"
    />
  </ul>
</template>
