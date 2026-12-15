<script setup lang="ts">
import type { RouteLocationRaw } from "vue-router";

const {
  to,
  variant = "primary",
  size = "default",
  icon = false,
} = defineProps<{
  to?: RouteLocationRaw;
  variant?: "primary" | "secondary";
  size?: "default" | "large";
  icon?: boolean;
}>();

// Resolved here, the template can't resolve it inside :is
const NuxtLink = resolveComponent("NuxtLink");

const variants = {
  primary: "bg-inverse text-inverse hover:bg-accent hover:text-on-accent",
  // On a bg-subtle panel, set --hover-tint so the hover still shows
  secondary:
    "border border-strong text-primary hover:bg-[var(--hover-tint,var(--color-bg-subtle))]",
};

// Main CTAs use the large size
const sizes = {
  default: "h-48 px-24 text-label-14-semibold",
  large: "h-56 px-32 text-body-16-semibold",
};
</script>

<template>
  <component
    :is="to ? NuxtLink : 'button'"
    :to="to"
    :type="to ? undefined : 'button'"
    class="inline-flex press items-center justify-center gap-8 rounded-full whitespace-nowrap"
    :class="[variants[variant], sizes[size]]"
  >
    <slot />
    <UiIcon v-if="icon" name="arrow-up-right" />
  </component>
</template>
