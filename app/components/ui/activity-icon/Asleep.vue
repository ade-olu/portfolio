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
    <UiActivityIconLayer :src="art['moon-body']" inset="20.03% 22.79% 0 0" />
    <UiActivityIconLayer :src="art['moon-shading']" inset="20.03% 22.79% 0 0" />
    <UiActivityIconLayer
      :src="art['crater-1']"
      inset="57.53% 76.84% 29.23% 9.93%"
    />
    <UiActivityIconLayer
      :src="art['crater-2']"
      inset="78.77% 63.6% 11.85% 27.03%"
    />
    <UiActivityIconLayer
      :src="art['crater-3']"
      inset="40.17% 82.9% 53.22% 10.48%"
    />
    <UiActivityIconLayer
      inset="20.82% 70.59% 53.18% 6.44%"
      class="flex items-center justify-center"
    >
      <img
        :src="art['moon-highlight']"
        alt=""
        class="moon-highlight h-[84.86%] w-[60.03%] shrink-0 rotate-30"
      />
    </UiActivityIconLayer>
    <UiActivityIconLayer
      inset="17.98% 20.74% 55.85% 53.1%"
      class="z-large flex items-center justify-center"
    >
      <div class="relative size-[84.31%] shrink-0 -rotate-12">
        <div class="absolute inset-[-5%]">
          <img :src="art['z-large']" alt="" class="size-full" />
        </div>
      </div>
    </UiActivityIconLayer>
    <UiActivityIconLayer
      inset="0.83% 0.83% 82.82% 82.82%"
      class="z-small flex items-center justify-center"
    >
      <div class="relative size-[84.31%] shrink-0 -rotate-12">
        <div class="absolute inset-[-6%]">
          <img :src="art['z-small']" alt="" class="size-full" />
        </div>
      </div>
    </UiActivityIconLayer>
  </div>
</template>

<style scoped>
/* Figma Motion / Asleep, 3.5s: z's drift up and fade, small one 400ms later; the moon glows */
@media (prefers-reduced-motion: no-preference) {
  .moon-highlight {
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
