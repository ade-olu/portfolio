<script setup lang="ts">
import { songs } from "#shared/data/songs";
import { stickers } from "~/data/stickers";

const tips = stickers.filter((sticker) => sticker.tip);
const { play } = useSound();
const preview = useSongPreview();

// The vinyl's note names the song while it plays
const tipLabel = (sticker: Sticker) =>
  sticker.song && preview.isPlaying(sticker.song)
    ? songs[sticker.song].title
    : sticker.tip!.label;

// What screen readers hear for each sticker
function stickerLabel(sticker: Sticker) {
  if (sticker.song) {
    const song = songs[sticker.song];
    return preview.isPlaying(sticker.song)
      ? "Pause the preview"
      : `Play a preview of ${song.title} by ${song.artist}`;
  }
  if (!sticker.tip) return undefined;
  return sticker.href ? sticker.tip.label : sticker.name;
}

// Tab in reading order; z-index keeps the Figma stacking
const tabOrder = [
  "Nigeria flag pin",
  "UMD Terrapins logo",
  "Barça crest",
  "The Palmwine Express vinyl",
  "Ball",
  "Laptop",
];
const tabRank = (sticker: Sticker) => {
  const place = tabOrder.indexOf(sticker.name);
  return place < 0 ? tabOrder.length : place;
};
const ordered = [...stickers].sort((a, b) => tabRank(a) - tabRank(b));
const tipId = (sticker: Sticker) => `sticker-tip-${stickers.indexOf(sticker)}`;

// Figma px as CSS vars
function place(sticker: Sticker) {
  const [dx, dy, dw, dh] = sticker.desktop;
  const [mx, my, mw, mh] = sticker.mobile;
  return {
    "--dx": dx,
    "--dy": dy,
    "--dw": dw,
    "--dh": dh,
    "--mx": mx,
    "--my": my,
    "--mw": mw,
    "--mh": mh,
    "--tilt": `${sticker.tilt}deg`,
    "--z": stickers.indexOf(sticker),
  };
}

function placeTip(sticker: Sticker) {
  const tip = sticker.tip!;
  return {
    "--tdx": tip.desktop[0],
    "--tdy": tip.desktop[1],
    "--tmx": tip.mobile[0],
    "--tmy": tip.mobile[1],
    "--sdx": sticker.desktop[0],
    "--smx": sticker.mobile[0],
  };
}

// One sticker at a time; a tap shows it for 2s
const active = ref<string | null>(null);
let lastPointer = "mouse";
let tapTimer: ReturnType<typeof setTimeout> | undefined;

// Runs to the end even if the pointer leaves mid-sweep
const collage = ref<HTMLElement>();
function shine(sticker: Sticker) {
  if (prefersReducedMotion()) return;
  const light = collage.value?.querySelector<HTMLElement>(
    `[data-copy="${stickers.indexOf(sticker)}"] .shine`,
  );
  if (!light) return;
  const timing = { duration: 600, easing: "ease-out" };
  light.animate(
    [{ opacity: 0 }, { opacity: 1, offset: 0.25 }, { opacity: 0 }],
    timing,
  );
  light.animate([{ translate: "-65% 0" }, { translate: "65% 0" }], {
    ...timing,
    pseudoElement: "::before",
  });
}

function show(sticker: Sticker) {
  clearTimeout(tapTimer);
  if (active.value !== sticker.name) {
    shine(sticker);
    if (sticker.sound) play(sticker.sound);
  }
  active.value = sticker.name;
}

function hide(sticker: Sticker) {
  if (active.value === sticker.name) active.value = null;
}

function onEnter(event: PointerEvent, sticker: Sticker) {
  lastPointer = event.pointerType;
  if (event.pointerType !== "touch") show(sticker);
}

function onLeave(event: PointerEvent, sticker: Sticker) {
  if (event.pointerType !== "touch") hide(sticker);
}

function onDown(event: PointerEvent) {
  lastPointer = event.pointerType;
}

function showForTap(sticker: Sticker) {
  show(sticker);
  tapTimer = setTimeout(() => hide(sticker), 2000);
}

function hideNow() {
  clearTimeout(tapTimer);
  active.value = null;
}

// Keyboard focus only: a tap also focuses, which skipped the 2s timer
function onFocus(event: FocusEvent, sticker: Sticker) {
  if (isKeyboardFocus(event)) show(sticker);
}

function onClick(event: MouseEvent, sticker: Sticker) {
  const isTap = lastPointer === "touch";
  if (sticker.song) {
    const wasPlaying = preview.isPlaying(sticker.song);
    preview.toggle(sticker.song);
    if (isTap) {
      if (wasPlaying) hideNow();
      else showForTap(sticker);
    }
    return;
  }
  if (sticker.href) event.preventDefault();
  // First tap lifts it; a second puts it back, or follows the link
  if (isTap && active.value !== sticker.name) return showForTap(sticker);
  if (isTap && !sticker.href) return hideNow();
  if (sticker.href) navigateTo({ hash: sticker.href });
}

// On touch, a tap anywhere else puts the sticker back
function onPageDown(event: PointerEvent) {
  if (event.pointerType !== "touch" || !active.value) return;
  const tapped = (event.target as Element).closest(".sticker.base");
  if (!tapped || !collage.value?.contains(tapped)) hideNow();
}
onMounted(() => document.addEventListener("pointerdown", onPageDown));

