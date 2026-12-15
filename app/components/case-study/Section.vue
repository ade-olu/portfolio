<script setup lang="ts">
defineProps<{ id: string; heading: string }>();
</script>

<template>
  <!-- Heading + paragraph, then the section's visuals 32px below -->
  <section :id="id" class="flex flex-col gap-32">
    <div v-reveal class="flex max-w-heading flex-col gap-16">
      <h2 class="text-heading-32 text-primary">{{ heading }}</h2>
      <div
        v-if="$slots.default"
        class="prose-flow max-w-text text-body-16 text-secondary"
      >
        <slot />
      </div>
    </div>
    <slot name="visual" />
  </section>
</template>
