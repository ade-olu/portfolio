<script setup lang="ts">
defineProps<{ screen: CaseStudyScreen }>();
</script>

<template>
  <!--
    One phone cut off by the panel bottom. Phones: a 240 phone, 48 from the top (closer to its wide side space than 24), centered in a 440 tall panel.
    From 744px: 24 in from the top and sides, and the 296/440 shape keeps the crop at any width
  -->
  <div
    class="flex h-[27.5rem] justify-center overflow-hidden rounded-16 bg-subtle pt-48 md:block md:aspect-296/440 md:h-auto md:px-24 md:pt-24"
  >
    <!-- The phone is its own container, so its radius always scales with its width (16 on 240) -->
    <div class="@container h-fit w-[15rem] shrink-0 md:w-full">
      <CaseStudyScreenButton
        :screen="screen"
        phone
        class="w-full rounded-[calc(100cqw*16/240)]"
      >
        <UiPhone
          :src="screen.src"
          :alt="screen.alt"
          class="rounded-[calc(100cqw*16/240)] transition-transform duration-300 ease-out motion-safe:pointer-fine:group-hover:scale-103"
        />
      </CaseStudyScreenButton>
    </div>
  </div>
</template>
