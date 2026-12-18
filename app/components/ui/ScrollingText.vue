<script setup lang="ts">
// One line; a line that doesn't fit fades out at the right edge and, while
// active, scrolls left on a loop (music-app style). Touch screens can't hover,
// so there it scrolls once the first time it is fully on screen.
const { text, active = false } = defineProps<{
  text?: string;
  active?: boolean;
}>();

const startDelayMs = 1500;
const pxPerSecond = 35;
const loopPauseMs = 2000;
// Matches the gap-48 between the two copies
const loopGapPx = 48;
const settleMs = 300;

const box = useTemplateRef("box");
const first = useTemplateRef("first");
const truncated = ref(false);
const scrolling = ref(false);
// One copy's width plus the gap: the copy sits here like the start
const loopDistance = ref(0);
let loop: Animation | undefined;

function measure() {
  if (!box.value || !first.value || scrolling.value) return;
  truncated.value = first.value.offsetWidth > box.value.clientWidth;
  loopDistance.value = first.value.offsetWidth + loopGapPx;
}

// How far the line has moved, from --scroll-x on the box
function scrollX() {
  if (!box.value) return 0;
  return (
    parseFloat(getComputedStyle(box.value).getPropertyValue("--scroll-x")) || 0
  );
}

// Infinite loops hold 2s between passes; a single pass just ends
function run(iterations: number, delay: number) {
  if (scrolling.value || !truncated.value || prefersReducedMotion()) return;
  if (!box.value) return;
  scrolling.value = true;
  const end = `${-loopDistance.value}px`;
  const scrollMs = (loopDistance.value / pxPerSecond) * 1000;
  const holdMs = iterations === Infinity ? loopPauseMs : 0;
  const total = scrollMs + holdMs;
  // One steady speed for a copy's width; at the end the copy looks like the start
  loop = box.value.animate(
    [
      { "--scroll-x": "0px" },
      { "--scroll-x": end, offset: scrollMs / total },
      { "--scroll-x": end },
    ],
    { duration: total, delay, iterations },
  );
  if (iterations === Infinity) return;
  const pass = loop;
  pass.finished
    .then(() => {
      if (loop !== pass) return;
      pass.cancel();
      loop = undefined;
      scrolling.value = false;
      // A preview started during the pass
      if (active) start();
    })
    .catch(() => {});
}

const start = () => run(Infinity, startDelayMs);

// One pass, e.g. on a tap; does nothing while already scrolling
function scrollOnce(delay = 0) {
  run(1, delay);
}

defineExpose({ scrollOnce });

// Eases to the nearest start instead of snapping back
async function stop() {
  if (!scrolling.value) return;
  const x = scrollX();
  loop?.cancel();
  loop = undefined;
  if (box.value && x < 0) {
    const to = -x > loopDistance.value / 2 ? -loopDistance.value : 0;
    await box.value.animate(
      [{ "--scroll-x": `${x}px` }, { "--scroll-x": `${to}px` }],
      { duration: settleMs, easing: "ease-out" },
    ).finished;
  }
  scrolling.value = false;
  // Hovered again while it eased back
  if (active) start();
}

watch(
  () => active,
  (isActive) => (isActive ? start() : stop()),
);

// A new song: measure again, and start over if still active
watch(
  () => text,
  async () => {
    loop?.cancel();
    scrolling.value = false;
    await nextTick();
    measure();
    if (active) start();
  },
);

let resize: ResizeObserver | undefined;
let inView: IntersectionObserver | undefined;
onMounted(() => {
  measure();
  resize = new ResizeObserver(measure);
  if (box.value) resize.observe(box.value);
  if (!matchMedia("(hover: none)").matches || !box.value) return;
  inView = new IntersectionObserver(
    ([entry]) => {
      if (!entry?.isIntersecting) return;
      inView?.disconnect();
      scrollOnce(startDelayMs);
    },
    { threshold: 1 },
  );
  inView.observe(box.value);
});
onBeforeUnmount(() => {
  resize?.disconnect();
  inView?.disconnect();
  loop?.cancel();
});
</script>

<template>
  <span
    ref="box"
    class="block overflow-hidden whitespace-nowrap"
    :class="{ 'fade-edges': truncated }"
    :style="{ '--loop-distance': `${loopDistance}px` }"
  >
    <span class="scroll-track inline-flex gap-48">
      <span ref="first">{{ text }}</span>
      <span v-if="truncated" aria-hidden="true">{{ text }}</span>
    </span>
  </span>
</template>

<style scoped>
/* A registered length, so the scroll can animate and the fade can follow it */
@property --scroll-x {
  syntax: "<length>";
  inherits: true;
  initial-value: 0px;
}

.scroll-track {
  translate: var(--scroll-x) 0;
}

/* Right edge always fades on a cut-off line. The left fade grows with how far
   the first letter has gone (up to 16px) and shrinks as the copy arrives. */
.fade-edges {
  --fade-left: clamp(
    0px,
    min(-1 * var(--scroll-x), var(--scroll-x) + var(--loop-distance)),
    var(--spacing-16)
  );
  mask-image: linear-gradient(
    to right,
    transparent,
    black var(--fade-left),
    black calc(100% - var(--spacing-16)),
    transparent
  );
}
</style>
