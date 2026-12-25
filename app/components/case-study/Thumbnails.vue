<script setup lang="ts">
export interface Thumbnail extends LightboxItem {
  // Shown whole in its panel (journey maps); otherwise cut off by the panel bottom (personas)
  whole?: boolean;
  // Shown whole on phones only, cut off from 744px
  wholeOnPhones?: boolean;
  // Spans both columns on phones
  wide?: boolean;
  // Shown whole, 24 in on phones too (the LivePerson charts), not 16
  roomy?: boolean;
  // Panel shape, e.g. "aspect-184/232 md:aspect-296/240"
  aspect?: string;
}

const { flow = "column", columns = 3 } = defineProps<{
  items: Thumbnail[];
  // Phone order: "column" puts each persona beside its map, "row" fills two per row
  flow?: "column" | "row";
  // Columns from 744px; two for before/after pairs
  columns?: 2 | 3;
}>();

const desktopColumns = { 2: "md:grid-cols-2", 3: "md:grid-cols-3" };

const lightbox = useTemplateRef("lightbox");
const label = useCursorLabel(() => ({ text: "View full size" }));

// Whole images sit centered with the inset all round; the rest run off the panel bottom
function panelFit(item: Thumbnail) {
  if (item.roomy) return "items-center p-24";
  const inset = "px-16 pt-16 md:px-24 md:pt-24";
  if (item.whole) return `${inset} items-center pb-16 md:pb-24`;
  if (item.wholeOnPhones)
    return `${inset} items-center pb-16 md:items-start md:pb-0`;
  return inset;
}
function imageFit(item: Thumbnail) {
  // At their own ratio, as big as the panel allows
  const fitted = "max-h-full min-w-0 max-w-full rounded-screen";
  if (item.whole) return fitted;
  if (item.wholeOnPhones)
    return `${fitted} md:max-h-none md:w-full md:self-start md:rounded-b-none`;
  return "self-start rounded-t-screen";
}

// Grows the lightbox image out of the thumbnail image, not the whole button
function open(index: number, event: MouseEvent) {
  const button = event.currentTarget as HTMLElement;
  lightbox.value?.open(index, button.querySelector("img"));
}
</script>

<template>
  <!--
    Three (or two) per row from 744px; two columns on phones, filled down each
    column (each persona beside its map) or across each row
  -->
  <ul
    class="grid grid-cols-2 gap-24 md:grid-flow-row md:grid-rows-none md:gap-32"
    :class="[
      desktopColumns[columns],
      { 'grid-flow-col grid-rows-3': flow === 'column' },
    ]"
  >
    <li
      v-for="(item, i) in items"
      :key="item.src"
      :class="{ 'col-span-2 md:col-span-1': item.wide }"
    >
      <button
        type="button"
        class="group flex w-full flex-col gap-8 text-left outline-none"
        :aria-label="`View ${item.name} full size`"
        @click="open(i, $event)"
        @pointermove="label.move"
        @pointerleave="label.hide"
      >
        <span
          class="@container flex w-full justify-center overflow-hidden rounded-16 bg-subtle outline-offset-2 outline-(--color-bg-accent) group-focus-visible:outline-2"
          :class="[item.aspect ?? 'aspect-296/256', panelFit(item)]"
        >
          <img
            :src="item.src"
            alt=""
            loading="lazy"
            decoding="async"
            class="w-full transition-transform duration-300 ease-out motion-safe:pointer-fine:group-hover:scale-103"
            :class="imageFit(item)"
          />
        </span>
        <span class="text-label-14-medium text-primary">{{ item.name }}</span>
      </button>
    </li>
  </ul>
  <UiLightbox ref="lightbox" :items="items" />
</template>
