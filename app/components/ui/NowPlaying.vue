<script setup lang="ts">
import groove1 from "~/assets/footer/disc-groove-1.svg";
import groove2 from "~/assets/footer/disc-groove-2.svg";
import discLabel from "~/assets/footer/disc-label.svg";
import sheen from "~/assets/footer/disc-sheen.png";
import spindle from "~/assets/footer/disc-spindle.svg";

const { state = "loading" } = defineProps<{
  state?: "loading" | "playing" | "last-played";
  track?: string;
  cover?: string;
}>();

const discOut = computed(() => state === "playing");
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
      <img
        :src="discLabel"
        alt=""
        class="absolute inset-0 m-auto size-[26.19%]"
      />
      <img :src="spindle" alt="" class="absolute inset-0 m-auto size-[9.52%]" />
    </span>
    <span
      class="relative size-48 shrink-0 overflow-hidden rounded-4 bg-accent shadow-sleeve"
    >
      <img v-if="cover" :src="cover" alt="" class="size-full object-cover" />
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
