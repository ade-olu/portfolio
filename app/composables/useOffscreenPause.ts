import type { Ref } from "vue";

// True while the element is off screen or the tab is hidden, to pause loops
export function useOffscreenPause(target: Readonly<Ref<HTMLElement | null>>) {
  const offscreen = ref(false);
  const hidden = ref(false);
  let observer: IntersectionObserver | undefined;

  const onVisibility = () => (hidden.value = document.hidden);

  onMounted(() => {
    observer = new IntersectionObserver(([entry]) => {
      offscreen.value = !entry?.isIntersecting;
    });
    if (target.value) observer.observe(target.value);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
  });

  onBeforeUnmount(() => {
    observer?.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
  });

  return computed(() => offscreen.value || hidden.value);
}
