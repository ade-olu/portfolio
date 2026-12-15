<script setup lang="ts">
defineProps<{ title: string; summary: string }>();
</script>

<template>
  <!-- Back link, title, summary and the meta row (2x2 on phones) -->
  <header
    class="page-container flex flex-col gap-32 py-40 md:gap-48 md:pt-96 md:pb-64"
  >
    <NuxtLink
      to="/#work"
      class="self-start text-label-14-medium text-secondary transition-colors duration-200 hover:text-primary"
    >
      Back to work
    </NuxtLink>
    <div class="flex flex-col gap-24">
      <h1 class="text-display-50 text-primary md:text-display-88">
        {{ title }}
      </h1>
      <p class="max-w-heading text-body-16 text-secondary">{{ summary }}</p>
    </div>
    <dl class="grid grid-cols-2 gap-24 md:grid-cols-4 md:gap-32">
      <slot name="meta" />
    </dl>
  </header>
</template>
