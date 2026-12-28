import type { Ref } from "vue";

// Zoom and pan an image inside its stage with transforms: click, drag, wheel, pinch and keys
export function useZoomPan(
  stage: Readonly<Ref<HTMLElement | null>>,
  image: Readonly<Ref<HTMLImageElement | null>>,
  // Image pixels per screen pixel at real size, e.g. 2 for a 2x phone capture
  pixelRatio: () => number = () => 1,
) {
  const scale = ref(1);
  const x = ref(0);
  const y = ref(0);
  const animate = ref(false);
  const dragging = ref(false);
  const zoomed = computed(() => scale.value > 1.01);

  // Click and + zoom until the image fills the stage width, capped at its real size; at least 2x
  function clickScale() {
    const img = image.value;
    const box = stage.value;
    if (!img?.naturalWidth || !img.offsetWidth || !box) return 2;
    const style = getComputedStyle(box);
    const room =
      box.clientWidth -
      parseFloat(style.paddingLeft) -
      parseFloat(style.paddingRight);
    const fill = room / img.offsetWidth;
    const real = img.naturalWidth / pixelRatio() / img.offsetWidth;
    return Math.min(maxScale(), Math.max(2, Math.min(fill, real)));
  }

  // Up to the image's own pixels, and at least 2x so every image can zoom
  function maxScale() {
    const img = image.value;
    if (!img?.naturalWidth || !img.offsetWidth) return 2;
    return Math.max(2, img.naturalWidth / img.offsetWidth);
  }

  // Keeps the image covering the stage, or centered when it is smaller
  function keepInStage() {
    const img = image.value;
    const box = stage.value?.getBoundingClientRect();
    if (!img || !box) return;
    const left = img.offsetLeft;
    const top = img.offsetTop;
    const width = img.offsetWidth * scale.value;
    const height = img.offsetHeight * scale.value;
    const fit = (
      size: number,
      stageSize: number,
      offset: number,
      value: number,
    ) =>
      size > stageSize
        ? Math.min(-offset, Math.max(stageSize - size - offset, value))
        : (stageSize - size) / 2 - offset;
    x.value = fit(width, box.width, left, x.value);
    y.value = fit(height, box.height, top, y.value);
  }

  // Zooms so the point under (clientX, clientY) stays put
  function zoomAt(clientX: number, clientY: number, next: number) {
    const img = image.value;
    const box = stage.value?.getBoundingClientRect();
    if (!img || !box) return;
    const target = clamp(next, 1, maxScale());
    if (target === 1) return reset();
    const px = clientX - box.left - img.offsetLeft;
    const py = clientY - box.top - img.offsetTop;
    x.value = px - ((px - x.value) / scale.value) * target;
    y.value = py - ((py - y.value) / scale.value) * target;
    scale.value = target;
    keepInStage();
  }

  function zoomCenter(next: number) {
    const box = stage.value?.getBoundingClientRect();
    if (box) zoomAt(box.left + box.width / 2, box.top + box.height / 2, next);
  }

  function reset() {
    scale.value = 1;
    x.value = 0;
    y.value = 0;
  }

  function panBy(dx: number, dy: number) {
    x.value += dx;
    y.value += dy;
    keepInStage();
  }

  function smoothly(change: () => void) {
    animate.value = !prefersReducedMotion();
    change();
    setTimeout(() => (animate.value = false), 300);
  }

  // Pointers: a click toggles zoom (mouse), one finger or the mouse drags, two fingers pinch
  const pointers = new Map<number, { x: number; y: number }>();
  let moved = 0;
  let pinchStart = { distance: 0, scale: 1 };

  function distance() {
    const [a, b] = [...pointers.values()];
    return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
  }
  function midpoint() {
    const [a, b] = [...pointers.values()];
    return a && b ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } : a!;
  }

  function onPointerDown(event: PointerEvent) {
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    moved = 0;
    if (pointers.size === 2)
      pinchStart = { distance: distance(), scale: scale.value };
  }

  function onPointerMove(event: PointerEvent) {
    const last = pointers.get(event.pointerId);
    if (!last) return;
    const before = midpoint();
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const after = midpoint();
    moved +=
      Math.abs(event.clientX - last.x) + Math.abs(event.clientY - last.y);
    if (pointers.size === 2 && pinchStart.distance) {
      zoomAt(
        after.x,
        after.y,
        (pinchStart.scale * distance()) / pinchStart.distance,
      );
    }
    if (zoomed.value && moved > 4) {
      dragging.value = true;
      panBy(after.x - before.x, after.y - before.y);
    }
  }

  function onPointerUp(event: PointerEvent) {
    const wasClick = moved <= 4 && pointers.size === 1;
    pointers.delete(event.pointerId);
    dragging.value = false;
    if (wasClick && event.pointerType === "mouse") {
      smoothly(() =>
        zoomed.value
          ? reset()
          : zoomAt(event.clientX, event.clientY, clickScale()),
      );
    }
  }

  function onWheel(event: WheelEvent) {
    if (!zoomed.value) return;
    event.preventDefault();
    panBy(-event.deltaX, -event.deltaY);
  }

  const style = computed(() => ({
    transform: `translate(${x.value}px, ${y.value}px) scale(${scale.value})`,
    transformOrigin: "0 0",
  }));

  return {
    zoomed,
    animate,
    dragging,
    style,
    reset,
    panBy,
    zoomIn: () => smoothly(() => zoomCenter(clickScale())),
    zoomOut: () => smoothly(reset),
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onWheel,
  };
}
