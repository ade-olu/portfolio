<script setup lang="ts">
import { projects } from "~/data/projects";
</script>

<template>
  <section
    id="work"
    class="page-container flex flex-col gap-24 pt-80 md:gap-48 md:pt-120"
  >
    <UiSectionHeading v-reveal>Selected work</UiSectionHeading>
    <!-- Right column sits 120 lower; the bottom padding pays it back -->
    <ul class="grid gap-48 md:grid-cols-2 md:gap-x-64 md:gap-y-80 md:pb-120">
      <li
        v-for="project in projects"
        :key="project.slug"
        class="md:even:translate-y-120"
      >
        <div v-reveal="80">
          <CardsProjectCard :project="project" />
        </div>
      </li>
    </ul>
  </section>
</template>
