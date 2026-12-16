<script setup lang="ts">
const { feature, color, inset, aspect, phone } = defineProps<{
  // screen is optional when the #visual slot draws its own panels
  feature: CaseStudyPoint & { screen?: CaseStudyScreen };
  // The lead feature's panel class, e.g. bg-project-footyseasons
  color?: string;
  inset?: "large" | "medium" | "small";
  aspect?: string;
  // The screen is a phone, shown in a phone frame cut off by the panel bottom
  phone?: boolean;
}>();
</script>

<template>
  <!-- A screen in its panel (or the #visual slot), caption below -->
  <figure class="flex flex-col gap-24">
    <slot name="visual">
      <CaseStudyPhonePanel
        v-if="feature.screen && phone"
        :screen="feature.screen"
      />
      <CaseStudyScreenPanel
        v-else-if="feature.screen"
        :screen="feature.screen"
        :color="color"
        :inset="inset ?? (color ? 'large' : 'medium')"
        :aspect="aspect"
      />
    </slot>
    <figcaption class="flex max-w-heading flex-col gap-8">
      <h3 class="text-heading-24 text-primary">{{ feature.title }}</h3>
      <p class="text-body-16 text-secondary">{{ feature.description }}</p>
    </figcaption>
  </figure>
</template>
