<script setup lang="ts">
const el = ref<HTMLElement>();
const content = computed(() => cursorLabel.source?.());
const width = ref(0);
const snap = ref(true);

const cur = { x: 0, y: 0 };
let raf = 0;
let last = 0;
let showing = false;
let hiddenAt = -Infinity;
let still: MediaQueryList | undefined;

function place() {
  if (el.value) el.value.style.translate = `${cur.x + 16}px ${cur.y + 16}px`;
}

// Eases toward the pointer, a tenth of the gap per frame like ericsin.com
function tick(now: number) {
  const k = 1 - Math.pow(0.9, Math.min(now - last, 64) / 16.67);
  last = now;
  cur.x += (cursorLabel.x - cur.x) * k;
  cur.y += (cursorLabel.y - cur.y) * k;
  place();
  const far =
    Math.abs(cursorLabel.x - cur.x) > 0.1 ||
    Math.abs(cursorLabel.y - cur.y) > 0.1;
  raf = far && cursorLabel.show ? requestAnimationFrame(tick) : 0;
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
    if (fresh || still?.matches) {
      snap.value = true;
      cur.x = cursorLabel.x;
      cur.y = cursorLabel.y;
      place();
      return;
    }
    snap.value = false;
    if (!raf) {
      last = now;
      raf = requestAnimationFrame(tick);
    }
  },
);

const ro = import.meta.client
  ? new ResizeObserver(([entry]) => {
      if (entry) width.value = (entry.target as HTMLElement).offsetWidth;
    })
  : undefined;

function observe(node: unknown) {
  ro?.disconnect();
  if (node instanceof HTMLElement) ro?.observe(node);
}

onMounted(() => {
  still = matchMedia("(prefers-reduced-motion: reduce)");
});

onBeforeUnmount(() => {
  cancelAnimationFrame(raf);
  ro?.disconnect();
});
</script>

<template>
  <div
    ref="el"
    class="layer pointer-events-none fixed top-0 left-0 z-50"
    :class="{ 'is-on': cursorLabel.show && content, 'is-snap': snap }"
    aria-hidden="true"
  >
    <UiCursorLabel
      v-if="content"
      :surface="content.surface"
      class="pill overflow-hidden"
      :style="{ width: `calc(${width}px + var(--spacing-32))` }"
    >
      <!-- Keyed so a new label fades in while the pill eases to its width -->
      <span
        :key="content.text"
        :ref="observe"
        class="text inline-flex items-center gap-8"
      >
        <UiIcon v-if="content.locked" name="lock" />
        {{ content.text }}
      </span>
    </UiCursorLabel>
  </div>
</template>

<style scoped>
.layer {
  opacity: 0;
  transition: opacity 150ms ease-out;
}
.layer.is-on {
  opacity: 1;
}
.pill {
  transition:
    width 250ms cubic-bezier(0.215, 0.61, 0.355, 1),
    background-color 200ms ease-out;
}
.is-snap .pill {
  transition: none;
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
  .layer,
  .pill {
    transition: none;
  }
  .text {
    animation: none;
  }
}
</style>
