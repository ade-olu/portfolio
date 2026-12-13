<script setup lang="ts">
const { as = "h2", note } = defineProps<{
  as?: "h2" | "h3";
  note?: string;
}>();
</script>

<template>
  <div class="flex items-end justify-between border-b border-default pb-24">
    <component :is="as" class="text-heading-32 text-primary">
      <slot />
    </component>
    <p v-if="note" class="text-label-14-medium text-tertiary">{{ note }}</p>
  </div>
</template>
