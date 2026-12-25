<script setup lang="ts">
const { screens } = defineProps<{
  // Left, center and right phone, in that order
  screens: [CaseStudyScreen, CaseStudyScreen, CaseStudyScreen];
}>();

const positions = ["phone-left", "phone-center", "phone-right"];
</script>

<template>
  <!-- Three phones on the cover; the bottoms run off the edge -->
  <div
    v-for="(screen, i) in screens"
    :key="screen.src"
    class="phone absolute"
    :class="positions[i]"
  >
    <UiPhone :src="screen.src" :alt="screen.alt" class="phone-screen" />
  </div>
</template>

<style scoped>
.phone {
  --phone-width: var(--w);
  width: var(--w);
}
.phone-screen {
  border-radius: calc(var(--w) * 16 / 240);
}
/* Phones: on the 8pt grid, center 96 wide 24 from the top, sides 80 wide 48 from the top, 16 from the center */
.phone-left,
.phone-right {
  --w: 5rem;
  top: var(--spacing-48);
}
.phone-left {
  left: calc(50% - 9rem);
}
.phone-right {
  right: calc(50% - 9rem);
}
.phone-center {
  --w: 6rem;
  top: var(--spacing-24);
  left: calc(50% - 3rem);
}

/* From 744px: placed like the 1280 Figma cover and scaled with it */
@media (min-width: 46.5rem) {
  .phone-left,
  .phone-right {
    --w: calc(260 / 1280 * 100cqw);
    top: calc(152 / 1280 * 100cqw);
  }
  .phone-left {
    left: calc(166 / 1280 * 100cqw);
  }
  .phone-right {
    right: auto;
    left: calc(854 / 1280 * 100cqw);
  }
  .phone-center {
    --w: calc(300 / 1280 * 100cqw);
    top: calc(72 / 1280 * 100cqw);
    left: calc(490 / 1280 * 100cqw);
  }
}

/* Parallax: as the page scrolls, the center phone drifts up 24px (at 1280) and the side phones half as far */
@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) {
    .phone {
      animation: drift linear both;
      animation-timeline: scroll(root);
      animation-range: 0 40rem;
    }
  }
}
.phone-center {
  --drift: calc(-24 / 1280 * 100cqw);
}
.phone-left,
.phone-right {
  --drift: calc(-12 / 1280 * 100cqw);
}
@keyframes drift {
  to {
    translate: 0 var(--drift);
  }
}
</style>
