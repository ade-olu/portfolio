<script setup lang="ts">
import groove1 from "~/assets/footer/disc-groove-1.svg";
import groove2 from "~/assets/footer/disc-groove-2.svg";
import sheen from "~/assets/footer/disc-sheen.png";
import spindle from "~/assets/footer/disc-spindle.svg";

const {
  state = "loading",
  track,
  cover,
} = defineProps<{
  state?: "loading" | "playing" | "last-played";
  track?: string;
  cover?: string;
}>();

// What's on screen; lags the props while a new song swaps in
const shownTrack = ref(track);
const shownCover = ref(cover);
// The old cover stays under the new one while it slides in
const leavingCover = ref<string>();

// Song change: disc tucks + text fades (out), new cover slides in (in), disc comes back
const swap = ref<"none" | "out" | "in">("none");
const outMs = 200;
const inMs = 300;
let swapRun = 0;

const discOut = computed(() => state === "playing" && swap.value === "none");

// A cover that fails to load leaves the orange sleeve
const coverFailed = ref(false);
const showCover = computed(
  () => Boolean(shownCover.value) && !coverFailed.value,
);

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

// Waits for the new cover so it never slides in blank (gives up after 1.5s)
function preload(src?: string) {
  if (!src) return Promise.resolve();
  const img = new Image();
  img.src = src;
  return Promise.race([img.decode().catch(() => {}), wait(1500)]);
}

watch(
  () => [track, cover] as const,
  async ([nextTrack, nextCover]) => {
    // First song, or the cover arrived for the same song: no swap
    if (!shownTrack.value || nextTrack === shownTrack.value) {
      if (nextCover !== shownCover.value) coverFailed.value = false;
      shownTrack.value = nextTrack;
      shownCover.value = nextCover;
      return;
    }
    const run = ++swapRun;
    swap.value = "out";
    await Promise.all([wait(outMs), preload(nextCover)]);
    if (run !== swapRun) return;

    leavingCover.value = showCover.value ? shownCover.value : undefined;
    coverFailed.value = false;
    shownTrack.value = nextTrack;
    shownCover.value = nextCover;
    swap.value = "in";
    await wait(inMs);
    if (run !== swapRun) return;

    leavingCover.value = undefined;
    swap.value = "none";
  },
);
</script>

<template>
  <div
    v-if="state === 'loading'"
    class="flex items-center gap-12"
    aria-busy="true"
  >
    <UiSkeleton shape="block" surface="footer" />
    <div class="flex flex-col">
      <span class="flex h-16 items-center">
        <UiSkeleton surface="footer" class="w-80" />
      </span>
      <span class="flex h-24 items-center">
        <UiSkeleton surface="footer" />
      </span>
    </div>
  </div>

  <div
    v-else
    class="relative flex items-center transition-[gap] duration-400 ease-out motion-reduce:transition-none"
    :class="state === 'playing' ? 'gap-40' : 'gap-12'"
  >
    <!-- Tucks faster for a song change, so it is in before the new cover -->
    <span
      class="absolute top-[0.125rem] size-[2.75rem] overflow-hidden rounded-full border border-footer bg-(--neutral-800) transition-[left] ease-out motion-reduce:transition-none"
      :class="[
        discOut ? 'left-32' : 'left-[0.125rem]',
        swap === 'out' ? 'duration-200' : 'duration-400',
        { 'motion-safe:animate-vinyl': discOut },
      ]"
      aria-hidden="true"
    >
      <img
        :src="groove1"
        alt=""
        class="absolute inset-0 m-auto size-[80.95%]"
      />
      <img
        :src="groove2"
        alt=""
        class="absolute inset-0 m-auto size-[52.38%]"
      />
      <img
        :src="sheen"
        alt=""
        class="absolute inset-0 m-auto size-[104.76%] max-w-none"
      />
      <!-- Centre label printed with the cover, orange without one -->
      <span
        class="absolute inset-0 m-auto size-[38.1%] overflow-hidden rounded-full"
        :class="{ 'bg-accent': !showCover }"
      >
        <img
          v-if="showCover"
          :src="shownCover"
          alt=""
          class="size-full object-cover"
        />
      </span>
      <img :src="spindle" alt="" class="absolute inset-0 m-auto size-[9.52%]" />
    </span>
    <!-- Orange only without a cover, or it shows at the rounded corners -->
    <span
      class="relative size-48 shrink-0 overflow-hidden rounded-4 shadow-sleeve"
      :class="{ 'bg-accent': !showCover && !leavingCover }"
    >
      <img
        v-if="leavingCover"
        :src="leavingCover"
        alt=""
        class="absolute inset-0 size-full object-cover"
      />
      <img
        v-if="showCover"
        :key="shownCover"
        :src="shownCover"
        alt=""
        class="relative size-full object-cover"
        :class="{
          'motion-safe:animate-cover-in motion-reduce:animate-fade-in':
            swap === 'in',
        }"
        @error="coverFailed = true"
      />
    </span>
    <!-- Fades out and up, the new song rises back in -->
    <div
      :key="shownTrack"
      class="flex min-w-0 flex-col transition-[opacity,translate] ease-out motion-reduce:translate-none"
      :class="[
        swap === 'out' ? '-translate-y-4 opacity-0 duration-200' : '',
        swap === 'in'
          ? 'motion-safe:animate-song-in motion-reduce:animate-fade-in'
          : '',
      ]"
    >
      <span class="text-label-12-caps text-on-footer-muted">
        {{ state === "playing" ? "Listening to" : "Last played" }}
      </span>
      <span
        class="max-w-[17.5rem] truncate text-label-14-semibold text-on-footer"
      >
        {{ shownTrack }}
      </span>
    </div>
  </div>
</template>
