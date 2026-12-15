<script setup lang="ts">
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
      <HomeStickerArt :sticker="s" />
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
</style>