// Keep tooltips 8px inside the screen
const tipEls: (HTMLElement | null)[] = [];
watch([active, preview.playing], async () => {
  await nextTick();
  const tip =
    tipEls[tips.findIndex((sticker) => sticker.name === active.value)];
  if (!tip) return;
  tip.style.removeProperty("--nudge");
  const { left, right } = tip.getBoundingClientRect();
  const furthestRight = document.documentElement.clientWidth - 8;
  const nudge =
    left < 8 ? 8 - left : right > furthestRight ? furthestRight - right : 0;
  if (nudge) tip.style.setProperty("--nudge", `${nudge}px`);
});

onBeforeUnmount(() => {
  clearTimeout(tapTimer);
  document.removeEventListener("pointerdown", onPageDown);
});
</script>

<template>
  <div ref="collage" class="collage">
    <component
      :is="sticker.href ? 'a' : sticker.song ? 'button' : 'div'"
      v-for="sticker in ordered"
      :key="sticker.name"
      class="sticker base"
      :class="{
        'is-active': active === sticker.name,
        'is-link': sticker.href || sticker.song,
      }"
      :style="place(sticker)"
      :href="sticker.href"
      :type="sticker.song ? 'button' : undefined"
      :tabindex="sticker.tip && !sticker.href && !sticker.song ? 0 : undefined"
      :role="sticker.tip && !sticker.href && !sticker.song ? 'img' : undefined"
      :aria-label="stickerLabel(sticker)"
      :aria-pressed="sticker.song ? preview.isPlaying(sticker.song) : undefined"
      :aria-describedby="
        sticker.tip && !sticker.href ? tipId(sticker) : undefined
      "
      @pointerenter="onEnter($event, sticker)"
      @pointerleave="onLeave($event, sticker)"
      @pointerdown="onDown"
      @click="onClick($event, sticker)"
      @focus="onFocus($event, sticker)"
      @blur="hide(sticker)"
    >
      <HomeStickerArt :sticker="sticker" />
    </component>

    <!-- Copies above everything: fade in on hover, fade out as the sticker drops back -->
    <div
      v-for="sticker in stickers"
      :key="sticker.name"
      class="sticker copy"
      :class="{ 'is-active': active === sticker.name }"
      :style="place(sticker)"
      :data-copy="stickers.indexOf(sticker)"
      aria-hidden="true"
    >
      <HomeStickerArt :sticker="sticker" copy />
    </div>

    <div
      v-for="(sticker, index) in tips"
      :ref="(el) => (tipEls[index] = el as HTMLElement | null)"
      :key="sticker.name"
      class="tip"
      :class="sticker.tip!.pointer"
      :style="placeTip(sticker)"
    >
      <UiTooltip
        :id="tipId(sticker)"
        :color="sticker.tip!.color"
        :pointer="sticker.tip!.pointer"
        :open="active === sticker.name"
      >
        {{ tipLabel(sticker) }}
      </UiTooltip>
    </div>
  </div>
</template>

<style scoped>
/* Phone frame below 1024, desktop frame above */
.collage {
  --W: 392;
  --H: 346;
  container-type: inline-size;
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
  /* Grows by width, not scale, so the art redraws sharp */
  --grow: 1;
  width: calc(var(--w) * var(--grow) / var(--W) * 100%);
  aspect-ratio: var(--w) / var(--h);
  translate: -50% -50%;
  rotate: var(--tilt);
  transition:
    translate 560ms var(--ease-settle),
    width 560ms var(--ease-settle),
    opacity var(--fade);
  --ease-lift: cubic-bezier(0.2, 0, 0, 1);
}

.sticker.is-active {
  translate: -50% calc(-50% - 8px);
  --grow: 1.025;
  transition:
    translate 220ms var(--ease-lift),
    width 220ms var(--ease-lift),
    opacity var(--fade);
}

/* The real sticker keeps its place; it hides once its copy is in front */
.base {
  --fade: 120ms ease-out;
  z-index: var(--z);
}

.base.is-active {
  --fade: 0s 150ms;
  opacity: 0;
}

.copy {
  --fade: 320ms ease-out 100ms;
  z-index: 30;
  opacity: 0;
  pointer-events: none;
}

.copy.is-active {
  --fade: 150ms ease-out;
  opacity: 1;
}

.sticker:focus-visible {
  outline: none;
}

.is-link {
  cursor: pointer;
}

.tip {
  --tx: var(--tmx);
  --ty: var(--tmy);
  --sx: var(--smx);
  --pointer-shift: calc(
    (var(--sx) - var(--tx)) / var(--W) * 100cqw - var(--nudge, 0px)
  );
  display: flex;
  position: absolute;
  left: calc(var(--tx) / var(--W) * 100%);
  top: calc(var(--ty) / var(--H) * 100%);
  z-index: 40;
  /* 8px from the sticker, which has lifted 8px */
  --gap: 8px;
  translate: calc(-50% + var(--nudge, 0px)) calc(var(--gap) - 8px);
  pointer-events: none;
}

.tip.down {
  translate: calc(-50% + var(--nudge, 0px)) calc(-100% - var(--gap) - 8px);
}

@media (prefers-reduced-motion: reduce) {
  .sticker {
    transition: none;
  }

  .sticker.is-active {
    translate: -50% -50%;
    --grow: 1;
  }
}

@media (width >= 64rem) {
  .collage {
    --W: 600;
    --H: 768;
    aspect-ratio: 600 / 768;
  }

  /* Whole heights for 448 and 540 wide */
  @media (width >= 70rem) {
    .collage {
      aspect-ratio: 448 / 572;
    }
  }
  @media (width >= 90rem) {
    .collage {
      aspect-ratio: 540 / 692;
    }
  }

  .sticker {
    --x: var(--dx);
    --y: var(--dy);
    --w: var(--dw);
    --h: var(--dh);
  }

  .tip {
    --tx: var(--tdx);
    --ty: var(--tdy);
    --sx: var(--sdx);
  }
}
</style>
