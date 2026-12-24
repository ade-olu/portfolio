<script setup lang="ts">
const art = byName(
  import.meta.glob("~/assets/footer/activity/anime/*.svg", {
    eager: true,
    import: "default",
  }),
);
// x, y on the icon's 480 canvas
const windows = [
  [108.3, 264.4],
  [116.8, 294],
  [218.8, 254],
  [257, 275],
  [373.8, 260.2],
  [433.3, 283.5],
  [48, 280],
  [232, 293],
  [382, 274],
  [232, 254],
  [441, 296],
  [108.3, 280],
  [373.8, 288],
  [56, 294],
  [245, 266],
  [218.8, 280],
];
</script>

<template>
  <div class="absolute inset-0">
    <UiActivityIconLayer :src="art.tv" />
    <!-- The screen's edges -->
    <div
      class="absolute inset-0 [clip-path:inset(17.08%_1.46%_28.33%_round_1%)]"
    >
      <UiActivityIconLayer
        :src="art['sun-glow']"
        class="sun-glow origin-[65.4%_55.8%]"
      />
      <UiActivityIconLayer :src="art.sun" />
      <UiActivityIconLayer :src="art['cloud-left']" class="cloud-left" />
      <UiActivityIconLayer :src="art['cloud-right']" class="cloud-right" />
      <UiActivityIconLayer :src="art.skyline" />
      <svg viewBox="0 0 480 480" class="absolute inset-0 size-full">
        <rect
          v-for="([x, y], i) in windows"
          :key="i"
          :x="x"
          :y="y"
          width="6.4"
          height="6.4"
          fill="#FFD9B4"
          :class="`window-${(i % 6) + 1}`"
        />
      </svg>
      <UiActivityIconLayer :src="art.glare" />
    </div>
  </div>
</template>

<style scoped>
/* Figma Motion / Anime, 4s: windows switch on in turn, the sun breathes, clouds drift */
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
