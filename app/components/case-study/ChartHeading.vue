<script setup lang="ts">
defineProps<{ title: string; value: string }>();
</script>

<template>
  <!-- The question and its headline number; goes inside a <figure> -->
  <figcaption class="flex flex-col gap-8">
    <span class="text-label-12-caps text-secondary">{{ title }}</span>
    <span class="text-heading-24 text-primary md:text-heading-28">{{
      value
    }}</span>
  </figcaption>
</template>
