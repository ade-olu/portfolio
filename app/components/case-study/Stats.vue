<script setup lang="ts">
defineProps<{ stats: CaseStudyStat[] }>();
</script>

<template>
  <dl v-reveal class="grid grid-cols-2 gap-24 md:grid-cols-4 md:gap-32">
    <div
      v-for="stat in stats"
      :key="stat.label"
      class="flex flex-col-reverse gap-8"
    >
      <dt class="text-label-12-caps text-tertiary">{{ stat.label }}</dt>
      <dd class="text-heading-24 text-primary md:text-heading-28">
        {{ stat.value }}
      </dd>
    </div>
  </dl>
</template>
