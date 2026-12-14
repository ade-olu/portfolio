<script setup lang="ts">
const { items } = defineProps<{ items: LightboxItem[] }>();

const index = ref<number | null>(null);
const isOpen = computed({
  get: () => index.value !== null,
  set: (value) => {
    if (!value) index.value = null;
  },
});
const item = computed(() =>
  index.value === null ? undefined : items[index.value],
);

const dialog = useTemplateRef<HTMLElement>("dialog");
const stage = useTemplateRef<HTMLElement>("stage");
const image = useTemplateRef<HTMLImageElement>("image");

const { trapTab, setReturnFocus } = useDialog(dialog, isOpen, closeButton);
const zoom = useZoomPan(stage, image);
const label = useFollowPointer();

// On the document, so keys still work after a click on the image moves focus out
watch(isOpen, (open) => {
  if (open) {
    document.addEventListener("keydown", onKeydown);
    window.addEventListener("resize", zoom.reset);
  } else {
    document.removeEventListener("keydown", onKeydown);
    window.removeEventListener("resize", zoom.reset);
  }
});
onBeforeUnmount(() => {
  document.removeEventListener("keydown", onKeydown);
  window.removeEventListener("resize", zoom.reset);
});

// The visible Close button (phones and desktop each have their own spot)
function closeButton() {
  return dialog.value?.querySelector<HTMLElement>("[data-close]");
}

function reduceMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Grows the image out of the thumbnail it opened from
async function flipFrom(origin: HTMLElement) {
  if (reduceMotion()) return;
  await nextTick();
  const img = image.value;
  if (!img) return;
  await img.decode().catch(() => {});
  const from = origin.getBoundingClientRect();
  const to = img.getBoundingClientRect();
  if (!to.width || !to.height) return;
  img.animate(
    [
      {
        transformOrigin: "top left",
        transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`,
      },
      { transformOrigin: "top left", transform: "none" },
    ],
    { duration: 300, easing: "cubic-bezier(0.2, 0, 0, 1)" },
  );
}

function open(at: number, origin?: EventTarget | null) {
  const from = origin instanceof HTMLElement ? origin : null;
  setReturnFocus(from ?? (document.activeElement as HTMLElement | null));
  index.value = at;
  if (from) flipFrom(from);
}

function close() {
  index.value = null;
  zoom.reset();
}

function go(step: number) {
  if (index.value === null) return;
  const next = index.value + step;
  if (next < 0 || next >= items.length) return;
  index.value = next;
  zoom.reset();
  stage.value?.scrollTo({ top: 0 });
  // A button that just got disabled can't keep focus
  nextTick(() => {
    const active = document.activeElement as HTMLButtonElement | null;
    if (!active || active.disabled || active === document.body)
      closeButton()?.focus();
  });
}

const pan: Record<string, [number, number]> = {
  ArrowLeft: [80, 0],
  ArrowRight: [-80, 0],
  ArrowUp: [0, 80],
  ArrowDown: [0, -80],
};

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape") return close();
  if (item.value?.zoom) {
    if (event.key === "+" || event.key === "=") return zoom.zoomIn();
    if (event.key === "-" || event.key === "0") return zoom.zoomOut();
    // While zoomed the arrow keys move around instead of changing items
    const step = pan[event.key];
    if (zoom.zoomed.value && step) {
      event.preventDefault();
      return zoom.panBy(...step);
    }
  }
  if (event.key === "ArrowLeft") return go(-1);
  if (event.key === "ArrowRight") return go(1);
  trapTab(event);
}

// Touch: swipe sideways to move, swipe down to close
let touch: { x: number; y: number; top: number; pinch: boolean } | null = null;

function onTouchStart(event: TouchEvent) {
  const point = event.touches[0];
  if (!point || zoom.zoomed.value) return;
  if (event.touches.length > 1) {
    if (touch) touch.pinch = true;
    return;
  }
  touch = {
    x: point.clientX,
    y: point.clientY,
    top: stage.value?.scrollTop ?? 0,
    pinch: false,
  };
}

function onTouchEnd(event: TouchEvent) {
  const point = event.changedTouches[0];
  if (!touch || touch.pinch || !point || event.touches.length) return;
  if (zoom.zoomed.value) return void (touch = null);
  const dx = point.clientX - touch.x;
  const dy = point.clientY - touch.y;
  if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
  else if (dy > 80 && dy > Math.abs(dx) && touch.top <= 0) close();
  touch = null;
}

defineExpose({ open });
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-200 ease-out"
      leave-active-class="transition-opacity duration-200 ease-out"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <div
        v-if="item"
        ref="dialog"
        role="dialog"
        aria-modal="true"
        :aria-label="item.name"
        class="fixed inset-0 z-60 flex flex-col bg-lightbox backdrop-blur-navbar [--controls:calc(var(--spacing-24)+var(--spacing-48)*2+var(--spacing-16)+var(--spacing-32)+env(safe-area-inset-bottom))]"
      >
        <div
          ref="stage"
          class="relative flex min-h-0 flex-1 flex-col px-24 pb-24 md:px-40 md:pt-96 md:pb-0"
          :class="item.zoom ? 'overflow-hidden' : 'overflow-auto'"
          @click.self="close"
          @touchstart.passive="onTouchStart"
          @touchend.passive="onTouchEnd"
        >
          <!-- Matches the controls so the image sits in the true center -->
          <div
            class="pointer-events-none min-h-[calc(var(--spacing-24)+env(safe-area-inset-top))] shrink basis-[calc(var(--controls)+var(--spacing-24))] md:hidden"
            aria-hidden="true"
          />
          <img
            v-if="item.zoom"
            ref="image"
            :key="item.src"
            :src="item.src"
            :alt="item.alt"
            draggable="false"
            class="m-auto h-auto w-full touch-none rounded-8 select-none md:max-h-full md:w-auto md:max-w-[90vw]"
            :class="[
              {
                'transition-transform duration-300 ease-lift':
                  zoom.animate.value,
              },
              zoom.dragging.value
                ? 'cursor-grabbing'
                : zoom.zoomed.value
                  ? 'cursor-zoom-out'
                  : 'cursor-zoom-in',
            ]"
            :style="zoom.style.value"
            @pointerdown="zoom.onPointerDown"
            @pointermove="
              zoom.onPointerMove($event);
              label.move($event);
            "
            @pointerup="zoom.onPointerUp"
            @pointercancel="zoom.onPointerUp"
            @pointerleave="label.hide"
            @wheel="zoom.onWheel"
          />
          <img
            v-else
            ref="image"
            :key="item.src"
            :src="item.src"
            :alt="item.alt"
            class="m-auto h-auto w-full rounded-8 md:max-h-full md:w-auto md:max-w-[90vw]"
          />
        </div>

        <UiCursorLabel
          v-if="item.zoom && label.pointer.show && !zoom.dragging.value"
          class="pointer-events-none fixed top-0 left-0"
          :style="label.style.value"
          aria-hidden="true"
        >
          {{ zoom.zoomed.value ? "Zoom out" : "Zoom in" }}
        </UiCursorLabel>

        <div
          class="grid grid-cols-[1fr_auto] items-center gap-16 px-24 pt-24 pb-[calc(var(--spacing-32)+env(safe-area-inset-bottom))] md:h-96 md:grid-cols-[1fr_auto_auto] md:gap-8 md:px-40 md:py-0"
        >
          <p class="col-start-1 row-start-1 flex gap-16 text-label-14-medium">
            <span class="text-on-footer">{{ item.name }}</span>
            <span class="text-on-footer-muted" aria-live="polite">
              {{ (index ?? 0) + 1 }} of {{ items.length }}
            </span>
            <span
              v-if="item.zoom && zoom.zoomed.value"
              class="hidden text-on-footer-muted md:inline"
            >
              Drag to move around. Click to zoom out.
            </span>
          </p>
          <div
            class="col-span-2 col-start-1 row-start-2 flex gap-8 *:flex-1 md:col-span-1 md:col-start-2 md:row-start-1 md:*:flex-none"
          >
            <UiLightboxButton :disabled="index === 0" @click="go(-1)">
              Previous
            </UiLightboxButton>
            <UiLightboxButton
              :disabled="index === items.length - 1"
              @click="go(1)"
            >
              Next
            </UiLightboxButton>
          </div>
          <UiLightboxButton
            data-close
            class="col-start-2 row-start-1 md:col-start-3"
            @click="close"
          >
            Close
          </UiLightboxButton>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
