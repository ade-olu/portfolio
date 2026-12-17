<script setup lang="ts">
import type { RouteLocationNormalized } from "vue-router";
import { galleries, isGalleryId } from "~/data/galleries";

definePageMeta({
  validate: (route) => isGalleryId(route.params.gallery),
  // Between galleries only the pieces change
  viewTransition: {
    types: (to: RouteLocationNormalized, from: RouteLocationNormalized) =>
      to.name === from.name ? ["gallery"] : ["page"],
  },
});

const route = useRoute("designs-gallery");
const gallery = computed(() => galleries[route.params.gallery as GalleryId]);

useSeoMeta({
  title: () => `${gallery.value.title} - Oluwatobiloba Adegbaju`,
  description: () => gallery.value.summary,
});
</script>

<template>
  <main>
    <CaseStudyIntro
      class="gallery-intro"
      back="archive"
      :title="gallery.title"
      :summary="gallery.summary"
    >
      <GalleryTabs :current="gallery.id" />
    </CaseStudyIntro>
    <GalleryGrid :gallery="gallery" />
    <GalleryMore :current="gallery.id" />
  </main>
</template>
