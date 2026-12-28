<script setup lang="ts">
defineProps<{ cards: CaseStudyPoint[] }>();
</script>

<template>
  <!-- Insight cards, two per row from tablet up -->
  <div class="grid gap-24 md:grid-cols-2 md:gap-32">
    <CardsCaseStudyCard
      v-for="card in cards"
      :key="card.title"
      v-reveal="80"
      :title="card.title"
      :description="card.description"
    />
  </div>
</template>
