import type { Ref } from "vue";
import type { Listening } from "#shared/types/listening";

// Shown when ListenBrainz is down or slow; claims no song
const fallback: Listening = {
  state: "last-played",
  title: "Nothing yet",
  artist: "",
};

// Also keeps the ListenBrainz connection open, new ones are slow
const refreshMs = 10_000;

// The footer music line
export function useListening(target: Readonly<Ref<HTMLElement | null>>) {
  return useFooterFeed("/api/listening", target, fallback, refreshMs);
}
