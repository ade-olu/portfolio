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
const screens = useTemplateRef<HTMLElement>("screens");

const { trapTab, setReturnFocus } = useDialog(dialog, isOpen, closeButton);
// Phone screens are 2x captures, so they stop zooming at their real phone size
const zoom = useZoomPan(stage, image, () => (item.value?.phone ? 2 : 1));
const label = useFollowPointer(useTemplateRef("zoom-label"));

// The fitted image width, so its corners follow the screen or phone corner rule
const fitWidth = ref(0);
function measure() {
  fitWidth.value = image.value?.offsetWidth ?? 0;
}
function onResize() {
  zoom.reset();
  measure();
}
const imageStyle = computed(() => ({
  ...zoom.style.value,
  "--screen-width": `${fitWidth.value}px`,
}));

// On the document, so keys still work after a click on the image moves focus out
watch(isOpen, (open) => {
  if (open) {
    document.addEventListener("keydown", onKeydown);
    window.addEventListener("resize", onResize);
  } else {
    document.removeEventListener("keydown", onKeydown);
    window.removeEventListener("resize", onResize);
  }
});
onBeforeUnmount(() => {
  document.removeEventListener("keydown", onKeydown);
  window.removeEventListener("resize", onResize);
});

// The visible Close button (phones and desktop each have their own spot)
function closeButton() {
  return dialog.value?.querySelector<HTMLElement>("[data-close]");
}

// Grows the image out of the thumbnail it opened from
async function flipFrom(origin: HTMLElement) {
  if (prefersReducedMotion()) return;
  await nextTick();
  const img = image.value ?? screens.value;
  if (!img) return;
  if (img instanceof HTMLImageElement) await img.decode().catch(() => {});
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
  if (item.value?.screens) {
    if (event.key === "ArrowLeft") return go(-1);
    if (event.key === "ArrowRight") return go(1);
    return trapTab(event);
  }
  if (event.key === "+" || event.key === "=") return zoom.zoomIn();
  if (event.key === "-" || event.key === "0") return zoom.zoomOut();
  // While zoomed the arrow keys move around instead of changing items
  const step = pan[event.key];
  if (zoom.zoomed.value && step) {
    event.preventDefault();
    return zoom.panBy(...step);
  }
  if (event.key === "ArrowLeft") return go(-1);
  if (event.key === "ArrowRight") return go(1);
  trapTab(event);
}

// Touch: swipe sideways to move, swipe down to close
let touch: { x: number; y: number; pinch: boolean; screens: boolean } | null =
  null;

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
    pinch: false,
    // Sideways swipes on the phone screens scroll them instead
    screens: !!(event.target as Element).closest("[data-screens]"),
  };
}

function onTouchEnd(event: TouchEvent) {
  const point = event.changedTouches[0];
  if (!touch || touch.pinch || !point || event.touches.length) return;
  if (zoom.zoomed.value) return void (touch = null);
  const dx = point.clientX - touch.x;
  const dy = point.clientY - touch.y;
  const sideways = Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy);
  if (sideways && !touch.screens) go(dx < 0 ? 1 : -1);
  else if (dy > 80 && dy > Math.abs(dx)) close();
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
          class="relative flex min-h-0 flex-1 flex-col overflow-hidden px-24 pb-24 md:px-40 md:pt-96 md:pb-0"
          @click.self="close"
          @touchstart.passive="onTouchStart"
          @touchend.passive="onTouchEnd"
        >
          <!-- Matches the controls so the image sits in the true center -->
          <div
            class="pointer-events-none min-h-[calc(var(--spacing-24)+env(safe-area-inset-top))] shrink basis-[calc(var(--controls)+var(--spacing-24))] md:hidden"
            aria-hidden="true"
          />
          <div
            v-if="item.screens"
            ref="screens"
            :key="item.src"
            data-screens
            class="-mx-24 my-auto flex h-[min(37.875rem,100%)] w-[calc(100%+var(--spacing-48))] shrink-0 snap-x snap-mandatory scroll-px-24 [scrollbar-width:none] gap-16 overflow-x-auto px-24 md:mx-auto md:h-full md:w-auto md:max-w-full md:px-0"
          >
            <div
              v-for="screen in item.screens"
              :key="screen.src"
              class="@container aspect-430/932 h-full shrink-0 snap-start"
            >
              <img
                :src="screen.src"
                :alt="screen.alt"
                draggable="false"
                class="size-full rounded-[calc(100cqw*16/240)] object-cover select-none"
              />
            </div>
          </div>
          <img
            v-else
            ref="image"
            :key="item.src"
            :src="item.src"
            :alt="item.alt"
            draggable="false"
            class="m-auto h-auto max-h-full w-auto max-w-full shrink-0 touch-none select-none md:max-w-[90vw]"
            :class="[
              item.phone
                ? 'rounded-[calc(var(--screen-width)*16/240)]'
                : 'rounded-screen',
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
            :style="imageStyle"
            @load="measure"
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
        </div>

        <UiCursorLabel
          v-if="label.pointer.show && !zoom.dragging.value"
          ref="zoom-label"
          class="pointer-events-none fixed top-0 left-0"
          :style="label.style.value"
          aria-hidden="true"
        >
          {{ zoom.zoomed.value ? "Zoom out" : "Zoom in" }}
        </UiCursorLabel>

        <div
          class="grid grid-cols-[1fr_auto] items-center gap-16 px-24 pt-24 pb-[calc(var(--spacing-32)+env(safe-area-inset-bottom))] md:h-96 md:grid-cols-[1fr_auto_auto] md:gap-8 md:px-40 md:py-0"
        >
          <p
            class="col-start-1 row-start-1 flex min-w-0 items-center gap-16 text-label-14-medium"
          >
            <span class="min-w-0 text-on-footer">{{ item.name }}</span>
            <span class="shrink-0 text-on-footer-muted" aria-live="polite">
              {{ (index ?? 0) + 1 }} of {{ items.length }}
            </span>
            <span
              v-if="zoom.zoomed.value && !item.screens"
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
