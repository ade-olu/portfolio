<script setup lang="ts">
import buttonFill from "~/assets/footer/activity/gaming/button-fill.svg?raw";

const art = byName(
  import.meta.glob("~/assets/footer/activity/gaming/*.svg", {
    eager: true,
    import: "default",
  }),
);
</script>

<template>
  <div class="absolute inset-0">
    <UiActivityIconLayer inset="20.82% 63.35% 70.77% 14.41%">
      <div class="absolute inset-[-23.53%_-8.89%]">
        <img :src="art['bumper-left']" alt="" class="size-full" />
      </div>
    </UiActivityIconLayer>
    <UiActivityIconLayer inset="20.82% 14.41% 70.77% 63.35%">
      <div class="absolute inset-[-23.53%_-8.89%]">
        <img :src="art['bumper-right']" alt="" class="size-full" />
      </div>
    </UiActivityIconLayer>
    <UiActivityIconLayer :src="art.body" inset="20.87% 0 18.84% 0" />
    <UiActivityIconLayer :src="art['body-shading']" inset="20.87% 0 18.84% 0" />
    <UiActivityIconLayer
      :src="art['body-highlight']"
      inset="22.55% 30.23% 72.01% 30.23%"
    />
    <UiActivityIconLayer
      :src="art['stick-left']"
      inset="30.71% 67.3% 51.5% 14.91%"
      class="stick-left"
    />
    <UiActivityIconLayer
      :src="art['stick-right']"
      inset="45.04% 27.26% 37.16% 54.94%"
    />
    <UiActivityIconLayer
      :src="art['d-pad']"
      inset="45.54% 55.44% 37.66% 27.76%"
    />
    <UiActivityIconLayer
      :src="art['button-y']"
      inset="30.34% 20.71% 63.48% 73.11%"
      class="button button-y"
    />
    <UiActivityIconLayer
      :src="art['button-x']"
      inset="36.27% 26.64% 57.55% 67.18%"
      class="button button-x"
    />
    <UiActivityIconLayer
      :src="art['button-b']"
      inset="36.27% 14.78% 57.55% 79.04%"
      class="button button-b"
    />
    <UiActivityIconLayer
      inset="42.2% 20.71% 51.62% 73.11%"
      class="button button-a"
    >
      <!-- eslint-disable-next-line vue/no-v-html -- our own SVG, inlined so its fill can animate -->
      <div class="button-fill size-full" v-html="buttonFill" />
      <UiActivityIconLayer
        :src="art['button-highlight']"
        inset="16% 50% 52% 18%"
      />
    </UiActivityIconLayer>
    <UiActivityIconLayer
      :src="art['guide-button']"
      inset="26.26% 45.06% 63.86% 45.06%"
    />
    <UiActivityIconLayer
      :src="art['view-button']"
      inset="37.88% 56.18% 58.66% 40.36%"
    />
    <UiActivityIconLayer
      :src="art['menu-button']"
      inset="37.88% 40.36% 58.66% 56.18%"
    />
    <UiActivityIconLayer
      :src="art['share-button']"
      inset="43.07% 48.27% 54.96% 48.27%"
    />
  </div>
</template>

<style scoped>
.button-fill :deep(svg) {
  width: 100%;
  height: 100%;
}

/* Figma Motion / Gaming, 2.4s: Y, X, B, A press in turn and A brightens; the left stick circles */
@media (prefers-reduced-motion: no-preference) {
  .stick-left {
    animation: circle 2.4s ease-in-out infinite;
  }
  .button {
    animation: press 2.4s infinite;
  }
  .button-y {
    animation-delay: 0.2s;
  }
  .button-x {
    animation-delay: 0.55s;
  }
  .button-b {
    animation-delay: 0.9s;
  }
  .button-a {
    animation-delay: 1.25s;
  }
  .button-fill :deep(path) {
    animation: brighten 2.4s 1.25s infinite;
  }
}

@keyframes circle {
  16.67% {
    translate: calc(1.8 * var(--u)) 0;
  }
  33.33% {
    translate: 0 calc(1.8 * var(--u));
  }
  50% {
    translate: calc(-1.8 * var(--u)) 0;
  }
  66.67% {
    translate: 0 calc(-1.8 * var(--u));
  }
  83.33%,
  100% {
    translate: 0 0;
  }
}

@keyframes press {
  0% {
    animation-timing-function: ease-out;
  }
  5% {
    scale: 0.82;
    animation-timing-function: ease-out;
  }
  12.5% {
    scale: 1;
  }
}

@keyframes brighten {
  0% {
    fill: var(--orange-500);
    animation-timing-function: ease-out;
  }
  5% {
    fill: #ff9e80;
    animation-timing-function: ease-in-out;
  }
  22.92%,
  100% {
    fill: var(--orange-500);
  }
}
</style>
