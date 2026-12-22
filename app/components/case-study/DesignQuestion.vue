<script setup lang="ts">
const { label = "The design question" } = defineProps<{ label?: string }>();
</script>

<template>
  <!-- Dark callout; wrap the key phrase in <em> to color it orange -->
  <div v-reveal class="flex flex-col gap-16 rounded-16 bg-callout p-24 md:p-40">
    <!-- #B4B7BF in both themes: the footer label in light, secondary in dark -->
    <p class="text-label-12-caps text-on-footer-muted dark:text-secondary">
      {{ label }}
    </p>
    <p class="question text-heading-20 text-on-footer md:text-heading-24">
      <slot />
    </p>
  </div>
</template>

<style scoped>
.question :deep(em) {
  font-style: normal;
  color: var(--color-text-accent);
}
</style>
