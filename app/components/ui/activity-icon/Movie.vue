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
    <UiActivityIconLayer :src="art.popcorn" />
    <UiActivityIconLayer :src="art.kernel" class="kernel origin-[80.4%_7.1%]" />
    <UiActivityIconLayer
      :src="art.bucket"
      class="bucket origin-[46.5%_71.3%]"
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
