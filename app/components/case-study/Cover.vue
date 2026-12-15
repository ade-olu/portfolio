<script setup lang="ts">
const { aspect = "aspect-392/400 md:aspect-2/1" } = defineProps<{
  // The project's panel class, e.g. bg-project-footyseasons
  color: string;
  // Cover shape; 2:1 from tablet up, mobile height follows the design
  aspect?: string;
}>();
</script>

<template>
  <div class="page-container">
    <div class="relative overflow-hidden rounded-16" :class="[color, aspect]">
      <div class="absolute inset-0 cover-shade" />
      <div class="rise @container relative size-full">
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
/* The screens rise into place on load */
.rise {
  animation: rise 600ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes rise {
  from {
    opacity: 0;
    translate: 0 var(--spacing-24);
  }
}
@media (prefers-reduced-motion: reduce) {
  .rise {
    animation: none;
  }
}
</style>
