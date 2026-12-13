<script setup lang="ts">
defineProps<{ locked?: boolean }>();
</script>

<template>
  <!-- The pill only; following the pointer comes with the cards -->
  <span
    class="inline-flex items-center gap-8 rounded-full bg-inverse px-16 py-8 text-label-12-caps whitespace-nowrap text-inverse"
  >
    <UiIcon v-if="locked" name="lock" />
    <slot />
  </span>
</template>
