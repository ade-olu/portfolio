<script setup lang="ts">
import { navLinks } from "~/data/links";

useSeoMeta({
  description: "Product designer and web developer based in Maryland, USA.",
});

// The navbar highlights the section in the middle of the screen
const sections = navLinks.map((link) => link.id);
const { jumpTo } = useActiveSection(
  sections,
  useHomeSection(),
  "-50% 0px -50% 0px",
);

// Runs for a repeat click on the same link too
const stopWatching = useRouter().afterEach((to) => {
  const section = sections.find((id) => to.hash === `#${id}`);
  if (to.path === "/" && section) jumpTo(section);
});
onBeforeUnmount(stopWatching);
</script>

<template>
  <main>
    <HomeHero />
    <HomeCapabilities />
    <HomeSelectedWork />
    <HomeMoreProjects />
    <HomeAbout />
  </main>
</template>
