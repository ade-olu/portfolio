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

// iOS Safari only applies :active once a touch listener exists
onMounted(() =>
  document.addEventListener("touchstart", () => {}, { passive: true }),
);

// Every screen on a page opens in one lightbox, in page order
const screensLightbox = useTemplateRef("screensLightbox");
const screens = provideScreenGallery(screensLightbox);

const content = useTemplateRef("content");
function skipToContent() {
  content.value?.focus({ preventScroll: true });
  scrollToTop();
}
</script>

<template>
  <div class="flex min-h-svh flex-col overflow-x-clip">
    <!-- Only shows when tabbed to -->
    <a
      href="#content"
      class="fixed top-16 left-16 z-50 rounded-full bg-inverse px-24 py-12 text-label-14-semibold text-inverse not-focus:sr-only"
      @click.prevent="skipToContent"
    >
      Skip to content
    </a>
    <LayoutNavbar />
    <div id="content" ref="content" tabindex="-1" class="flex-1">
      <slot />
    </div>
    <LayoutFooter />
    <UiLightbox ref="screensLightbox" :items="screens.items.value" />
    <UiCursorLayer />
  </div>
</template>
