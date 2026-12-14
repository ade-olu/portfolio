<script setup lang="ts">
const { line = 16 } = defineProps<{ line?: 16 | 24 }>();

const height = computed(() => (line === 24 ? "h-24" : "h-16"));
</script>

<template>
  <!-- The label slides up while its copy rolls in; the parent needs .group -->
  <span class="flex items-start overflow-hidden" :class="height">
    <span
      class="flex flex-col transition-transform duration-300 ease-roll motion-safe:group-hover:-translate-y-1/2 motion-safe:group-focus-visible:-translate-y-1/2"
    >
      <span class="flex items-center gap-4" :class="height"><slot /></span>
      <span class="flex items-center gap-4" :class="height" aria-hidden="true">
        <slot />
      </span>
    </span>
  </span>
</template>
