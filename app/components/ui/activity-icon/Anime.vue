<script setup lang="ts">
const art = byName(
  import.meta.glob("~/assets/footer/activity/anime/*.svg", {
    eager: true,
    import: "default",
  }),
);
const windows = [
  "55.09% 76.11% 43.58% 22.57%",
  "59.96% 74.34% 38.72% 24.34%",
  "53.32% 53.1% 45.35% 45.57%",
  "57.3% 45.13% 41.37% 53.54%",
  "54.21% 20.8% 44.47% 77.87%",
  "59.07% 8.41% 39.6% 90.26%",
];
</script>

<template>
  <div class="absolute inset-0">
    <UiActivityIconLayer
      :src="art['foot-left']"
      inset="72.35% 79.65% 15.71% 8.4%"
    />
    <UiActivityIconLayer
      :src="art['foot-right']"
      inset="72.35% 8.41% 15.71% 79.65%"
    />
    <UiActivityIconLayer :src="art.frame" inset="15.71% 0 26.77% 0" />
    <UiActivityIconLayer :src="art.screen" inset="17.04% 1.33% 28.1% 1.33%" />
    <div
      class="absolute inset-0"
      :style="maskAt(art['screen-mask']!, [17.04, 1.33, 28.1, 1.33])"
    >
      <UiActivityIconLayer
        :src="art['sun-glow']"
        inset="36.28% 14.6% 23.89% 45.57%"
        class="sun-glow"
      />
      <UiActivityIconLayer :src="art.sun" inset="48.23% 26.55% 35.84% 57.52%" />
      <UiActivityIconLayer
        :src="art['cloud-left']"
        inset="30.15% 61.51% 65.26% 4.87%"
        class="cloud-left"
      />
      <UiActivityIconLayer
        :src="art['cloud-right']"
        inset="22.07% 10.62% 73.67% 57.52%"
        class="cloud-right"
      />
      <UiActivityIconLayer
        :src="art.skyline"
        inset="46.24% 1.33% 28.1% 1.33%"
      />
      <UiActivityIconLayer
        v-for="(inset, i) in windows"
        :key="i"
        :src="art[`window-${i + 1}`]"
        :inset="inset"
        :class="`window-${i + 1}`"
      />
      <UiActivityIconLayer :src="art.glare" inset="17.04% 36.73% 28.1% 1.33%" />
    </div>
  </div>
</template>

<style scoped>
/* Figma Motion / Anime, 4s: windows switch on one by one, the sun breathes, clouds drift */
@media (prefers-reduced-motion: no-preference) {
  .sun-glow {
    animation: breathe 4s ease-in-out infinite;
  }
  .cloud-left {
    animation: drift-right 4s ease-in-out infinite;
  }
  .cloud-right {
    animation: drift-left 4s ease-in-out infinite;
  }
  .window-1 {
    animation: window-1 4s infinite;
  }
  .window-2 {
    animation: window-2 4s infinite;
  }
  .window-3 {
    animation: window-3 4s infinite;
  }
  .window-4 {
    animation: window-4 4s infinite;
  }
  .window-5 {
    animation: window-5 4s infinite;
  }
  .window-6 {
    animation: window-6 4s infinite;
  }
}

@keyframes breathe {
  0%,
  100% {
    opacity: 0.85;
  }
  50% {
    opacity: 1;
    scale: 1.06;
  }
}

@keyframes drift-right {
  50% {
    translate: calc(6 * var(--u)) 0;
  }
}

@keyframes drift-left {
  50% {
    translate: calc(-6 * var(--u)) 0;
  }
}

@keyframes window-1 {
  0%,
  10.74%,
  96.5%,
  100% {
    opacity: 0;
  }
  10.75%,
  96.49% {
    opacity: 1;
  }
}

@keyframes window-2 {
  0%,
  16.74%,
  96.5%,
  100% {
    opacity: 0;
  }
  16.75%,
  96.49% {
    opacity: 1;
  }
}

@keyframes window-3 {
  0%,
  7.74%,
  96.5%,
  100% {
    opacity: 0;
  }
  7.75%,
  96.49% {
    opacity: 1;
  }
}

@keyframes window-4 {
  0%,
  22.74%,
  96.5%,
  100% {
    opacity: 0;
  }
  22.75%,
  96.49% {
    opacity: 1;
  }
}

@keyframes window-5 {
  0%,
  13.74%,
  96.5%,
  100% {
    opacity: 0;
  }
  13.75%,
  96.49% {
    opacity: 1;
  }
}

@keyframes window-6 {
  0%,
  19.74%,
  96.5%,
  100% {
    opacity: 0;
  }
  19.75%,
  96.49% {
    opacity: 1;
  }
}
</style>
