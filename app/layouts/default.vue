<script setup lang="ts">
import headingFont from "@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-opsz-normal.woff2?url";

// Headings need it right away
useHead({
  link: [
    {
      rel: "preload",
      as: "font",
      type: "font/woff2",
      href: headingFont,
      crossorigin: "anonymous",
    },
  ],
});

// Every screen on a page opens in one lightbox, in page order
const screensLightbox = useTemplateRef("screensLightbox");
const screens = provideScreenGallery(screensLightbox);
</script>

<template>
  <div class="flex min-h-svh flex-col overflow-x-clip">
    <LayoutNavbar />
    <div class="flex-1">
      <slot />
    </div>
    <LayoutFooter />
    <UiLightbox ref="screensLightbox" :items="screens.items.value" />
  </div>
</template>
