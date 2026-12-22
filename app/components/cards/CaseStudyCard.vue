<script setup lang="ts">
defineProps<{ title: string; description?: string }>();
</script>

<template>
  <!-- Research insights and key features, two per row on desktop -->
  <div class="flex flex-col gap-8 rounded-16 bg-subtle p-32">
    <h3 class="text-heading-20 text-primary">{{ title }}</h3>
    <p class="text-body-16 text-secondary">
      <slot>{{ description }}</slot>
    </p>
  </div>
</template>
