<script setup lang="ts">
defineProps<{ src?: string }>();
</script>

<template>
  <!-- Every layer is drawn on the full icon canvas, so they line up by themselves -->
  <img :src="src" alt="" class="absolute inset-0 size-full" />
</template>
