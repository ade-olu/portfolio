<script setup lang="ts">
const art = byName(
  import.meta.glob("~/assets/footer/activity/asleep/*.svg", {
    eager: true,
    import: "default",
  }),
);
</script>

<template>
  <div class="absolute inset-0">
    <UiActivityIconLayer :src="art.moon" />
    <UiActivityIconLayer :src="art['night-side']" class="night-side" />
    <UiActivityIconLayer :src="art['z-large']" class="z-large" />
    <UiActivityIconLayer :src="art['z-small']" class="z-small" />
  </div>
</template>

<style scoped>
/* Figma Motion / Asleep, 3.5s: z's drift up and fade, small one 400ms later; the moon glows */
@media (prefers-reduced-motion: no-preference) {
  .night-side {
    animation: glow 3.5s ease-in-out infinite;
  }
  .z-large {
    animation:
      z-large-rise 3.5s infinite,
      z-large-fade 3.5s infinite;
  }
  .z-small {
    animation:
      z-small-rise 3.5s infinite,
      z-small-fade 3.5s infinite;
  }
}

@keyframes glow {
  50% {
    opacity: 0.55;
  }
}

@keyframes z-large-rise {
  0% {
    animation-timing-function: ease-out;
  }
  45.71%,
  48.56% {
    translate: 0 calc(-18 * var(--u));
  }
  48.57% {
    translate: 0 0;
  }
}

@keyframes z-large-fade {
  0% {
    animation-timing-function: ease-in;
  }
  45.71%,
  65.71% {
    opacity: 0;
    animation-timing-function: ease-out;
  }
  82.86% {
    opacity: 1;
  }
}

@keyframes z-small-rise {
  0%,
  11.43% {
    translate: 0 0;
    animation-timing-function: ease-out;
  }
  57.14%,
  59.99% {
    translate: 0 calc(-18 * var(--u));
  }
  60% {
    translate: 0 0;
  }
}

@keyframes z-small-fade {
  0%,
  11.43% {
    opacity: 1;
    animation-timing-function: ease-in;
  }
  57.14%,
  77.14% {
    opacity: 0;
    animation-timing-function: ease-out;
  }
  94.29% {
    opacity: 1;
  }
}
</style>
