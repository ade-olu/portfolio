<script setup lang="ts">
const { columns = 4, back = "work" } = defineProps<{
  title: string;
  summary: string;
  // The Home section the page was opened from
  back?: "work" | "archive";
  // Five meta items get 3 columns on tablets and one row from 1280
  columns?: 4 | 5;
}>();

const metaGrid = { 4: "md:grid-cols-4", 5: "md:grid-cols-3 xl:grid-cols-5" };
</script>

<template>
  <!-- Back link, title, summary, then the meta row (2x2 on phones) or tabs -->
  <header
    class="page-container flex flex-col gap-32 py-40 md:gap-40 md:pt-64 md:pb-56"
  >
    <NuxtLink
      :to="`/#${back}`"
      :aria-label="`Back to ${back}`"
      class="group -my-12 flex items-center gap-8 self-start py-12 text-label-14-medium text-secondary transition-colors duration-200 hover:text-primary"
    >
      <UiIcon
        name="arrow-left"
        class="transition-transform duration-200 ease-out motion-safe:group-hover:-translate-x-4 motion-safe:group-focus-visible:-translate-x-4"
      />
      <span class="capitalize">{{ back }}</span>
    </NuxtLink>
    <div class="flex flex-col gap-12 md:gap-16">
      <h1 class="text-display-40 text-primary md:text-display-56">
        {{ title }}
      </h1>
      <p class="max-w-heading text-body-16 text-secondary">{{ summary }}</p>
    </div>
    <dl
      v-if="$slots.meta"
      class="grid grid-cols-2 gap-24 md:gap-32"
      :class="metaGrid[columns]"
    >
      <slot name="meta" />
    </dl>
    <slot />
  </header>
</template>
