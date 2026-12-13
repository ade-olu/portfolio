<script setup lang="ts">
const art = byName(
  import.meta.glob("~/assets/footer/activity/movie/*.svg", {
    eager: true,
    import: "default",
  }),
);
</script>

<template>
  <div class="absolute inset-0">
    <UiActivityIconLayer
      :src="art['puff-1']"
      inset="28.19% 63.82% 49.05% 13.42%"
    />
    <UiActivityIconLayer
      :src="art['puff-2']"
      inset="26.83% 21% 50.41% 56.23%"
    />
    <UiActivityIconLayer
      :src="art['puff-3']"
      inset="17.07% 49.19% 58% 25.88%"
    />
    <UiActivityIconLayer
      :src="art['puff-4']"
      inset="16.53% 32.93% 59.62% 43.23%"
    />
    <UiActivityIconLayer
      :src="art['puff-5']"
      inset="30.08% 42.68% 48.24% 35.64%"
    />
    <UiActivityIconLayer
      :src="art.kernel"
      inset="0 12.6% 85.91% 73.31%"
      class="kernel"
    />
    <UiActivityIconLayer
      :src="art.bucket"
      inset="42.55% 19.65% 0 12.6%"
      class="bucket"
    />
  </div>
</template>

<style scoped>
/* Figma Motion / Movie, 3s: the kernel pops and the bucket squashes, then rests */
@media (prefers-reduced-motion: no-preference) {
  .kernel {
    animation:
      pop 3s infinite,
      spin 3s infinite;
  }
  .bucket {
    animation: squash 3s infinite;
  }
}

@keyframes pop {
  0%,
  6.67% {
    translate: 0 0;
    animation-timing-function: ease-out;
  }
  16.67% {
    translate: 0 calc(-24 * var(--u));
    animation-timing-function: ease-in;
  }
  28.33% {
    translate: 0 0;
    animation-timing-function: ease-out;
  }
  33.33% {
    translate: 0 calc(-4.5 * var(--u));
    animation-timing-function: ease-in;
  }
  38.33%,
  100% {
    translate: 0 0;
  }
}

@keyframes spin {
  0%,
  6.67% {
    rotate: 0deg;
    animation-timing-function: ease-in-out;
  }
  28.33%,
  100% {
    rotate: 120deg;
  }
}

@keyframes squash {
  0%,
  5% {
    scale: 1;
    animation-timing-function: ease-out;
  }
  8.33% {
    scale: 1.02 0.97;
    animation-timing-function: ease-out;
  }
  15%,
  100% {
    scale: 1;
  }
}
</style>
