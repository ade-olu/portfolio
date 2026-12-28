<script setup lang="ts">
import { findProject } from "~/data/projects";

const { slug } = defineProps<{ slug: ProjectSlug }>();
const project = computed(() => findProject(slug));
</script>

<template>
  <section
    aria-label="Up next"
    class="page-container flex flex-col gap-24 pb-80 md:gap-48 md:pb-120"
  >
    <UiSectionHeading v-reveal>Up next</UiSectionHeading>
    <div v-reveal>
      <CardsProjectCard :project="project" wide />
    </div>
  </section>
</template>
