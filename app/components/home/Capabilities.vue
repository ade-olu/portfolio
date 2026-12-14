<script setup lang="ts">
const items = [
  "UX research",
  "Product design",
  "Design systems",
  "Web development",
  "Full-stack",
  "Data analysis",
  "Accessibility",
  "IT support",
  "QA testing",
];
</script>

<template>
  <section aria-label="Capabilities" class="border-y border-default py-24">
    <div class="marquee overflow-hidden">
      <div class="track flex w-max">
        <!-- Second copy only keeps the loop seamless -->
        <ul
          v-for="copy in 2"
          :key="copy"
          class="flex shrink-0 items-center gap-32 pr-32"
          :aria-hidden="copy === 2 ? 'true' : undefined"
        >
          <template v-for="item in items" :key="item">
            <li class="text-label-12-caps whitespace-nowrap text-secondary">
              {{ item }}
            </li>
            <li class="text-label-14-medium text-accent" aria-hidden="true">
              ✦
            </li>
          </template>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.marquee {
  mask-image: linear-gradient(
    to right,
    transparent,
    black 8%,
    black 92%,
    transparent
  );
}

.track {
  animation: marquee 45s linear infinite;
}
.marquee:hover .track {
  animation-play-state: paused;
}

@keyframes marquee {
  to {
    translate: -50% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .track {
    animation: none;
  }
}
</style>
