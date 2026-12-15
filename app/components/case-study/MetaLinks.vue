<script setup lang="ts">
const { arrows = true } = defineProps<{
  links: CaseStudyLink[];
  // Names (team, client) go without the arrow, so the list stays calm
  arrows?: boolean;
}>();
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
      <UiIcon v-if="arrows" name="arrow-up-right" />
    </a>
  </span>
</template>
