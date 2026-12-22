export interface CursorLabelContent {
  text: string;
  locked?: boolean;
  logo?: string;
  surface?: "page" | "footer";
}

// One label for the whole site, so it glides from card to card instead of popping
const state = reactive({
  show: false,
  x: 0,
  y: 0,
  source: null as null | (() => CursorLabelContent),
});

export const cursorLabel = readonly(state);

export function useCursorLabel(content: () => CursorLabelContent) {
  function move(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    state.source = content;
    state.x = event.clientX;
    state.y = event.clientY;
    state.show = true;
  }

  function hide() {
    if (state.source === content) state.show = false;
  }

  // Clicking a card swaps the page before pointerleave fires
  onBeforeUnmount(hide);

  return { move, hide };
}
