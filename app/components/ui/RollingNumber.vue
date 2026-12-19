<script setup lang="ts">
const { value } = defineProps<{ value: number }>();

const text = computed(() => value.toLocaleString("en-US"));
</script>

<template>
  <!-- The old number slides up while the new one rolls in -->
  <span class="relative inline-flex overflow-clip align-bottom tabular-nums">
    <Transition
      enter-active-class="transition-transform duration-300 ease-roll motion-reduce:transition-none"
      enter-from-class="translate-y-full"
      leave-active-class="absolute transition-transform duration-300 ease-roll motion-reduce:transition-none"
      leave-to-class="-translate-y-full"
    >
      <span :key="text">{{ text }}</span>
    </Transition>
  </span>
</template>
