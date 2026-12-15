<script setup lang="ts">
defineProps<{ src: string; alt?: string }>();
</script>

<template>
  <!-- Radius comes from the parent, scaled to the phone: 16 on 240 -->
  <div class="aspect-430/932 overflow-hidden bg-subtle shadow-mockup">
    <img
      :src="src"
      :alt="alt ?? ''"
      loading="lazy"
      decoding="async"
      class="size-full object-cover"
    />
  </div>
</template>
