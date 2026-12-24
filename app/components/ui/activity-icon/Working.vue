<script setup lang="ts">
import laptop from "~/assets/footer/activity/working/laptop.svg";

// On the icon's 480 canvas, like the art
const lines = [
  [
    { x: 144, width: 46, fill: "#FF8A6B" },
    { x: 198, width: 54, opacity: 0.75 },
  ],
  [
    { x: 170, width: 96, opacity: 0.45 },
    { x: 274, width: 44, opacity: 0.7 },
  ],
  [{ x: 170, width: 70, opacity: 0.6 }],
  [{ x: 144, width: 75, opacity: 0.78 }],
];
</script>

<template>
  <div class="absolute inset-0">
    <UiActivityIconLayer :src="laptop" />
    <!-- One SVG, or the browser rounds each piece and the cursor sits too high -->
    <svg viewBox="0 0 480 480" class="absolute inset-0 size-full">
      <g class="code-lines" fill="#FAFAF7">
        <g
          v-for="(words, i) in lines"
          :key="i"
          :class="`code-line code-line-${i + 1}`"
        >
          <rect
            v-for="word in words"
            :key="word.x"
            v-bind="word"
            :y="130 + i * 37.5"
            height="15"
            rx="7"
          />
        </g>
      </g>
      <rect
        x="233.5"
        y="235"
        width="15"
        height="30"
        rx="3"
        class="cursor fill-(--color-bg-accent)"
      />
    </svg>
  </div>
</template>

<style scoped>
/* Figma Motion / Working: lines type in 400ms apart, the cursor follows, 3s loop. Offsets are on the 480 canvas */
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
    translate: -75px -112.5px;
    animation-timing-function: ease-out;
  }
  18.33%,
  19.99% {
    translate: 33px -112.5px;
  }
  20% {
    translate: -49px -75px;
    animation-timing-function: ease-out;
  }
  31.67%,
  33.32% {
    translate: 99px -75px;
  }
  33.33% {
    translate: -49px -37.5px;
    animation-timing-function: ease-out;
  }
  45%,
  46.66% {
    translate: 21px -37.5px;
  }
  46.67% {
    translate: -75px 0;
    animation-timing-function: ease-out;
  }
  58.33%,
  98.32% {
    translate: 0 0;
  }
  98.33%,
  100% {
    translate: -75px -112.5px;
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
