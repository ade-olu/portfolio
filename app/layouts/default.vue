<script setup lang="ts">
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
