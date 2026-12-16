<script setup lang="ts">
import { projects, upNextOnly } from "~/data/projects";

const { slug } = defineProps<{ slug: string }>();
const project = computed(() =>
  [...projects, ...upNextOnly].find((p) => p.slug === slug),
);
</script>

<template>
  <section
    v-if="project"
    aria-label="Up next"
    class="page-container flex flex-col gap-32 pb-96 md:gap-64 md:pb-160"
  >
    <UiSectionHeading v-reveal>Up next</UiSectionHeading>
    <div v-reveal>
      <CardsProjectCard :project="project" wide />
    </div>
  </section>
</template>
