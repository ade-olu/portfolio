<script setup lang="ts">
defineProps<{ title: string; description?: string }>();
</script>

<template>
  <!-- Testing feedback and takeaways; goes inside a <ul> -->
  <li
    class="flex flex-col gap-8 border-t border-default pt-[calc(var(--spacing-24)-1px)]"
  >
    <h3 class="text-body-16-semibold text-primary">{{ title }}</h3>
    <p class="text-body-16 text-secondary">
      <slot>{{ description }}</slot>
    </p>
  </li>
</template>
