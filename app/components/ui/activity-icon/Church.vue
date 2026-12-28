<script setup lang="ts">
const art = byName(
  import.meta.glob("~/assets/footer/activity/church/*.svg", {
    eager: true,
    import: "default",
  }),
);
</script>

<template>
  <div class="absolute inset-0">
    <UiActivityIconLayer :src="art.building" />
    <UiActivityIconLayer
      v-for="pane in 4"
      :key="pane"
      :src="art[`light-${pane}`]"
      :class="`light-${pane}`"
    />
    <UiActivityIconLayer :src="art['cross-light']" class="cross-light" />
    <UiActivityIconLayer :src="art.front" />
  </div>
</template>

<style scoped>
/* 4s: the panes light up in turn, then the wall behind the cross, and all fade together */
@media (prefers-reduced-motion: no-preference) {
  .light-1 {
    animation: light-1 4s infinite;
  }
  .light-2 {
    animation: light-2 4s infinite;
  }
  .light-3 {
    animation: light-3 4s infinite;
  }
  .light-4 {
    animation: light-4 4s infinite;
  }
  .cross-light {
    animation: cross-light 4s infinite;
  }
}

@keyframes light-1 {
  0%,
  6% {
    opacity: 0;
    animation-timing-function: ease-out;
  }
  18%,
  90% {
    opacity: 1;
    animation-timing-function: ease-in;
  }
  100% {
    opacity: 0;
  }
}

@keyframes light-2 {
  0%,
  14% {
    opacity: 0;
    animation-timing-function: ease-out;
  }
  26%,
  90% {
    opacity: 1;
    animation-timing-function: ease-in;
  }
  100% {
    opacity: 0;
  }
}

@keyframes light-3 {
  0%,
  22% {
    opacity: 0;
    animation-timing-function: ease-out;
  }
  34%,
  90% {
    opacity: 1;
    animation-timing-function: ease-in;
  }
  100% {
    opacity: 0;
  }
}

@keyframes light-4 {
  0%,
  30% {
    opacity: 0;
    animation-timing-function: ease-out;
  }
  42%,
  90% {
    opacity: 1;
    animation-timing-function: ease-in;
  }
  100% {
    opacity: 0;
  }
}

@keyframes cross-light {
  0%,
  42% {
    opacity: 0;
    animation-timing-function: ease-out;
  }
  58%,
  90% {
    opacity: 1;
    animation-timing-function: ease-in;
  }
  100% {
    opacity: 0;
  }
}
</style>
