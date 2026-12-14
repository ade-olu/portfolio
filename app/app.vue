<script setup lang="ts">
// iOS Safari only applies :active once a touch listener exists
onMounted(() =>
  document.addEventListener("touchstart", () => {}, { passive: true }),
);
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <UiCursorLayer />
</template>
