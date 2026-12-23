<script setup lang="ts">
const art = byName(
  import.meta.glob("~/assets/footer/activity/working/*.svg", {
    eager: true,
    import: "default",
  }),
);
// In the preview's 3x px, like the keyframes
const lines = [
  { x: 43.07, y: 38.89, width: 32.14, opacity: 0.75 },
  { x: 51.11, y: 50.47, width: 45, opacity: 0.4 },
  { x: 51.11, y: 62.04, width: 28.93, opacity: 0.55 },
  { x: 43.07, y: 73.61, width: 22.5, opacity: 0.75 },
];
</script>

<template>
  <div class="absolute inset-0">
    <UiActivityIconLayer :src="art.lid" inset="16.96% 5.36% 27.23% 5.36%" />
    <UiActivityIconLayer :src="art.bezel" inset="18.08% 6.47% 28.35% 6.47%" />
    <UiActivityIconLayer :src="art.screen" inset="19.87% 8.26% 32.36% 8.26%" />
    <div
      class="absolute inset-0"
      :style="maskAt(art['screen-mask']!, [19.87, 8.26, 32.36, 8.26])"
    >
      <UiActivityIconLayer
        :src="art.sidebar"
        inset="19.87% 76.11% 32.36% 8.26%"
      />
      <UiActivityIconLayer
        :src="art['sidebar-line-1']"
        inset="25.89% 79.91% 71.87% 12.06%"
      />
      <UiActivityIconLayer
        :src="art['sidebar-line-2']"
        inset="31.48% 81.25% 66.29% 12.06%"
      />
      <UiActivityIconLayer
        :src="art['sidebar-line-3']"
        inset="37.06% 79.91% 60.71% 12.06%"
      />
      <!-- One SVG, or the browser rounds each piece and the cursor sits too high -->
      <svg viewBox="0 0 144 144" class="absolute inset-0 size-full [--u:1px]">
        <g class="code-lines" fill="#FAFAF7">
          <rect
            v-for="({ opacity, ...line }, i) in lines"
            :key="i"
            v-bind="line"
            height="4.5"
            rx="2.25"
            :fill-opacity="opacity"
            :class="`code-line code-line-${i + 1}`"
          />
        </g>
        <rect
          x="70.07"
          y="71.36"
          width="4.5"
          height="9"
          rx="1.29"
          class="cursor fill-(--color-bg-accent)"
        />
      </svg>
      <UiActivityIconLayer
        :src="art.glare"
        inset="19.87% 41.07% 32.36% 8.26%"
      />
    </div>
    <UiActivityIconLayer
      :src="art.webcam"
      inset="18.42% 49.44% 80.47% 49.44%"
    />
    <UiActivityIconLayer :src="art.deck" inset="72.77% 0 20.31% 0" />
    <UiActivityIconLayer
      :src="art['deck-sheen']"
      inset="75.22% 26.34% 22.55% 26.34%"
    />
    <UiActivityIconLayer :src="art['front-edge']" inset="79.69% 0 16.96% 0" />
    <UiActivityIconLayer
      :src="art['lid-notch']"
      inset="79.69% 42.19% 18.97% 42.19%"
    />
  </div>
</template>

<style scoped>
/* Figma Motion / Working: lines type in 400ms apart, the cursor follows, 3s loop. Offsets are in the preview's 3x px (--u) */
@media (prefers-reduced-motion: no-preference) {
  .code-lines {
    animation: retype 3s infinite;
  }
  /* Longhands: the build minifier turns a shorthand without a name into "none" */
  .code-line {
    transform-box: fill-box;
    transform-origin: left;
    animation-duration: 3s;
    animation-iteration-count: infinite;
  }
  .code-line-1 {
    animation-name: type-1;
  }
  .code-line-2 {
    animation-name: type-2;
  }
  .code-line-3 {
    animation-name: type-3;
  }
  .code-line-4 {
    animation-name: type-4;
  }
  .cursor {
    animation:
      cursor-move 3s infinite,
      cursor-blink 3s infinite;
  }
}

@keyframes retype {
  0%,
  86.67% {
    opacity: 1;
    animation-timing-function: ease-in;
  }
  95%,
  99.99% {
    opacity: 0;
  }
}

@keyframes type-1 {
  0%,
  6.67% {
    scale: 0 1;
    animation-timing-function: ease-out;
  }
  18.33%,
  98.32% {
    scale: 1;
  }
  98.33% {
    scale: 0 1;
  }
}

@keyframes type-2 {
  0%,
  20% {
    scale: 0 1;
    animation-timing-function: ease-out;
  }
  31.67%,
  98.32% {
    scale: 1;
  }
  98.33% {
    scale: 0 1;
  }
}

@keyframes type-3 {
  0%,
  33.33% {
    scale: 0 1;
    animation-timing-function: ease-out;
  }
  45%,
  98.32% {
    scale: 1;
  }
  98.33% {
    scale: 0 1;
  }
}

@keyframes type-4 {
  0%,
  46.67% {
    scale: 0 1;
    animation-timing-function: ease-out;
  }
  58.33%,
  98.32% {
    scale: 1;
  }
  98.33% {
    scale: 0 1;
  }
}

@keyframes cursor-move {
  0%,
  6.67% {
    translate: calc(-22.5 * var(--u)) calc(-34.715 * var(--u));
    animation-timing-function: ease-out;
  }
  18.33%,
  19.99% {
    translate: calc(9.643 * var(--u)) calc(-34.715 * var(--u));
  }
  20% {
    translate: calc(-14.464 * var(--u)) calc(-23.143 * var(--u));
    animation-timing-function: ease-out;
  }
  31.67%,
  33.32% {
    translate: calc(30.536 * var(--u)) calc(-23.143 * var(--u));
  }
  33.33% {
    translate: calc(-14.464 * var(--u)) calc(-11.572 * var(--u));
    animation-timing-function: ease-out;
  }
  45%,
  46.66% {
    translate: calc(14.464 * var(--u)) calc(-11.572 * var(--u));
  }
  46.67% {
    translate: calc(-22.5 * var(--u)) 0;
    animation-timing-function: ease-out;
  }
  58.33%,
  98.32% {
    translate: 0 0;
  }
  98.33%,
  100% {
    translate: calc(-22.5 * var(--u)) calc(-34.715 * var(--u));
  }
}

/* Solid while typing, one blink after the last line, then fades with the code */
@keyframes cursor-blink {
  0%,
  66.66% {
    opacity: 1;
  }
  66.67%,
  76.66% {
    opacity: 0;
  }
  76.67%,
  86.67% {
    opacity: 1;
    animation-timing-function: ease-in;
  }
  95%,
  99.99% {
    opacity: 0;
  }
}
</style>
