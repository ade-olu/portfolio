<script setup lang="ts">
const {
  state = "loading",
  idle = "working",
  discOut = false,
} = defineProps<{
  state?: "loading" | "idle" | "match";
  idle?: IdleActivity;
  // Match: "Watching" + the fixture line
  label?: string;
  text?: string;
  score?: [number, number];
  // Lines the text up with the now-playing text above
  discOut?: boolean;
}>();

const idleText: Record<IdleActivity, string> = {
  working: "Working",
  asleep: "Sleeping",
  movie: "Watching a movie",
  anime: "Watching anime",
  gaming: "Gaming",
};

// A new activity swaps the whole line; a match's minute and score update in place
const activityKey = computed(() => (state === "idle" ? `idle-${idle}` : state));
</script>

<template>
  <!-- Old icon sinks away, the new one springs up and its text rises in after it -->
  <Transition
    name="activity"
    mode="out-in"
    :duration="{ enter: 560, leave: 200 }"
  >
    <div
      v-if="state === 'loading'"
      key="loading"
      class="flex items-center gap-12"
      aria-busy="true"
    >
      <UiSkeleton shape="block" surface="footer" class="icon max-md:size-40" />
      <div class="lines flex flex-col">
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
      :key="activityKey"
      class="flex items-center transition-[gap,padding] duration-400 ease-out motion-reduce:transition-none"
      :class="discOut ? 'gap-24 pl-8 md:pl-16' : 'gap-12'"
    >
      <UiActivityIcon
        :state="state === 'match' ? 'match' : idle"
        :score="score"
        class="icon"
      />
      <div class="lines flex flex-col">
        <span class="text-label-12-caps text-on-footer-muted">
          {{ state === "match" ? label : "Probably" }}
        </span>
        <span class="text-label-14-semibold text-on-footer">
          {{ state === "match" ? text : idleText[idle] }}
        </span>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .activity-leave-active .icon {
    animation: icon-out 200ms ease-in both;
  }
  .activity-leave-active .lines {
    animation: lines-out 200ms ease-in both;
  }
  .activity-enter-active .icon {
    animation: icon-in 560ms var(--ease-settle) both;
  }
  .activity-enter-active .lines {
    animation: var(--animate-song-in);
    animation-delay: 80ms;
  }
}

/* Reduced motion: a plain crossfade */
@media (prefers-reduced-motion: reduce) {
  .activity-leave-active {
    transition: opacity 150ms ease-out;
  }
  .activity-leave-to {
    opacity: 0;
  }
  .activity-enter-active {
    animation: var(--animate-fade-in);
  }
}

@keyframes icon-out {
  to {
    opacity: 0;
    translate: 0 6px;
    scale: 0.9;
  }
}

@keyframes lines-out {
  to {
    opacity: 0;
    translate: 0 -4px;
  }
}

@keyframes icon-in {
  from {
    opacity: 0;
    translate: 0 8px;
    scale: 0.88;
  }
}
</style>
