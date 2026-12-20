import type { ComponentPublicInstance } from "vue";

// Position for a cursor label that follows a mouse (touch never shows it)
export function useFollowPointer(
  label: Readonly<Ref<ComponentPublicInstance | null>>,
) {
  const pointer = reactive({ show: false, x: 0, y: 0 });

  function move(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    pointer.show = true;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  }

  function hide() {
    pointer.show = false;
  }

  const style = computed(() => {
    const el = label.value?.$el as HTMLElement | undefined;
    const { x, y } = labelSpot(
      pointer.x,
      pointer.y,
      el?.offsetWidth ?? 0,
      el?.offsetHeight ?? 0,
    );
    return { translate: `${x}px ${y}px` };
  });

  return { pointer, move, hide, style };
}
