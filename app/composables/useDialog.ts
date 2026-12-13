import type { Ref } from "vue";

// Shared by the menu sheet and the lightbox: scroll lock, Tab trap, focus back on close
export function useDialog(
  container: Readonly<Ref<HTMLElement | null>>,
  open: Ref<boolean>,
  focusFirst: () => HTMLElement | null | undefined,
) {
  let returnFocus: HTMLElement | null = null;

  watch(open, async (isOpen) => {
    document.documentElement.style.overflow = isOpen ? "hidden" : "";
    if (isOpen) {
      returnFocus ??= document.activeElement as HTMLElement | null;
      await nextTick();
      focusFirst()?.focus();
    } else {
      returnFocus?.focus();
      returnFocus = null;
    }
  });

  onBeforeUnmount(() => {
    document.documentElement.style.overflow = "";
  });

  function trapTab(event: KeyboardEvent) {
    if (event.key !== "Tab" || !container.value) return;
    const items = [
      ...container.value.querySelectorAll<HTMLElement>(
        "a[href], button:not(:disabled)",
      ),
    ].filter((item) => item.offsetParent !== null);
    const first = items[0];
    const last = items.at(-1);
    const current = document.activeElement;
    if (!container.value.contains(current)) {
      event.preventDefault();
      (event.shiftKey ? last : first)?.focus();
    } else if (
      event.shiftKey &&
      (current === first || current === container.value)
    ) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && current === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  // Lets a caller say where focus goes back to, e.g. the thumbnail that opened it
  function setReturnFocus(element: HTMLElement | null) {
    returnFocus = element;
  }

  return { trapTab, setReturnFocus };
}
