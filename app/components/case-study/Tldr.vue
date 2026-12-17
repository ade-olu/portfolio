<script setup lang="ts">
const {
  problem,
  solution,
  outcome,
  solutionLabel = "Solution",
} = defineProps<{
  problem: string;
  solution: string;
  outcome: string;
  // Research pages call it Approach
  solutionLabel?: string;
}>();

const parts = computed(() => [
  { label: "Problem", text: problem },
  { label: solutionLabel, text: solution },
  { label: "Outcome", text: outcome },
]);
</script>

<template>
  <!-- Labels on bg-subtle are tertiary in light, secondary in dark -->
  <div class="page-container pt-40 md:pt-64">
    <dl
      class="grid gap-24 rounded-16 bg-subtle p-24 md:grid-cols-3 md:gap-40 md:p-40"
    >
      <div v-for="part in parts" :key="part.label" class="flex flex-col gap-8">
        <dt class="text-label-12-caps text-tertiary dark:text-secondary">
          {{ part.label }}
        </dt>
        <dd class="text-body-16 text-primary">{{ part.text }}</dd>
      </div>
    </dl>
  </div>
</template>
