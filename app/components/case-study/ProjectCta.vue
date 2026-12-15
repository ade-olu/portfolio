<script setup lang="ts">
defineProps<{
  text: string;
  primary: CaseStudyLink;
  secondary?: CaseStudyLink;
}>();
</script>

<template>
  <!-- Stacked on phones, one row from 768px -->
  <div
    v-reveal
    class="flex flex-col gap-24 rounded-16 bg-subtle px-24 py-32 md:flex-row md:items-center md:justify-between md:pr-32 md:pl-40"
  >
    <p class="text-heading-24 text-primary">{{ text }}</p>
    <!-- Page-colored hover, the panel is already subtle; one button keeps its own width on phones -->
    <div
      class="flex flex-col gap-16 [--hover-tint:var(--color-bg-page)] md:flex-row"
      :class="{ 'items-start': !secondary }"
    >
      <UiButton :to="primary.href" target="_blank" size="large" icon>
        {{ primary.label }}
      </UiButton>
      <UiButton
        v-if="secondary"
        :to="secondary.href"
        target="_blank"
        variant="secondary"
        size="large"
        icon
      >
        {{ secondary.label }}
      </UiButton>
    </div>
  </div>
</template>
