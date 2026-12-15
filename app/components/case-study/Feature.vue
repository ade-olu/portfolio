<script setup lang="ts">
const { feature, color } = defineProps<{
  feature: CaseStudyFeature;
  // The lead feature: full width on the project's panel class, e.g. bg-project-footyseasons
  color?: string;
}>();
</script>

<template>
  <!-- A screen peeking from the bottom of its panel, caption below -->
  <figure class="flex flex-col gap-24">
    <div
      class="overflow-hidden rounded-16 px-24 pt-24"
      :class="
        color ? [color, 'md:px-48 md:pt-48'] : 'bg-subtle md:px-32 md:pt-32'
      "
    >
      <!-- Corners like the project cards: 4 on phones, 8 from tablet up -->
      <img
        :src="feature.screen.src"
        :alt="feature.screen.alt"
        loading="lazy"
        decoding="async"
        class="aspect-16/10 w-full rounded-t-4 object-cover object-top shadow-mockup md:rounded-t-8"
      />
    </div>
    <figcaption class="flex max-w-heading flex-col gap-8">
      <h3 class="text-heading-24 text-primary">{{ feature.title }}</h3>
      <p class="text-body-16 text-secondary">{{ feature.description }}</p>
    </figcaption>
  </figure>
</template>
