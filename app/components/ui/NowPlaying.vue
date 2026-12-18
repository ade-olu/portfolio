<script setup lang="ts">
import groove1 from "~/assets/footer/disc-groove-1.svg";
import groove2 from "~/assets/footer/disc-groove-2.svg";
import sheen from "~/assets/footer/disc-sheen.png";
import spindle from "~/assets/footer/disc-spindle.svg";

const { state = "loading", cover } = defineProps<{
  state?: "loading" | "playing" | "last-played";
  track?: string;
  cover?: string;
}>();

const discOut = computed(() => state === "playing");

// A cover that fails to load leaves the orange sleeve
const coverFailed = ref(false);
watch(
  () => cover,
  () => (coverFailed.value = false),
);
const showCover = computed(() => Boolean(cover) && !coverFailed.value);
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
    :class="discOut ? 'gap-40' : 'gap-12'"
  >
    <span
      class="absolute top-[0.125rem] size-[2.75rem] overflow-hidden rounded-full border border-footer bg-(--neutral-800) transition-[left] duration-400 ease-out motion-reduce:transition-none"
      :class="[
        discOut ? 'left-32' : 'left-[0.125rem]',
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
          :src="cover"
          alt=""
          class="size-full object-cover"
        />
      </span>
      <img :src="spindle" alt="" class="absolute inset-0 m-auto size-[9.52%]" />
    </span>
    <!-- Orange only without a cover, or it shows at the rounded corners -->
    <span
      class="relative size-48 shrink-0 overflow-hidden rounded-4 shadow-sleeve"
      :class="{ 'bg-accent': !showCover }"
    >
      <img
        v-if="showCover"
        :src="cover"
        alt=""
        class="size-full object-cover"
        @error="coverFailed = true"
      />
    </span>
    <div class="flex min-w-0 flex-col">
      <span class="text-label-12-caps text-on-footer-muted">
        {{ state === "playing" ? "Listening to" : "Last played" }}
      </span>
      <span
        class="max-w-[17.5rem] truncate text-label-14-semibold text-on-footer"
      >
        {{ track }}
      </span>
    </div>
  </div>
</template>
