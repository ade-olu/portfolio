<script setup lang="ts">
defineProps<{
  selected?: boolean;
  // Paints its own fill until the group's sliding pill is placed
  filled?: boolean;
}>();
</script>

<template>
  <button
    type="button"
    class="group relative shrink-0 snap-center rounded-full border px-12 py-4 text-label-12-caps transition-colors duration-250 ease-out"
    :class="[
      selected
        ? 'border-transparent text-inverse'
        : 'border-default text-secondary hover:text-primary',
      { 'bg-inverse': selected && filled },
    ]"
    :aria-pressed="selected"
  >
    <UiRollingText><slot /></UiRollingText>
  </button>
</template>
