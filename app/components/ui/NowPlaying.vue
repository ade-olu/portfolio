<script setup lang="ts">
import groove1 from "~/assets/footer/disc-groove-1.svg";
import groove2 from "~/assets/footer/disc-groove-2.svg";
import sheen from "~/assets/footer/disc-sheen.png";
import spindle from "~/assets/footer/disc-spindle.svg";

const {
  state = "loading",
  track,
  cover,
  previewId,
} = defineProps<{
  state?: "loading" | "playing" | "last-played";
  track?: string;
  cover?: string;
  // For /api/preview/<id>; without one the record isn't clickable
  previewId?: string;
}>();

// True while the disc sits out, so the activity line below shifts with our text
const textShifted = defineModel<boolean>("textShifted", { default: false });

// What's on screen; lags the props while a new song swaps in
const shownTrack = ref(track);
const shownCover = ref(cover);
const shownPreviewId = ref(previewId);
// The old cover stays under the new one while it slides in
const leavingCover = ref<string>();

// Song change: disc tucks + text fades (out), new cover slides in (in), disc comes back
const swap = ref<"none" | "out" | "in">("none");
const outMs = 200;
const inMs = 300;
let swapRun = 0;

const preview = useSongPreview();
const canPreview = computed(
  () => state !== "loading" && Boolean(shownPreviewId.value),
);
const previewing = computed(
  () => !!shownPreviewId.value && preview.isPlaying(shownPreviewId.value),
);
// Live or previewing: the disc sits out and spins
const spinning = computed(() => state === "playing" || previewing.value);
const discOut = computed(() => spinning.value && swap.value === "none");
watch(spinning, (out) => (textShifted.value = out), { immediate: true });

const label = computed(() => {
  if (previewing.value) return "Previewing";
  return state === "playing" ? "Listening to" : "Last played";
});

// Ring fills clockwise from the top
const ringOffset = computed(() => 1 - preview.progress.value);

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
  () => [track, cover, previewId] as const,
  async ([nextTrack, nextCover, nextPreviewId]) => {
    // First song, or the cover arrived for the same song: no swap.
    // A refresh that comes without the cover keeps the one showing.
    if (!shownTrack.value || nextTrack === shownTrack.value) {
      if (nextCover && nextCover !== shownCover.value)
        coverFailed.value = false;
      shownTrack.value = nextTrack;
      shownCover.value = nextCover ?? shownCover.value;
      shownPreviewId.value = nextPreviewId ?? shownPreviewId.value;
      return;
    }
    // Stop the old song's preview
    if (previewing.value) preview.pause();
    const run = ++swapRun;
    swap.value = "out";
    await Promise.all([wait(outMs), preload(nextCover)]);
    if (run !== swapRun) return;

    leavingCover.value = showCover.value ? shownCover.value : undefined;
    coverFailed.value = false;
    shownTrack.value = nextTrack;
    shownCover.value = nextCover;
    shownPreviewId.value = nextPreviewId;
    swap.value = "in";
    await wait(inMs);
    if (run !== swapRun) return;

    leavingCover.value = undefined;
    swap.value = "none";
  },
);

function togglePreview() {
  if (shownPreviewId.value) preview.toggle(shownPreviewId.value);
}

const cursor = useCursorLabel(() => ({
  text: previewing.value ? "Pause" : "Play preview",
  surface: "footer",
}));

function onPointerMove(event: PointerEvent) {
  if (canPreview.value) cursor.move(event);
}

// A cut-off title scrolls on hover, on focus and while previewing
const hovered = ref(false);
const focused = ref(false);
// Keyboard focus only; a click also focuses the button
function onFocusIn(event: FocusEvent) {
  focused.value = (event.target as HTMLElement).matches(":focus-visible");
}
const scrollTitle = computed(
  () => hovered.value || focused.value || previewing.value,
);

const title = useTemplateRef("title");
// Comma for screen readers, they read · aloud
const spokenTrack = computed(() => shownTrack.value?.replace(" · ", ", "));

const badgeClass =
  "absolute inset-0 m-auto flex size-[1.25rem] items-center justify-center rounded-full bg-(--neutral-900)/60 text-on-footer backdrop-blur-[12px] transition-opacity duration-300 ease-out";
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
    :class="spinning ? 'gap-40' : 'gap-12'"
    @pointerenter="hovered = true"
    @pointerleave="hovered = false"
    @focusin="onFocusIn"
    @focusout="focused = false"
  >
    <component
      :is="canPreview ? 'button' : 'span'"
      :type="canPreview ? 'button' : undefined"
      class="group relative block size-48 shrink-0 rounded-4"
      :aria-label="
        canPreview ? `Play 30-second preview of ${spokenTrack}` : undefined
      "
      :aria-pressed="canPreview ? previewing : undefined"
      @click="togglePreview"
      @pointermove="onPointerMove"
      @pointerleave="cursor.hide"
    >
      <!-- Disc and ring travel together; a previewable disc peeks out on hover -->
      <span
        class="absolute top-0 size-48 transition-[left] ease-out motion-reduce:transition-none"
        :class="[
          discOut
            ? 'left-[1.875rem]'
            : 'left-0 motion-safe:pointer-fine:group-hover:left-8',
          swap === 'out' ? 'duration-200' : 'duration-400',
        ]"
        aria-hidden="true"
      >
        <span
          class="absolute top-[0.125rem] left-[0.125rem] size-[2.75rem] overflow-hidden rounded-full border border-footer bg-(--neutral-800)"
          :class="{ 'motion-safe:animate-vinyl': discOut }"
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
          <!-- Center label printed with the cover, orange without one -->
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
          <img
            :src="spindle"
            alt=""
            class="absolute inset-0 m-auto size-[9.52%]"
          />
        </span>
        <!-- 30s progress; fades in once a tucked disc is out -->
        <svg
          viewBox="0 0 48 48"
          class="absolute inset-0 size-full -rotate-90 transition-opacity duration-300 ease-out"
          :class="[
            previewing ? 'opacity-100' : 'opacity-0',
            previewing && state !== 'playing' ? 'delay-400' : '',
          ]"
        >
          <circle
            cx="24"
            cy="24"
            r="23"
            fill="none"
            stroke-width="2"
            class="stroke-(--color-border-footer)"
          />
          <circle
            cx="24"
            cy="24"
            r="23"
            fill="none"
            stroke-width="2"
            pathLength="1"
            stroke-dasharray="1"
            :stroke-dashoffset="ringOffset"
            class="stroke-(--color-bg-accent)"
          />
        </svg>
      </span>
      <!-- Orange only without a cover, or it shows at the rounded corners -->
      <span
        class="relative block size-48 overflow-hidden rounded-4 shadow-sleeve"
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
        <template v-if="canPreview">
          <!-- Touch screens can't hover, so they show a play badge -->
          <span
            class="opacity-0"
            :class="[badgeClass, { 'pointer-coarse:opacity-100': !previewing }]"
            aria-hidden="true"
          >
            <UiIcon name="play" :size="10" />
          </span>
          <span
            :class="[badgeClass, previewing ? 'opacity-100' : 'opacity-0']"
            aria-hidden="true"
          >
            <UiIcon name="pause" :size="10" />
          </span>
        </template>
      </span>
    </component>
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
        {{ label }}
      </span>
      <!-- A tap on the title replays one pass -->
      <UiScrollingText
        ref="title"
        :text="shownTrack"
        :active="scrollTitle"
        class="max-w-[17.5rem] text-label-14-semibold text-on-footer"
        @click="title?.scrollOnce()"
      />
    </div>
  </div>
</template>
