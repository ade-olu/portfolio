// Position for a cursor label that follows a mouse (touch never shows it)
export function useFollowPointer() {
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

  const style = computed(() => ({
    translate: `${pointer.x + 16}px ${pointer.y + 16}px`,
  }));

  return { pointer, move, hide, style };
}
