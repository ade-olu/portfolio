<script setup lang="ts">
import pointerDown from "~/assets/svg/pointer-down.svg?raw";
import pointerUp from "~/assets/svg/pointer-up.svg?raw";

const {
  color = "orange",
  pointer = "up",
  open = undefined,
} = defineProps<{
  color?: TooltipColor;
  pointer?: "up" | "down";
  // Set it to control the tooltip yourself instead of the parent group
  open?: boolean;
}>();

const state = computed(() => {
  if (open === undefined)
    return "translate-y-4 opacity-0 duration-200 group-hover/tooltip:translate-y-0 group-hover/tooltip:opacity-100 group-focus-visible/tooltip:translate-y-0 group-focus-visible/tooltip:opacity-100";
  return open
    ? "translate-y-0 opacity-100 delay-50 duration-200"
    : "translate-y-4 opacity-0 duration-150";
});

const fills: Record<TooltipColor, string> = {
  orange: "bg-tooltip-orange",
  green: "bg-tooltip-green",
  blue: "bg-tooltip-blue",
  red: "bg-tooltip-red",
  pink: "bg-tooltip-pink",
  mint: "bg-tooltip-mint",
  subtle: "bg-subtle",
};
const pointers: Record<TooltipColor, string> = {
  orange: "text-tooltip-orange",
  green: "text-tooltip-green",
  blue: "text-tooltip-blue",
  red: "text-tooltip-red",
  pink: "text-tooltip-pink",
  mint: "text-tooltip-mint",
  subtle: "text-(--color-bg-subtle)",
};
</script>

<template>
  <!-- Shows on hover/focus of the parent with class group/tooltip, unless open is set -->
  <span
    role="tooltip"
    class="pointer-events-none inline-flex items-center transition ease-out motion-reduce:transition-none"
    :class="[state, pointer === 'up' ? 'flex-col' : 'flex-col-reverse']"
  >
    <!-- eslint-disable vue/no-v-html -- our own SVG files -->
    <!-- --pointer-shift moves the pointer off center; 1px overlap hides the seam -->
    <span
      class="inline-flex translate-x-(--pointer-shift)"
      :class="[pointers[color], pointer === 'up' ? '-mb-[1px]' : '-mt-[1px]']"
      v-html="pointer === 'up' ? pointerUp : pointerDown"
    />
    <!-- eslint-enable vue/no-v-html -->
    <span
      class="rounded-8 px-12 py-8 text-label-14-medium whitespace-nowrap"
      :class="[
        fills[color],
        color === 'subtle' ? 'text-primary' : 'text-tooltip-text',
      ]"
    >
      <slot />
    </span>
  </span>
</template>
