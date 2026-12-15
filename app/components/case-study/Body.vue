<script setup lang="ts">
defineProps<{ sections: ContentsSection[] }>();
</script>

<template>
  <!-- Sticky contents beside the reading column from 1024px; sections just stack below -->
  <div
    class="page-container pt-80 pb-96 md:pt-120 md:pb-160 lg:grid lg:grid-cols-[18.5rem_minmax(0,1fr)] lg:gap-32"
  >
    <CaseStudyContents :sections="sections" />
    <div class="flex max-w-visual flex-col gap-80 md:gap-120">
      <slot />
    </div>
  </div>
</template>
