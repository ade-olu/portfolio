<script setup lang="ts">
defineProps<{
  // The project's panel class, e.g. bg-project-footyseasons
  color: string;
  // One web screen cut off by the bottom edge; the slot replaces it (e.g. phones)
  screen?: CaseStudyScreen;
  // Thin edge so a dark screen doesn't melt into a dark cover
  edge?: boolean;
  // A plain panel (a document page) skips the shade
  flat?: boolean;
}>();
</script>

<template>
  <div class="page-container">
    <!-- 2:1 at every size; the screen sits 24 in on phones (8pt grid), 96 at 1280 from tablet up (7.5%) -->
    <div class="relative aspect-2/1 overflow-hidden rounded-16" :class="color">
      <div v-if="!flat" class="absolute inset-0 cover-shade" />
      <div class="rise @container relative size-full">
        <slot>
          <img
            v-if="screen"
            :src="screen.src"
            :alt="screen.alt"
            :class="{ 'border border-b-0 border-on-dark': edge }"
            class="absolute top-24 left-24 w-[calc(100cqw-var(--spacing-48))] rounded-t-screen shadow-screen [--screen-width:calc(100cqw-var(--spacing-48))] md:top-[7.5cqw] md:left-[7.5cqw] md:w-[85cqw] md:[--screen-width:85cqw]"
          />
        </slot>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* The screens rise into place on load; no fill, so no hairline at the edge on Android */
.rise {
  animation: rise 600ms cubic-bezier(0.22, 1, 0.36, 1);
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
