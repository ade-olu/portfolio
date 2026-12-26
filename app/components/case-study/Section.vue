<script setup lang="ts">
defineProps<{ id: string; heading: string }>();
</script>

<template>
  <!-- Heading + paragraph, then the section's visuals below -->
  <section :id="id" class="flex flex-col gap-24 md:gap-32">
    <div v-reveal class="flex max-w-text flex-col gap-12">
      <h2
        class="text-heading-24 text-primary md:text-heading-28 md:text-pretty"
      >
        {{ heading }}
      </h2>
      <div v-if="$slots.default" class="prose-flow text-body-16 text-secondary">
        <slot />
      </div>
    </div>
    <slot name="visual" />
  </section>
</template>
