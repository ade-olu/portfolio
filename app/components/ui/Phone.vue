<script setup lang="ts">
const { aspect = "aspect-430/932", eager = false } = defineProps<{
  src: string;
  alt?: string;
  // Screen shape, for screenshots taller than the usual 430/932
  aspect?: string;
  // Load right away; phone Chrome skips lazy images in sideways scrollers
  eager?: boolean;
}>();
</script>

<template>
  <!-- Radius comes from the parent, scaled to the phone: 16 on 240 -->
  <div class="overflow-hidden bg-subtle shadow-mockup" :class="aspect">
    <img
      :src="src"
      :alt="alt ?? ''"
      :loading="eager ? undefined : 'lazy'"
      decoding="async"
      class="size-full object-cover"
    />
  </div>
</template>
