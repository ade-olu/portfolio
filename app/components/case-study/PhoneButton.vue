<script setup lang="ts">
const { eager = false } = defineProps<{
  screen: CaseStudyScreen;
  // Both passed to UiPhone
  aspect?: string;
  eager?: boolean;
}>();
</script>

<template>
  <!-- A phone that opens full size; the parent is its container, so the corners scale with it (16 on 240) -->
  <CaseStudyScreenButton
    :screen="screen"
    phone
    class="w-full rounded-[calc(100cqw*16/240)]"
  >
    <UiPhone
      :src="screen.src"
      :alt="screen.alt"
      :aspect="aspect"
      :eager="eager"
      class="hover-zoom rounded-[calc(100cqw*16/240)]"
    />
  </CaseStudyScreenButton>
</template>
