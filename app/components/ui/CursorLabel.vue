<script setup lang="ts">
const { surface = "page" } = defineProps<{
  locked?: boolean;
  surface?: "page" | "footer";
}>();
</script>

<template>
  <!-- The pill only; following the pointer comes with the cards -->
  <span
    class="inline-flex items-center gap-8 rounded-full px-16 py-8 text-label-12-caps whitespace-nowrap"
    :class="
      surface === 'footer'
        ? 'bg-(--color-text-on-footer) text-(--color-bg-footer)'
        : 'bg-inverse text-inverse'
    "
  >
    <UiIcon v-if="locked" name="lock" />
    <slot />
  </span>
</template>
