<script setup lang="ts">
defineProps<{ risk: CaseStudyRisk; n: number }>();
</script>

<template>
  <!-- Equal heights in a row; the tags sit at the bottom -->
  <div
    class="flex h-full flex-col gap-16 rounded-16 bg-subtle p-32"
    :class="{
      'outline-2 -outline-offset-2 outline-(--orange-500)': risk.mostSerious,
    }"
  >
    <div class="flex items-center gap-8">
      <CaseStudyRiskNumber :n="n" class="size-[1.75rem]" />
      <span v-if="risk.mostSerious" class="text-label-12-caps text-primary">
        Most serious
      </span>
    </div>
    <div class="flex flex-col gap-8">
      <h3 class="text-heading-24 text-primary">{{ risk.title }}</h3>
      <p class="text-body-16 text-secondary">{{ risk.description }}</p>
    </div>
    <div class="mt-auto flex flex-wrap gap-8">
      <UiTag>Likelihood: {{ risk.likelihood }}</UiTag>
      <UiTag>Impact: {{ risk.impact }}</UiTag>
    </div>
  </div>
</template>
