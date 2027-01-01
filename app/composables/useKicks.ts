import type { Ref } from "vue";
import type { KickBatch, KickCounts } from "#shared/types/kicks";

const sendEveryMs = 3000;
// Groups this visit's kicks in my play log; never saved on the device
const playId = crypto.getRandomValues(new Uint32Array(4)).join("-");

// Shared kick and goal counts; kicks show at once and are sent in batches
export function useKicks(target: Readonly<Ref<HTMLElement | null>>) {
  const counts = reactive<KickCounts>({ kicks: 0, goals: 0 });
  const unsent: KickCounts = { kicks: 0, goals: 0 };
  let sendTimer: ReturnType<typeof setTimeout> | undefined;
  // From the first address opened, like ?from=linkedin
  const { query } = useRoute();
  const from = useState("link-tag", () => linkTag(query.from));

  // The numbers never go down, even when the store is behind or unreachable
  function catchUp(totals: KickCounts) {
    counts.kicks = Math.max(counts.kicks, totals.kicks + unsent.kicks);
    counts.goals = Math.max(counts.goals, totals.goals + unsent.goals);
  }

  const totals = useFooterFeed<KickCounts>("/api/kicks", target, {
    kicks: 0,
    goals: 0,
  });
  watch(totals, (latest) => latest && catchUp(latest));

  function takeUnsent(): KickBatch | undefined {
    clearTimeout(sendTimer);
    sendTimer = undefined;
    const batch = { ...unsent, play: playId, from: from.value };
    unsent.kicks = 0;
    unsent.goals = 0;
    return batch.kicks + batch.goals > 0 ? batch : undefined;
  }

  async function send() {
    const body = takeUnsent();
    if (!body) return;
    const latest = await $fetch("/api/kicks", { method: "POST", body }).catch(
      () => null,
    );
    if (latest) catchUp(latest);
  }

  // A beacon still goes out while the page is closing
  function sendBeforeLeaving() {
    const batch = takeUnsent();
    if (!batch) return;
    navigator.sendBeacon(
      "/api/kicks",
      new Blob([JSON.stringify(batch)], { type: "application/json" }),
    );
  }

  function add(count: keyof KickCounts) {
    counts[count]++;
    unsent[count]++;
    sendTimer ??= setTimeout(send, sendEveryMs);
  }

  onMounted(() => addEventListener("pagehide", sendBeforeLeaving));
  onBeforeUnmount(() => {
    removeEventListener("pagehide", sendBeforeLeaving);
    sendBeforeLeaving();
  });

  return {
    counts: readonly(counts),
    addKick: () => add("kicks"),
    addGoal: () => add("goals"),
  };
}
