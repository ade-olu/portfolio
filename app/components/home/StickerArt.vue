<script setup lang="ts">
import crest from "~/assets/hero/barca-crest.svg";
import pinFlag from "~/assets/hero/nigeria-pin-flag.svg";
import pinMask from "~/assets/hero/nigeria-pin-mask.svg";
import pinRing from "~/assets/hero/nigeria-pin-ring.svg";
import sparkle from "~/assets/hero/sparkle.svg";

// Copies leave out the alt text and carry the shine
const { sticker, copy = false } = defineProps<{
  sticker: Sticker;
  copy?: boolean;
}>();

const art = computed(() => sticker.art);

const shineMask = computed(() => {
  const a = art.value;
  if (a.kind === "photo") return { maskImage: cssUrl(a.src) };
  if (a.kind === "crest") return { maskImage: cssUrl(crest) };
  if (a.kind === "sparkle") return { maskImage: cssUrl(sparkle) };
  return {};
});
</script>

<template>
  <div class="art">
    <div v-if="art.kind === 'polaroid'" class="polaroid">
      <img
        :src="art.src"
        :alt="copy ? '' : art.alt"
        width="232"
        height="232"
        class="polaroid-photo"
      />
      <span class="polaroid-caption" aria-hidden="true">that’s me</span>
      <span v-if="copy" class="shine" />
    </div>

    <template v-else-if="art.kind === 'photo'">
      <img
        :src="art.src"
        alt=""
        class="photo"
        :class="{ 'dark:hidden': art.dark }"
      />
      <img
        v-if="art.dark"
        :src="art.dark"
        alt=""
        class="photo hidden dark:block"
      />
      <span v-if="copy" class="shine" :style="shineMask" />
    </template>

    <div v-else-if="art.kind === 'crest'" class="crest">
      <img :src="crest" alt="" />
      <span v-if="copy" class="shine" :style="shineMask" />
    </div>

    <div v-else-if="art.kind === 'sparkle'" class="sparkle">
      <img :src="sparkle" alt="" />
      <span v-if="copy" class="shine" :style="shineMask" />
    </div>

    <div v-else class="pin">
      <img
        :src="pinFlag"
        alt=""
        class="pin-flag"
        :style="{ maskImage: cssUrl(pinMask) }"
      />
      <img :src="pinRing" alt="" class="pin-ring" />
      <span v-if="copy" class="shine pin-flag" />
    </div>
  </div>
</template>

<style scoped>
.art {
  position: relative;
  height: 100%;
}

/* One diagonal sweep per hover, masked to the sticker */
.shine {
  position: absolute;
  inset: 0;
  overflow: hidden;
  opacity: 0;
  pointer-events: none;
  mask-size: contain;
  mask-position: center;
  mask-repeat: no-repeat;
}

.shine::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    112deg,
    transparent 35%,
    rgb(255 255 255 / 0.62) 50%,
    transparent 65%
  );
  translate: -65% 0;
}

@media (prefers-reduced-motion: reduce) {
  .shine {
    display: none;
  }
}

.photo {
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: var(--filter-mockup);
}

/* Scales with the card */
.polaroid {
  container-type: inline-size;
  position: relative;
  overflow: hidden;
  height: 100%;
  border-radius: var(--radius-4);
  background: var(--neutral-0);
  box-shadow: var(--shadow-mockup);
}

.polaroid-photo {
  position: absolute;
  top: calc(16 / 264 * 100cqw);
  left: calc(16 / 264 * 100cqw);
  width: calc(232 / 264 * 100cqw);
  height: auto;
  background: var(--neutral-200);
}

.polaroid-caption {
  position: absolute;
  top: calc(256 / 264 * 100cqw);
  left: calc(24 / 264 * 100cqw);
  font-family: var(--font-family-handwriting);
  font-size: calc(32 / 264 * 100cqw);
  line-height: 1.25;
  color: var(--neutral-900);
  white-space: nowrap;
}

/* Size=Mobile */
@media (width < 80rem) {
  .polaroid-photo {
    top: calc(8 / 160 * 100cqw);
    left: calc(8 / 160 * 100cqw);
    width: calc(144 / 160 * 100cqw);
  }

  .polaroid-caption {
    top: calc(156 / 160 * 100cqw);
    left: calc(16 / 160 * 100cqw);
    font-size: calc(20 / 160 * 100cqw);
    line-height: 1.2;
  }
}

/* SVGs include the edge and shadow */
.crest,
.sparkle,
.pin {
  position: relative;
  height: 100%;
}

.crest > * {
  position: absolute;
  top: calc(6.26% - 0.199 * 87.43%);
  left: calc(6.29% - 0.3173 * 86.82%);
  width: calc(86.82% * 1.6346);
  height: calc(87.43% * 1.6269);
  max-width: none;
}

.sparkle > * {
  position: absolute;
  top: calc(8.82% - 0.5357 * 82.36%);
  left: calc(8.82% - 0.8214 * 82.36%);
  width: calc(82.36% * 2.6428);
  height: calc(82.36% * 2.6428);
  max-width: none;
}

.pin-flag {
  position: absolute;
  border-radius: 50%;
  top: 10.23%;
  left: 10.23%;
  width: 79.54%;
  height: 79.54%;
  mask-size: 100% 100%;
  mask-repeat: no-repeat;
}

.pin-ring {
  position: absolute;
  top: calc(10.23% - 0.0071 * 79.54%);
  left: calc(10.23% - 0.0071 * 79.54%);
  width: calc(79.54% * 1.0142);
  height: calc(79.54% * 1.0142);
  max-width: none;
}
</style>
