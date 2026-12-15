<script setup lang="ts">
import { projects } from "~/data/projects";
</script>

<template>
  <section
    id="work"
    class="page-container flex flex-col gap-32 pt-96 md:gap-64 md:pt-160"
  >
    <UiSectionHeading v-reveal>Selected work</UiSectionHeading>
    <!-- Right column sits 160 lower; the bottom padding pays it back -->
    <ul class="grid gap-56 md:grid-cols-2 md:gap-x-64 md:gap-y-96 md:pb-160">
      <li
        v-for="project in projects"
        :key="project.slug"
        class="md:even:translate-y-160"
      >
        <div v-reveal="80">
          <CardsProjectCard :project="project" />
        </div>
      </li>
    </ul>
  </section>
</template>
