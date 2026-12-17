<script setup lang="ts">
import { galleries, isGalleryId } from "~/data/galleries";

definePageMeta({
  validate: (route) => isGalleryId(route.params.gallery),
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
    <CaseStudyIntro :title="gallery.title" :summary="gallery.summary">
      <GalleryTabs :current="gallery.id" />
    </CaseStudyIntro>
    <GalleryGrid :gallery="gallery" />
  </main>
</template>
