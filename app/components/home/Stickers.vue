<script setup lang="ts">
import crest from "~/assets/hero/barca-crest.svg";
import pinFlag from "~/assets/hero/nigeria-pin-flag.svg";
import pinMask from "~/assets/hero/nigeria-pin-mask.svg";
import pinRing from "~/assets/hero/nigeria-pin-ring.svg";
import sparkle from "~/assets/hero/sparkle.svg";
import { stickers } from "~/data/stickers";

// Figma px as CSS vars
function place(s: Sticker) {
  const [dx, dy, dw, dh] = s.desktop;
  const [mx, my, mw, mh] = s.mobile;
  return {
    "--dx": dx,
    "--dy": dy,
    "--dw": dw,
    "--dh": dh,
    "--mx": mx,
    "--my": my,
    "--mw": mw,
    "--mh": mh,
    "--tilt": `${s.tilt}deg`,
  };
}
</script>

<template>
  <div class="collage">
    <div v-for="s in stickers" :key="s.name" class="sticker" :style="place(s)">
      <div v-if="s.art.kind === 'polaroid'" class="polaroid">
        <img
          :src="s.art.src"
          :alt="s.art.alt"
          width="232"
          height="232"
          class="polaroid-photo"
        />
        <span class="polaroid-caption" aria-hidden="true">that’s me</span>
      </div>

      <template v-else-if="s.art.kind === 'photo'">
        <img
          :src="s.art.src"
          alt=""
          class="photo"
          :class="{ 'dark:hidden': s.art.dark }"
        />
        <img
          v-if="s.art.dark"
          :src="s.art.dark"
          alt=""
          class="photo hidden dark:block"
        />
      </template>

      <div v-else-if="s.art.kind === 'crest'" class="crest">
        <img :src="crest" alt="" />
      </div>

      <div v-else-if="s.art.kind === 'sparkle'" class="sparkle">
        <img :src="sparkle" alt="" />
      </div>

      <div v-else class="pin">
        <img
          :src="pinFlag"
          alt=""
          class="pin-flag"
          :style="{ maskImage: cssUrl(pinMask) }"
        />
        <img :src="pinRing" alt="" class="pin-ring" />
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Phone frame below 1280, desktop frame above */
.collage {
  --W: 392;
  --H: 346;
  position: relative;
  aspect-ratio: 392 / 346;
}

.sticker {
  --x: var(--mx);
  --y: var(--my);
  --w: var(--mw);
  --h: var(--mh);
  position: absolute;
  left: calc(var(--x) / var(--W) * 100%);
  top: calc(var(--y) / var(--H) * 100%);
  width: calc(var(--w) / var(--W) * 100%);
  aspect-ratio: var(--w) / var(--h);
  translate: -50% -50%;
  rotate: var(--tilt);
}

@media (width >= 80rem) {
  .collage {
    --W: 600;
    --H: 768;
    aspect-ratio: 600 / 768;
  }

  .sticker {
    --x: var(--dx);
    --y: var(--dy);
    --w: var(--dw);
    --h: var(--dh);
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

.crest img {
  position: absolute;
  top: calc(6.26% - 0.199 * 87.43%);
  left: calc(6.29% - 0.3173 * 86.82%);
  width: calc(86.82% * 1.6346);
  height: calc(87.43% * 1.6269);
  max-width: none;
}

.sparkle img {
  position: absolute;
  top: calc(8.82% - 0.5357 * 82.36%);
  left: calc(8.82% - 0.8214 * 82.36%);
  width: calc(82.36% * 2.6428);
  height: calc(82.36% * 2.6428);
  max-width: none;
}

.pin-flag {
  position: absolute;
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
