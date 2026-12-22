<script setup lang="ts">
// Project pages without sticky contents leave sections out and use the full width
defineProps<{ sections?: ContentsSection[] }>();
</script>

<template>
  <!-- Sticky contents beside the reading column from 1024px; sections just stack below -->
  <div
    class="page-container pt-64 pb-80 md:pt-96 md:pb-120"
    :class="{
      'lg:grid lg:grid-cols-[18.5rem_minmax(0,1fr)] lg:gap-32': sections,
    }"
  >
    <CaseStudyContents v-if="sections" :sections="sections" />
    <div
      class="flex flex-col gap-64 md:gap-96"
      :class="{ 'max-w-visual': sections }"
    >
      <slot />
    </div>
  </div>
</template>
