<script setup lang="ts">
const el = ref<HTMLElement>();
const content = computed(() => cursorLabel.source?.());
const width = ref(0);
const snap = ref(true);

const position = { x: 0, y: 0 };
let frame = 0;
let lastTime = 0;
let showing = false;
let hiddenAt = -Infinity;

function place() {
  if (el.value) el.value.style.translate = `${position.x}px ${position.y}px`;
}

function target() {
  const { x, y } = cursorLabel;
  return labelSpot(x, y, width.value + 24, el.value?.offsetHeight ?? 28);
}

function jump() {
  Object.assign(position, target());
  place();
}

function glide() {
  if (frame) return;
  lastTime = performance.now();
  frame = requestAnimationFrame(tick);
}

// Eases toward the pointer, a tenth of the gap per frame like ericsin.com
function tick(now: number) {
  const ease = 1 - Math.pow(0.9, Math.min(now - lastTime, 64) / 16.67);
  lastTime = now;
  const spot = target();
  position.x += (spot.x - position.x) * ease;
  position.y += (spot.y - position.y) * ease;
  place();
  const far =
    Math.abs(spot.x - position.x) > 0.1 || Math.abs(spot.y - position.y) > 0.1;
  frame = far && cursorLabel.show ? requestAnimationFrame(tick) : 0;
}

watch(
  () => [cursorLabel.show, cursorLabel.x, cursorLabel.y] as const,
  ([show]) => {
    const now = performance.now();
    if (!show) {
      if (showing) hiddenAt = now;
      showing = false;
      return;
    }
    // Back after it faded out: start at the pointer, no glide in from the old spot
    const fresh = !showing && now - hiddenAt > 150;
    showing = true;
    if (fresh || prefersReducedMotion()) {
      snap.value = true;
      jump();
      return;
    }
    snap.value = false;
    glide();
  },
);

// A new label can be wide enough to need the other side
watch(width, () => {
  if (!showing) return;
  if (snap.value) jump();
  else glide();
});

const resize = import.meta.client
  ? new ResizeObserver(([entry]) => {
      if (entry) width.value = (entry.target as HTMLElement).offsetWidth;
    })
  : undefined;

function observe(node: unknown) {
  resize?.disconnect();
  if (node instanceof HTMLElement) resize?.observe(node);
}

onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  resize?.disconnect();
});
</script>

<template>
  <div
    ref="el"
    class="pointer-events-none fixed top-0 left-0 z-50 flex"
    :class="{ 'is-on': cursorLabel.show && content, 'is-snap': snap }"
    aria-hidden="true"
  >
    <UiCursorLabel
      v-if="content"
      :surface="content.surface"
      class="pill overflow-hidden"
      :style="{ width: `calc(${width}px + var(--spacing-24))` }"
    >
      <!-- Keyed so a new label fades in while the pill eases to its width -->
      <span
        :key="`${content.logo} ${content.text}`"
        :ref="observe"
        class="text inline-flex shrink-0 items-center gap-8"
      >
        <UiIcon v-if="content.locked" name="lock" />
        <img
          v-if="content.logo"
          :src="content.logo"
          alt=""
          class="size-16 rounded-4"
        />
        {{ content.text }}
      </span>
    </UiCursorLabel>
  </div>
</template>

<style scoped>
/* Fades on the pill, a faded parent would turn its glass off */
.pill {
  opacity: 0;
  transition:
    opacity 150ms ease-out,
    width 250ms cubic-bezier(0.215, 0.61, 0.355, 1);
}
.is-on .pill {
  opacity: 1;
}
.is-snap .pill {
  transition: opacity 150ms ease-out;
}
.text {
  animation: text-in 150ms ease-out;
}

@keyframes text-in {
  from {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pill,
  .is-snap .pill {
    transition: none;
  }
  .text {
    animation: none;
  }
}
</style>
