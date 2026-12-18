import type { Ref } from "vue";
import { songs } from "#shared/data/songs";
import type { Listening } from "#shared/types/listening";

const fallbackAfterMs = 3000;
const refreshMs = 60_000;

// Shown when ListenBrainz is down or slow: the hero's favorite song
const fallback: Listening = {
  state: "last-played",
  title: songs["do-me-nice"].title,
  artist: songs["do-me-nice"].artist,
};

// The footer music line; refreshes every minute while the footer is in view
export function useListening(target: Readonly<Ref<HTMLElement | null>>) {
  const listening = ref<Listening | null>(null);
  const paused = useOffscreenPause(target);
  let fallbackTimer: ReturnType<typeof setTimeout> | undefined;
  let refreshTimer: ReturnType<typeof setInterval> | undefined;
  let lastFetch = 0;

  async function load() {
    lastFetch = Date.now();
    const found = await $fetch<Listening | null>("/api/listening").catch(
      () => null,
    );
    clearTimeout(fallbackTimer);
    // Keep what's showing if a refresh fails
    if (found) listening.value = found;
    else listening.value ??= fallback;
  }

  function startRefresh() {
    clearInterval(refreshTimer);
    if (Date.now() - lastFetch >= refreshMs) void load();
    refreshTimer = setInterval(load, refreshMs);
  }

  onMounted(() => {
    fallbackTimer = setTimeout(
      () => (listening.value ??= fallback),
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

  return readonly(listening);
}
