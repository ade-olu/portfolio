<script setup lang="ts">
defineProps<{ label: string }>();
</script>

<template>
  <!-- Goes inside a <dl> on case study and project pages -->
  <div class="flex flex-col gap-8">
    <dt class="text-label-12-caps text-tertiary">{{ label }}</dt>
    <dd class="text-body-16 text-primary"><slot /></dd>
  </div>
</template>
