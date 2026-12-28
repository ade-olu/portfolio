<script setup lang="ts">
const { state, score = [0, 0] } = defineProps<{
  state: IdleActivity | "match";
  score?: [number, number];
}>();

const icon = useTemplateRef("icon");
const paused = useOffscreenPause(icon);
</script>

<template>
  <!-- --u is 1px of the 3x Figma previews, so keyframes keep their numbers -->
  <div
    ref="icon"
    class="relative size-48 shrink-0 [--u:calc(3rem/144)]"
    :class="{ paused }"
    aria-hidden="true"
  >
    <UiActivityIconMatch v-if="state === 'match'" :score="score" />
    <UiActivityIconWorking v-else-if="state === 'working'" />
    <UiActivityIconAsleep v-else-if="state === 'asleep'" />
    <UiActivityIconChurch v-else-if="state === 'church'" />
    <UiActivityIconMovie v-else-if="state === 'movie'" />
    <UiActivityIconAnime v-else-if="state === 'anime'" />
    <UiActivityIconGaming v-else />
  </div>
</template>

<style scoped>
/* The icons' animation shorthand would reset a layered utility */
.paused :deep(*) {
  animation-play-state: paused !important;
}
</style>
