<script setup lang="ts">
import type { CSSProperties } from "vue";

const { gallery } = defineProps<{ gallery: Gallery }>();

const lightbox = useTemplateRef("lightbox");
const label = useCursorLabel(() => ({ text: "View full size" }));
const onPhone = useMediaQuery("(max-width: 46.49rem)");

const phoneOrder = computed(() =>
  gallery.pieces
    .map((piece, index) => ({ piece, order: piece.phoneOrder ?? index }))
    .sort((a, b) => a.order - b.order)
    .map(({ piece }) => piece),
);

// Each tile's share of its row width, so every tile in a row has the same height
function rowShares(
  pieces: GalleryPiece[],
  rows: number[],
  aspect: (piece: GalleryPiece) => number,
) {
  const shares = new Map<GalleryPiece, { share: number; gaps: number }>();
  let start = 0;
  for (const count of rows) {
    const row = pieces.slice(start, start + count);
    const total = row.reduce((sum, piece) => sum + aspect(piece), 0);
    for (const piece of row)
      shares.set(piece, { share: aspect(piece) / total, gaps: count - 1 });
    start += count;
  }
  return shares;
}

const desktopShares = computed(() =>
  rowShares(gallery.pieces, gallery.rows, (piece) => piece.aspect),
);
const phoneShares = computed(() =>
  rowShares(
    phoneOrder.value,
    gallery.phoneRows,
    (piece) => piece.phoneAspect ?? piece.aspect,
  ),
);

function tileStyle(piece: GalleryPiece): CSSProperties {
  const desktop = desktopShares.value.get(piece);
  const phone = phoneShares.value.get(piece);
  return {
    "--aspect": piece.aspect,
    "--share": desktop?.share ?? 1,
    "--gaps": desktop?.gaps ?? 0,
    "--phone-aspect": piece.phoneAspect ?? piece.aspect,
    "--phone-share": phone?.share ?? 1,
    "--phone-gaps": phone?.gaps ?? 0,
    "--phone-order": phoneOrder.value.indexOf(piece),
  };
}

// In the order the visitor sees them, so Previous and Next follow the page
const ordered = computed(() =>
  onPhone.value ? phoneOrder.value : gallery.pieces,
);
const items = computed<LightboxItem[]>(() =>
  ordered.value.map((piece) => ({
    src: piece.full ?? piece.src,
    alt: piece.alt,
    name: piece.name,
    phone: piece.panel?.fit === "phone",
    screens: piece.screens,
  })),
);

const zoom =
  "transition-transform duration-300 ease-out motion-safe:pointer-fine:group-hover:scale-103";

function screensOf(piece: GalleryPiece) {
  return piece.screens ?? [{ src: piece.src, alt: piece.alt }];
}

// Grows the lightbox image out of the tile's image (or its phones)
function open(piece: GalleryPiece, event: MouseEvent) {
  const button = event.currentTarget as HTMLElement;
  const origin = piece.screens
    ? button.querySelector("[data-phones]")
    : button.querySelector("img");
  lightbox.value?.open(ordered.value.indexOf(piece), origin);
}
</script>

<template>
  <!-- Justified rows: one height per row, widths from each tile's shape -->
  <ul class="page-container flex flex-wrap gap-16 pb-80 md:pb-120">
    <li
      v-for="piece in gallery.pieces"
      :key="piece.src"
      v-reveal="80"
      class="tile"
      :style="tileStyle(piece)"
    >
      <button
        type="button"
        class="group block size-full overflow-hidden rounded-16 outline-offset-2 outline-(--color-bg-accent) focus-visible:outline-2"
        :aria-label="`${piece.alt}. View full size`"
        @click="open(piece, $event)"
        @pointermove="label.move"
        @pointerleave="label.hide"
      >
        <img
          v-if="!piece.panel"
          :src="piece.src"
          alt=""
          loading="lazy"
          decoding="async"
          class="size-full object-cover"
          :class="zoom"
        />
        <span
          v-else-if="piece.panel.fit === 'phone'"
          data-phones
          class="flex size-full justify-center gap-16 py-32 lg:gap-48 lg:py-40"
          :class="piece.panel.color"
        >
          <span
            v-for="(screen, index) in screensOf(piece)"
            :key="screen.src"
            class="@container aspect-430/932 h-full"
            :class="{ 'hidden md:block': index > 1 }"
          >
            <UiPhone
              :src="screen.src"
              class="size-full rounded-[calc(100cqw*16/240)]"
              :class="zoom"
            />
          </span>
        </span>
        <span
          v-else
          class="@container flex size-full flex-col px-24 pt-24 lg:px-40 lg:pt-40"
          :class="[
            piece.panel.color,
            { 'justify-center pb-24 lg:pb-40': piece.panel.fit === 'whole' },
          ]"
        >
          <img
            :src="piece.src"
            alt=""
            loading="lazy"
            decoding="async"
            class="w-full shadow-screen"
            :class="[
              zoom,
              piece.panel.fit === 'whole'
                ? 'rounded-screen'
                : 'min-h-0 grow rounded-t-screen object-cover object-top',
            ]"
          />
        </span>
      </button>
    </li>
  </ul>
  <UiLightbox ref="lightbox" :items="items" />
</template>

<style scoped>
/* The 0.01px keeps rounding from pushing the last tile onto the next row */
.tile {
  order: var(--phone-order);
  aspect-ratio: var(--phone-aspect);
  width: calc(
    (100% - var(--phone-gaps) * var(--spacing-16)) * var(--phone-share) - 0.01px
  );
}

@media (min-width: 46.5rem) {
  .tile {
    order: 0;
    aspect-ratio: var(--aspect);
    width: calc(
      (100% - var(--gaps) * var(--spacing-16)) * var(--share) - 0.01px
    );
  }
}
</style>
