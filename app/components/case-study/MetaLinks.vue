<script setup lang="ts">
defineProps<{ links: CaseStudyLink[] }>();
</script>

<template>
  <!-- One link per line, arrow 4px after the label (Figma ui/meta-item Type=Link) -->
  <span class="flex flex-col items-start">
    <a
      v-for="link in links"
      :key="link.href"
      :href="link.href"
      target="_blank"
      class="inline-flex items-center gap-4 transition-colors duration-200 hover:text-secondary"
    >
      {{ link.label }}
      <UiIcon name="arrow-up-right" />
    </a>
  </span>
</template>
