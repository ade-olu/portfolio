import type { Ref } from "vue";
import type { MatchLine } from "#shared/types/match";

// The footer Barça line; idle when ESPN is down or slow
export function useMatch(target: Readonly<Ref<HTMLElement | null>>) {
  return useFooterFeed<MatchLine>("/api/match", target, { state: "idle" });
}
