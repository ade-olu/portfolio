<script setup lang="ts">
import type { IconName } from "~/components/ui/Icon.vue";

const { icon, darkIcon, label, href } = defineProps<{
  icon: IconName;
  // Shown instead of icon in dark mode (CSS, so no flash before hydration)
  darkIcon?: IconName;
  label: string;
  href?: string;
}>();
</script>

<template>
  <!-- Round 48 button for toggles and social links -->
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :type="href ? undefined : 'button'"
    :aria-label="label"
    class="inline-flex size-48 shrink-0 press items-center justify-center rounded-full border border-default text-primary hover:bg-subtle"
  >
    <span v-if="darkIcon" class="icon-swap">
      <UiIcon :name="icon" :size="20" class="icon-swap-light" />
      <UiIcon :name="darkIcon" :size="20" class="icon-swap-dark" />
    </span>
    <UiIcon v-else :name="icon" :size="20" />
  </component>
</template>

<style>
/* Unscoped, since scoped :global(.dark) drops the rest of the selector */
/* Both icons share one cell and swap with a fade and a quarter turn the same way */
.icon-swap {
  display: grid;
}
.icon-swap > * {
  grid-area: 1 / 1;
  transition:
    opacity 300ms var(--ease-lift),
    rotate 300ms var(--ease-lift),
    scale 300ms var(--ease-lift);
}
.icon-swap-dark,
.dark .icon-swap-light {
  opacity: 0;
  rotate: -90deg;
  scale: 0.5;
}
.dark .icon-swap-light {
  rotate: 90deg;
}
.dark .icon-swap-dark {
  opacity: 1;
  rotate: 0deg;
  scale: 1;
}
@media (prefers-reduced-motion: reduce) {
  .icon-swap > * {
    rotate: 0deg !important;
    scale: 1 !important;
  }
}
</style>
