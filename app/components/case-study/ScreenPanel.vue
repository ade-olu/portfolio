<script setup lang="ts">
const {
  inset = "large",
  aspect = "aspect-16/10",
  color = "bg-subtle",
  whole = false,
} = defineProps<{
  screen: CaseStudyScreen;
  // Inset by panel width: large on 952 panels (48), medium on 460 (32), small on 296; 24 on phones
  inset?: "large" | "medium" | "small";
  // Screen shape, e.g. "aspect-[344/216] md:aspect-[248/176]"; the screen is cropped from the top
  aspect?: string;
  color?: string;
  // Shown whole with the inset all round, instead of running off the panel bottom
  whole?: boolean;
}>();

const insets = {
  large: { sides: "px-24 pt-24 md:px-48 md:pt-48", bottom: "pb-24 md:pb-48" },
  medium: { sides: "px-24 pt-24 md:px-32 md:pt-32", bottom: "pb-24 md:pb-32" },
  small: { sides: "px-24 pt-24", bottom: "pb-24" },
};
</script>

<template>
  <!-- A screen in a panel; web screen corners grow with the screen (rounded-screen) -->
  <CaseStudyScreenButton
    :screen="screen"
    class="@container w-full overflow-hidden rounded-16"
    :class="[
      color,
      insets[inset].sides,
      // A flush screen grows to fill a panel stretched by a taller neighbor
      whole ? insets[inset].bottom : 'flex flex-col',
    ]"
  >
    <img
      :src="screen.src"
      :alt="screen.alt"
      loading="lazy"
      decoding="async"
      class="w-full object-cover object-top shadow-screen transition-transform duration-300 ease-out motion-safe:pointer-fine:group-hover:scale-103"
      :class="[aspect, whole ? 'rounded-screen' : 'grow rounded-t-screen']"
    />
  </CaseStudyScreenButton>
</template>
