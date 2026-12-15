<script setup lang="ts">
const { screen, phone = false } = defineProps<{
  screen: CaseStudyScreen;
  phone?: boolean;
}>();

const root = useTemplateRef<HTMLElement>("root");
const name = computed(() => screen.name ?? screen.alt);
const gallery = useScreenGalleryItem(
  () => ({
    src: screen.full ?? screen.src,
    alt: screen.alt,
    name: name.value,
    phone,
  }),
  root,
);
const label = useCursorLabel(() => ({ text: "View full size" }));

// Grows the lightbox image out of the screen image, not the whole panel
function open() {
  gallery.open(root.value?.querySelector("img") ?? null);
}
</script>

<template>
  <!-- Opens the screen in the page's lightbox; a plain box on pages without one -->
  <button
    v-if="gallery.enabled"
    ref="root"
    type="button"
    class="group block text-left outline-offset-2 outline-(--color-bg-accent) focus-visible:outline-2"
    :aria-label="`View ${name} full size`"
    @click="open"
    @pointermove="label.move"
    @pointerleave="label.hide"
  >
    <slot />
  </button>
  <div v-else ref="root"><slot /></div>
</template>
