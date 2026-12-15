<script setup lang="ts">
export interface Thumbnail extends LightboxItem {
  // Shown whole in its panel (journey maps); otherwise cut off by the panel bottom (personas)
  whole?: boolean;
}

defineProps<{ items: Thumbnail[] }>();

const lightbox = useTemplateRef("lightbox");
const label = useCursorLabel(() => ({ text: "View full size" }));

// Grows the lightbox image out of the thumbnail image, not the whole button
function open(index: number, event: MouseEvent) {
  const button = event.currentTarget as HTMLElement;
  lightbox.value?.open(index, button.querySelector("img"));
}
</script>

<template>
  <!--
    Three per row from 768px (personas, then journey maps);
    two columns on phones, personas on the left and their maps beside them
  -->
  <ul
    class="grid grid-flow-col grid-cols-2 grid-rows-3 gap-24 md:grid-flow-row md:grid-cols-3 md:grid-rows-none md:gap-32"
  >
    <li v-for="(item, i) in items" :key="item.src">
      <button
        type="button"
        class="group flex w-full flex-col gap-8 text-left outline-none"
        :aria-label="`View ${item.name} full size`"
        @click="open(i, $event)"
        @pointermove="label.move"
        @pointerleave="label.hide"
      >
        <span
          class="@container flex aspect-296/256 w-full justify-center overflow-hidden rounded-16 bg-subtle px-16 pt-16 outline-offset-2 outline-(--color-bg-accent) group-focus-visible:outline-2 md:px-24 md:pt-24"
          :class="{ 'items-center pb-16 md:pb-24': item.whole }"
        >
          <img
            :src="item.src"
            alt=""
            loading="lazy"
            decoding="async"
            class="w-full transition-transform duration-300 ease-out motion-safe:pointer-fine:group-hover:scale-103"
            :class="
              item.whole
                ? 'aspect-248/208 rounded-screen object-cover'
                : 'self-start rounded-t-screen'
            "
          />
        </span>
        <span class="text-label-14-medium text-primary">{{ item.name }}</span>
      </button>
    </li>
  </ul>
  <UiLightbox ref="lightbox" :items="items" />
</template>
