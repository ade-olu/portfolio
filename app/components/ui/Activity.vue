<script setup lang="ts">
const { state = "loading", discOut = false } = defineProps<{
  state?: "loading" | "match";
  label?: string;
  text?: string;
  score?: [number, number];
  // Lines the text up with the now-playing text above
  discOut?: boolean;
}>();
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
    class="flex items-center transition-[gap,padding] duration-400 ease-out motion-reduce:transition-none"
    :class="discOut ? 'gap-24 pl-16' : 'gap-12'"
  >
    <UiActivityIcon :score="score" />
    <div class="flex flex-col">
      <span class="text-label-12-caps text-on-footer-muted">{{ label }}</span>
      <span class="text-label-14-semibold text-on-footer">{{ text }}</span>
    </div>
  </div>
</template>
