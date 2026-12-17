<script setup lang="ts">
import type { RouteLocationRaw } from "vue-router";

const { to } = defineProps<{
  selected?: boolean;
  // Paints its own fill until the group's sliding pill is placed
  filled?: boolean;
  // A link chip, like the gallery tabs
  to?: RouteLocationRaw;
}>();

const NuxtLink = resolveComponent("NuxtLink");
</script>

<template>
  <component
    :is="to ? NuxtLink : 'button'"
    :to="to"
    :type="to ? undefined : 'button'"
    class="group relative shrink-0 snap-center rounded-full border px-12 py-4 text-label-12-caps transition-colors duration-250 ease-out"
    :class="[
      selected
        ? 'border-transparent text-inverse'
        : 'border-default text-secondary hover:text-primary',
      { 'bg-inverse': selected && filled },
    ]"
    :aria-pressed="to ? undefined : selected"
    :aria-current="to && selected ? 'page' : undefined"
  >
    <UiRollingText><slot /></UiRollingText>
  </component>
</template>
