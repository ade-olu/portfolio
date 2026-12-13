<script setup lang="ts">
defineProps<{ src?: string; inset: string }>();
</script>

<template>
  <div class="absolute" :style="{ inset }">
    <img v-if="src" :src="src" alt="" class="size-full" />
    <slot />
  </div>
</template>
