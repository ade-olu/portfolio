<script setup lang="ts">
const { label, ratio = "952 / 560" } = defineProps<{
  label: string;
  ratio?: string;
}>();
</script>

<template>
  <!-- Stands in for media that isn't ready yet (e.g. the Vect cover video); labels on bg-subtle are secondary in dark -->
  <div
    class="flex w-full items-center justify-center rounded-16 bg-subtle text-label-14-medium text-tertiary dark:text-secondary"
    :style="{ aspectRatio: ratio }"
  >
    {{ label }}
  </div>
</template>
