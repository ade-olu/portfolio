<script setup lang="ts">
import { songs } from "#shared/data/songs";
import { stickers } from "~/data/stickers";

const tips = stickers.filter((s) => s.tip);
const { play } = useSound();
const preview = useSongPreview();

// The vinyl's note names the song while it plays
const tipLabel = (s: Sticker) =>
  s.song && preview.isPlaying(s.song) ? songs[s.song].title : s.tip!.label;

// What screen readers hear for each sticker
function stickerLabel(s: Sticker) {
  if (s.song) {
    const song = songs[s.song];
    return preview.isPlaying(s.song)
      ? "Pause the preview"
      : `Play a preview of ${song.title} by ${song.artist}`;
  }
  if (!s.tip) return undefined;
  return s.href ? s.tip.label : s.name;
}

// Tab in reading order; z-index keeps the Figma stacking
const tabOrder = [
  "Nigeria flag pin",
  "UMD Terrapins logo",
  "Barça crest",
  "Mandy & The Jungle vinyl",
  "Ball",
  "Laptop",
];
const rank = (s: Sticker) => {
  const i = tabOrder.indexOf(s.name);
  return i < 0 ? tabOrder.length : i;
};
const ordered = [...stickers].sort((a, b) => rank(a) - rank(b));
const tipId = (s: Sticker) => `sticker-tip-${stickers.indexOf(s)}`;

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
    "--z": stickers.indexOf(s),
  };
}

function placeTip(s: Sticker) {
  const tip = s.tip!;
  return {
    "--tdx": tip.desktop[0],
    "--tdy": tip.desktop[1],
    "--tmx": tip.mobile[0],
    "--tmy": tip.mobile[1],
    "--sdx": s.desktop[0],
    "--smx": s.mobile[0],
  };
}

// One sticker at a time; a tap shows it for 2s
const active = ref<string | null>(null);
let lastPointer = "mouse";
let tapTimer: ReturnType<typeof setTimeout> | undefined;

// Runs to the end even if the pointer leaves mid-sweep
const collage = ref<HTMLElement>();
function shine(s: Sticker) {
  if (prefersReducedMotion()) return;
  const el = collage.value?.querySelector<HTMLElement>(
    `[data-copy="${stickers.indexOf(s)}"] .shine`,
  );
  if (!el) return;
  const timing = { duration: 600, easing: "ease-out" };
  el.animate(
    [{ opacity: 0 }, { opacity: 1, offset: 0.25 }, { opacity: 0 }],
    timing,
  );
  el.animate([{ translate: "-65% 0" }, { translate: "65% 0" }], {
    ...timing,
    pseudoElement: "::before",
  });
}

function show(s: Sticker) {
  clearTimeout(tapTimer);
  if (active.value !== s.name) {
    shine(s);
    if (s.sound) play(s.sound);
  }
  active.value = s.name;
}

function hide(s: Sticker) {
  if (active.value === s.name) active.value = null;
}

function onEnter(e: PointerEvent, s: Sticker) {
  lastPointer = e.pointerType;
  if (e.pointerType !== "touch") show(s);
}

function onLeave(e: PointerEvent, s: Sticker) {
  if (e.pointerType !== "touch") hide(s);
}

function onDown(e: PointerEvent) {
  lastPointer = e.pointerType;
}

function showForTap(s: Sticker) {
  show(s);
  tapTimer = setTimeout(() => hide(s), 2000);
}

function hideNow() {
  clearTimeout(tapTimer);
  active.value = null;
}

// Keyboard focus only: a tap also focuses, which skipped the 2s timer
function onFocus(e: FocusEvent, s: Sticker) {
  if ((e.target as HTMLElement).matches(":focus-visible")) show(s);
}

function onClick(e: MouseEvent, s: Sticker) {
  const isTap = lastPointer === "touch";
  if (s.song) {
    const wasPlaying = preview.isPlaying(s.song);
    preview.toggle(s.song);
    if (isTap) {
      if (wasPlaying) hideNow();
      else showForTap(s);
    }
    return;
  }
  if (s.href) e.preventDefault();
  // First tap lifts it; a second puts it back, or follows the link
  if (isTap && active.value !== s.name) return showForTap(s);
  if (isTap && !s.href) return hideNow();
  if (s.href) navigateTo({ hash: s.href });
}

// On touch, a tap anywhere else puts the sticker back
function onPageDown(e: PointerEvent) {
  if (e.pointerType !== "touch" || !active.value) return;
  const sticker = (e.target as Element).closest(".sticker.base");
  if (!sticker || !collage.value?.contains(sticker)) hideNow();
}
onMounted(() => document.addEventListener("pointerdown", onPageDown));

