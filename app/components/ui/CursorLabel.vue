<script setup lang="ts">
const { surface = "page" } = defineProps<{
  locked?: boolean;
  surface?: "page" | "footer";
}>();
</script>

<template>
  <!-- The pill only; ui/CursorLayer moves it -->
  <span
    class="inline-flex items-center gap-8 rounded-full px-16 py-8 text-label-12-caps whitespace-nowrap"
    :class="surface === 'footer' ? 'is-footer' : 'is-page'"
  >
    <UiIcon v-if="locked" name="lock" />
    <slot />
  </span>
</template>

<style scoped>
/* Frosted like ericsin.com, opaque enough to keep the text readable on any cover */
.is-page {
  background: color-mix(in srgb, var(--color-bg-inverse) 72%, transparent);
  color: var(--color-text-inverse);
}
.is-footer {
  background: color-mix(in srgb, var(--color-text-on-footer) 80%, transparent);
  color: var(--color-bg-footer);
}
.is-page,
.is-footer {
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
}
</style>
