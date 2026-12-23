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
  <NuxtLink
    :to="to"
    :target="external ? '_blank' : undefined"
    :aria-current="active ? 'true' : undefined"
    class="group inline-flex text-label-14-semibold transition-colors duration-300 ease-roll"
    :class="color"
  >
    <span v-if="external" class="flex items-center gap-4">
      <slot />
      <!-- Orange when motion is off -->
      <UiLeavingArrow class="motion-reduce:group-hover:text-accent" />
    </span>
    <UiRollingText v-else :line="24"><slot /></UiRollingText>
  </NuxtLink>
</template>
