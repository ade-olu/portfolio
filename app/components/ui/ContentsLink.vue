<script setup lang="ts">
defineProps<{ href: string; active?: boolean }>();
</script>

<template>
  <a
    :href="href"
    :aria-current="active ? 'true' : undefined"
    class="group flex items-center gap-12 py-8 text-label-14-medium transition-colors duration-200 ease-out"
    :class="active ? 'text-primary' : 'text-tertiary hover:text-primary'"
  >
    <!-- Grey track; the orange marker slides over it from CaseStudyContents -->
    <span
      class="h-[2px] w-16 shrink-0 bg-(--color-border-default)"
      aria-hidden="true"
    />
    <slot />
  </a>
</template>
