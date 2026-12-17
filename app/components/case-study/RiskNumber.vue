<script setup lang="ts">
defineProps<{ n: number }>();
</script>

<template>
  <!-- Size comes from the parent: 36 on the heat map (28 on phones), 28 in lists, 24 on the chart -->
  <span
    class="flex shrink-0 items-center justify-center rounded-full bg-inverse text-label-14-semibold text-inverse"
  >
    {{ n }}
  </span>
</template>
