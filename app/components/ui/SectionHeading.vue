<script setup lang="ts">
const { as = "h2", note } = defineProps<{
  as?: "h2" | "h3";
  note?: string;
}>();
</script>

<template>
  <div
    class="flex items-end justify-between gap-16 border-b border-default pb-16"
  >
    <component :is="as" class="text-heading-24 text-primary md:text-heading-28">
      <slot />
    </component>
    <p
      v-if="note"
      class="shrink-0 text-label-14-medium whitespace-nowrap text-tertiary"
    >
      {{ note }}
    </p>
  </div>
</template>
