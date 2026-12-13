<script setup lang="ts">
const { shape = "text", surface = "page" } = defineProps<{
  shape?: "text" | "circle" | "block";
  surface?: "page" | "footer";
}>();

// Size with classes when it stands in for something else
const shapes = {
  text: "h-12 w-120 rounded-full",
  circle: "size-48 rounded-full",
  block: "size-48 rounded-4",
};
</script>

<template>
  <!-- Give the wrapper aria-busy="true" while it loads -->
  <span
    class="block motion-safe:animate-skeleton"
    :class="[
      shapes[shape],
      surface === 'footer' ? 'bg-skeleton-footer' : 'bg-skeleton',
    ]"
    aria-hidden="true"
  />
</template>
