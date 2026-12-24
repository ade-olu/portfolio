<script setup lang="ts">
const art = byName(
  import.meta.glob("~/assets/footer/activity/gaming/*.svg", {
    eager: true,
    import: "default",
  }),
);
</script>

<template>
  <div class="absolute inset-0">
    <UiActivityIconLayer :src="art.controller" />
    <UiActivityIconLayer :src="art['stick-left']" class="stick-left" />
    <UiActivityIconLayer
      :src="art['button-y']"
      class="button button-y origin-[76.2%_33.4%]"
    />
    <UiActivityIconLayer
      :src="art['button-x']"
      class="button button-x origin-[70.3%_39.3%]"
    />
    <UiActivityIconLayer
      :src="art['button-b']"
      class="button button-b origin-[82.1%_39.3%]"
    />
    <UiActivityIconLayer
      :src="art['button-a']"
      class="button button-a origin-[76.2%_45.3%]"
    />
  </div>
</template>

<style scoped>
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
    animation:
      press 2.4s 1.25s infinite,
      brighten 2.4s 1.25s infinite;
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
    animation-timing-function: ease-out;
  }
  5% {
    filter: brightness(1.4);
    animation-timing-function: ease-in-out;
  }
  22.92%,
  100% {
    filter: brightness(1);
  }
}
</style>
