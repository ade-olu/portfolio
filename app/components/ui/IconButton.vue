<script setup lang="ts">
import type { IconName } from "~/components/ui/Icon.vue";

const { icon, darkIcon, label, href, tip, darkTip } = defineProps<{
  icon: IconName;
  // Shown instead of icon in dark mode (CSS, so no flash before hydration)
  darkIcon?: IconName;
  label: string;
  href?: string;
  // Says what a click does, its pointer 12 under the button, on hover and keyboard focus (not in the phone navbar)
  tip?: string;
  // Shown instead of tip in dark mode
  darkTip?: string;
}>();
</script>

<template>
  <!-- Round 48 button for toggles and social links -->
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :type="href ? undefined : 'button'"
    :aria-label="label"
    class="group/tooltip relative inline-flex size-48 shrink-0 press items-center justify-center rounded-full border border-default text-primary hover:bg-subtle"
  >
    <span v-if="darkIcon" class="icon-swap">
      <UiIcon :name="icon" :size="20" class="icon-swap-light" />
      <UiIcon :name="darkIcon" :size="20" class="icon-swap-dark" />
    </span>
    <UiIcon v-else :name="icon" :size="20" />
    <!-- Hidden from screen readers: the label and pressed state already say it -->
    <span
      v-if="tip"
      class="pointer-events-none absolute top-full left-1/2 z-10 mt-12 hidden -translate-x-1/2 md:flex"
      aria-hidden="true"
    >
      <UiTooltip color="subtle">
        <span :class="{ 'dark:hidden': darkTip }">{{ tip }}</span>
        <span v-if="darkTip" class="hidden dark:inline">{{ darkTip }}</span>
      </UiTooltip>
    </span>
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
