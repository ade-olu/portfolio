<script setup lang="ts">
// One line that ends in an ellipsis; while active, a line that doesn't fit
// scrolls left on a loop instead (music-app style)
const { text, active = false } = defineProps<{
  text?: string;
  active?: boolean;
}>();

const startDelayMs = 1500;
const pxPerSecond = 30;
const loopPauseMs = 2000;
// Matches the gap-32 between the two copies
const loopGapPx = 32;
// Edge fades and the ease back both take 300ms (matches .fade-edges)
const fadeMs = 300;

const box = useTemplateRef("box");
const track = useTemplateRef("track");
const truncated = ref(false);
// Edge fades on; they grow in first, so the ellipsis never swaps abruptly
const faded = ref(false);
const scrolling = ref(false);
let loop: Animation | undefined;
// Newer start/stop calls win over ones still waiting
let run = 0;

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

function measure() {
  if (box.value && !scrolling.value)
    truncated.value = box.value.scrollWidth > box.value.clientWidth;
}

async function start() {
  if (scrolling.value || !truncated.value || prefersReducedMotion()) return;
  const thisRun = ++run;
  faded.value = true;
  await wait(fadeMs);
  if (thisRun !== run || !active) return;
  scrolling.value = true;
  await nextTick();
  const first = track.value?.firstElementChild as HTMLElement | null;
  if (!track.value || !first || thisRun !== run) return;
  const distance = first.offsetWidth + loopGapPx;
  const scrollMs = (distance / pxPerSecond) * 1000;
  const end = `${-distance}px 0`;
  // Scrolls one copy's width, then holds 2s where the copy looks like the start
  loop = track.value.animate(
    [
      { translate: "0 0" },
      { translate: end, offset: scrollMs / (scrollMs + loopPauseMs) },
      { translate: end },
    ],
    {
      duration: scrollMs + loopPauseMs,
      delay: startDelayMs - fadeMs,
      iterations: Infinity,
    },
  );
}

// Eases to the nearest start instead of snapping back, then the fades shrink
async function stop() {
  ++run;
  if (!scrolling.value) return (faded.value = false);
  const el = track.value;
  const first = el?.firstElementChild as HTMLElement | null;
  const x = el ? parseFloat(getComputedStyle(el).translate) || 0 : 0;
  loop?.cancel();
  loop = undefined;
  if (el && first && x < 0) {
    const distance = first.offsetWidth + loopGapPx;
    const to = -x > distance / 2 ? -distance : 0;
    await el.animate([{ translate: `${x}px 0` }, { translate: `${to}px 0` }], {
      duration: fadeMs,
      easing: "ease-out",
    }).finished;
  }
  // Hovered again while it eased back
  if (active) return restart();
  scrolling.value = false;
  faded.value = false;
}

async function restart() {
  loop?.cancel();
  scrolling.value = false;
  await nextTick();
  void start();
}

watch(
  () => active,
  (isActive) => (isActive ? start() : stop()),
);

// A new song: measure again, and start over if still active
watch(
  () => text,
  async () => {
    ++run;
    loop?.cancel();
    scrolling.value = false;
    faded.value = false;
    await nextTick();
    measure();
    if (active) void start();
  },
);

let resize: ResizeObserver | undefined;
onMounted(() => {
  measure();
  resize = new ResizeObserver(measure);
  if (box.value) resize.observe(box.value);
});
onBeforeUnmount(() => {
  resize?.disconnect();
  loop?.cancel();
});
</script>

<template>
  <span
    ref="box"
    class="fade-edges block overflow-hidden whitespace-nowrap"
    :class="{ faded, 'text-ellipsis': !scrolling }"
  >
    <span v-if="scrolling" ref="track" class="inline-flex gap-32">
      <span>{{ text }}</span>
      <span aria-hidden="true">{{ text }}</span>
    </span>
    <template v-else>{{ text }}</template>
  </span>
</template>

<style scoped>
/* A registered length, so the fade width can transition */
@property --edge-fade {
  syntax: "<length>";
  inherits: false;
  initial-value: 0px;
}

.fade-edges {
  mask-image: linear-gradient(
    to right,
    transparent,
    black var(--edge-fade),
    black calc(100% - var(--edge-fade)),
    transparent
  );
  transition: --edge-fade 300ms ease-out;
}

.fade-edges.faded {
  --edge-fade: var(--spacing-16);
}

@media (prefers-reduced-motion: reduce) {
  .fade-edges {
    transition: none;
  }
}
</style>
