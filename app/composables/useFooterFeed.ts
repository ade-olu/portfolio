import type { Ref } from "vue";
import type { NitroFetchRequest } from "nitropack";

const fallbackAfterMs = 3000;
const refreshMs = 60_000;

// A live footer line: loads on mount, refreshes every minute while the footer is in view
export function useFooterFeed<T>(
  url: NitroFetchRequest,
  target: Readonly<Ref<HTMLElement | null>>,
  // Shown when the feed is down or slower than 3s
  fallback: T,
) {
  const line = ref<T>();
  const paused = useOffscreenPause(target);
  let fallbackTimer: ReturnType<typeof setTimeout> | undefined;
  let refreshTimer: ReturnType<typeof setInterval> | undefined;
  let lastFetch = 0;

  async function load() {
    lastFetch = Date.now();
    const found = await $fetch<T | null>(url).catch(() => null);
    clearTimeout(fallbackTimer);
    // Keep what's showing if a refresh fails
    if (found) line.value = found;
    else line.value ??= fallback;
  }

  function startRefresh() {
    clearInterval(refreshTimer);
    if (Date.now() - lastFetch >= refreshMs) void load();
    refreshTimer = setInterval(load, refreshMs);
  }

  onMounted(() => {
    fallbackTimer = setTimeout(
      () => (line.value ??= fallback),
      fallbackAfterMs,
    );
    void load();
    if (!paused.value) startRefresh();
  });

  watch(paused, (isPaused) => {
    if (isPaused) clearInterval(refreshTimer);
    else startRefresh();
  });

  onBeforeUnmount(() => {
    clearTimeout(fallbackTimer);
    clearInterval(refreshTimer);
  });

  return readonly(line);
}