// Keep tooltips 8px inside the screen
const tipEls: (HTMLElement | null)[] = [];
watch([active, preview.playing], async () => {
  await nextTick();
  const i = tips.findIndex((s) => s.name === active.value);
  const el = tipEls[i];
  if (!el) return;
  el.style.removeProperty("--nudge");
  const r = el.getBoundingClientRect();
  const vw = document.documentElement.clientWidth;
  const nudge =
    r.left < 8 ? 8 - r.left : r.right > vw - 8 ? vw - 8 - r.right : 0;
  if (nudge) el.style.setProperty("--nudge", `${nudge}px`);
});

onBeforeUnmount(() => {
  clearTimeout(tapTimer);
  document.removeEventListener("pointerdown", onPageDown);
});
</script>

<template>
  <div ref="collage" class="collage">
    <component
      :is="s.href ? 'a' : s.song ? 'button' : 'div'"
      v-for="s in ordered"
      :key="s.name"
      class="sticker base"
      :class="{ 'is-active': active === s.name, 'is-link': s.href || s.song }"
      :style="place(s)"
      :href="s.href"
      :type="s.song ? 'button' : undefined"
      :tabindex="s.tip && !s.href && !s.song ? 0 : undefined"
      :role="s.tip && !s.href && !s.song ? 'img' : undefined"
      :aria-label="stickerLabel(s)"
      :aria-pressed="s.song ? preview.isPlaying(s.song) : undefined"
      :aria-describedby="s.tip && !s.href ? tipId(s) : undefined"
      @pointerenter="onEnter($event, s)"
      @pointerleave="onLeave($event, s)"
      @pointerdown="onDown"
      @click="onClick($event, s)"
      @focus="onFocus($event, s)"
      @blur="hide(s)"
    >
      <HomeStickerArt :sticker="s" />
    </component>

    <!-- Copies above everything: fade in on hover, fade out as the sticker drops back -->
    <div
      v-for="s in stickers"
      :key="s.name"
      class="sticker copy"
      :class="{ 'is-active': active === s.name }"
      :style="place(s)"
      :data-copy="stickers.indexOf(s)"
      aria-hidden="true"
    >
      <HomeStickerArt :sticker="s" copy />
    </div>

    <div
      v-for="(s, i) in tips"
      :ref="(el) => (tipEls[i] = el as HTMLElement | null)"
      :key="s.name"
      class="tip"
      :class="s.tip!.pointer"
      :style="placeTip(s)"
    >
      <UiTooltip
        :id="tipId(s)"
        :color="s.tip!.color"
        :pointer="s.tip!.pointer"
        :open="active === s.name"
      >
        {{ tipLabel(s) }}
      </UiTooltip>
    </div>
  </div>
</template>

<style scoped>
/* Phone frame below 1280, desktop frame above */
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
  width: calc(var(--w) / var(--W) * 100%);
  aspect-ratio: var(--w) / var(--h);
  translate: -50% -50%;
  rotate: var(--tilt);
  transition:
    translate 560ms var(--ease-settle),
    scale 560ms var(--ease-settle),
    opacity var(--fade);
  --ease-lift: cubic-bezier(0.2, 0, 0, 1);
  /* Soft spring: dips 2% past its spot, then rests */
  --ease-settle: linear(
    0,
    0.0273,
    0.0956,
    0.1883,
    0.2927,
    0.3997,
    0.503,
    0.5985,
    0.6838,
    0.7578,
    0.8203,
    0.872,
    0.9135,
    0.9461,
    0.9709,
    0.9893,
    1.0022,
    1.0109,
    1.0162,
    1.019,
    1.0199,
    1.0195,
    1.0182,
    1.0164,
    1.0144,
    1.0122,
    1.0102,
    1.0082,
    1.0065,
    1.005,
    1.0037,
    1.0027,
    1
  );
}

.sticker.is-active {
  translate: -50% calc(-50% - 8px);
  scale: 1.025;
  transition:
    translate 220ms var(--ease-lift),
    scale 220ms var(--ease-lift),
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

.sticker > .art {
  transition: filter 400ms ease-out;
}

.sticker.is-active > .art {
  filter: brightness(1.035);
  transition-duration: 180ms;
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
  .sticker,
  .sticker > .art {
    transition: none;
  }

  .sticker.is-active {
    translate: -50% -50%;
    scale: 1;
  }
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

  .tip {
    --tx: var(--tdx);
    --ty: var(--tdy);
    --sx: var(--sdx);
  }
}
</style>
