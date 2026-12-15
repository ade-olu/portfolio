<script setup lang="ts">
defineProps<{
  // The project's panel class, e.g. bg-project-footyseasons
  color: string;
  // One web screen cut off by the bottom edge; the slot replaces it (e.g. phones)
  screen?: CaseStudyScreen;
}>();
</script>

<template>
  <div class="page-container">
    <!-- 2:1 at every size, phones show the desktop cover scaled down -->
    <div class="relative aspect-2/1 overflow-hidden rounded-16" :class="color">
      <div class="absolute inset-0 cover-shade" />
      <div class="rise @container relative size-full">
        <slot>
          <img
            v-if="screen"
            :src="screen.src"
            :alt="screen.alt"
            class="absolute top-[7.5cqw] left-[7.5cqw] w-[85cqw] rounded-t-screen shadow-mockup [--screen-width:85cqw]"
          />
        </slot>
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
