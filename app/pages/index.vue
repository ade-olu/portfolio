<script setup lang="ts">
import { jobTitle, siteName } from "#shared/data/site";
import { navLinks, socialLinks } from "~/data/links";

usePageSeo({
  description:
    "Product designer and web developer based in Maryland, USA, taking ideas from a blank canvas to websites and apps that feel intuitive.",
  image: "home",
});

// Tells search engines whose site this is
useHead({
  script: [
    {
      type: "application/ld+json",
      innerHTML: {
        "@context": "https://schema.org",
        "@type": "Person",
        name: siteName,
        alternateName: "Tobi Adegbaju",
        jobTitle,
        url: useRuntimeConfig().public.siteUrl,
        sameAs: socialLinks.map((link) => link.href),
      },
    },
  ],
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
