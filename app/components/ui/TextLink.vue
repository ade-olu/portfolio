<script setup lang="ts">
import type { RouteLocationRaw } from "vue-router";

const {
  to,
  surface = "page",
  active = false,
  external = false,
} = defineProps<{
  to: RouteLocationRaw;
  surface?: "page" | "footer";
  active?: boolean;
  external?: boolean;
}>();

const color = computed(() => {
  if (surface === "footer") return "text-on-footer";
  return active ? "text-primary" : "text-secondary hover:text-primary";
});
</script>

<template>
  <!-- Rolling text: the label slides up and its copy rolls in from below -->
  <NuxtLink
    :to="to"
    :target="external ? '_blank' : undefined"
    :aria-current="active ? 'page' : undefined"
    class="group inline-flex h-24 items-start overflow-hidden text-label-14-semibold transition-colors duration-300 ease-roll"
    :class="color"
  >
    <span
      class="flex flex-col transition-transform duration-300 ease-roll motion-safe:group-hover:-translate-y-1/2 motion-safe:group-focus-visible:-translate-y-1/2"
    >
      <span class="flex h-24 items-center gap-4">
        <slot />
        <UiIcon v-if="external" name="arrow-up-right" />
      </span>
      <span class="flex h-24 items-center gap-4" aria-hidden="true">
        <slot />
        <UiIcon v-if="external" name="arrow-up-right" />
      </span>
    </span>
  </NuxtLink>
</template>
