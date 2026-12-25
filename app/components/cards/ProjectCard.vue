<script setup lang="ts">
const { project, wide = false } = defineProps<{
  project: Project;
  // Up next spans the full width on desktop
  wide?: boolean;
}>();

const label = useCursorLabel(() => ({
  text: project.label,
  logo: project.logo,
}));

const appScreen = computed(
  () => project.screen.kind === "site" && project.screen.appScreen,
);

// Every mockup runs 16px past the bottom on desktop; a document page is centered and tall enough to be cut off, 480 wide in Up next
const mockupClass = computed(() => {
  const screen = project.screen;
  if (screen.kind === "document")
    return [
      "inset-x-0 mx-auto w-[70cqw] overflow-hidden rounded-t-screen shadow-screen [--screen-width:70cqw] md:-bottom-16",
      { "md:w-[30rem] md:[--screen-width:30rem]": wide },
    ];
  if (screen.kind === "site")
    return [
      "overflow-hidden rounded-t-screen shadow-screen md:-bottom-16",
      { "border border-b-0 border-on-dark": screen.edge },
    ];
  return ["phones @container md:-bottom-16", { "is-wide": wide }];
});
</script>

<template>
  <NuxtLink
    :to="project.to"
    class="group flex flex-col gap-16 transition-[scale] duration-120 ease-out motion-safe:active:scale-98"
    @pointermove="label.move"
    @pointerleave="label.hide"
  >
    <div
      class="cover relative overflow-hidden rounded-16 px-24 pt-24 md:px-48 md:pt-48"
      :class="[project.cover, { 'md:h-[27.5rem]': wide }]"
    >
      <div
        v-if="project.screen.kind !== 'document'"
        class="absolute inset-0 cover-shade"
      />
      <!-- Keeps the Figma proportions at any card width; app screens get their own 16:10 on phones -->
      <div
        class="@container relative md:aspect-480/376"
        :class="[
          appScreen ? 'aspect-16/10' : 'aspect-312/252',
          { 'md:aspect-auto md:h-full': wide },
        ]"
      >
        <!-- Rises 16px on hover; sites and phones have the room below -->
        <div
          class="mockup absolute inset-0 transition-transform duration-200 ease-out md:motion-safe:group-hover:-translate-y-16 md:motion-safe:group-focus-visible:-translate-y-16"
          :class="mockupClass"
        >
          <img
            v-if="'src' in project.screen"
            :src="project.screen.src"
            alt=""
            loading="lazy"
            decoding="async"
            class="min-h-full w-full object-cover object-left-top"
          />
          <template v-else>
            <UiPhone
              v-for="(src, i) in project.screen.screens"
              :key="src"
              :src="src"
              class="phone absolute"
              :class="['phone-left', 'phone-center', 'phone-right'][i]"
            />
          </template>
        </div>
      </div>
    </div>

    <div class="flex flex-col gap-16">
      <div class="flex flex-col gap-8">
        <div class="flex items-center justify-between gap-16">
          <h3 class="text-heading-20 text-primary">{{ project.title }}</h3>
          <span class="text-label-12-caps text-tertiary">{{
            project.year
          }}</span>
        </div>
        <p class="text-body-16 text-secondary">{{ project.description }}</p>
      </div>
      <p class="text-label-12-caps text-secondary">{{ project.role }}</p>
    </div>
  </NuxtLink>
</template>

<style scoped>
/* Phones: the mockup rises 16px into place as the card scrolls up to the middle */
@supports (animation-timeline: view()) {
  @media (max-width: 46.49rem) and (prefers-reduced-motion: no-preference) {
    .cover {
      view-timeline-name: --card-cover;
    }
    .mockup {
      animation: mockup-rise linear both;
      animation-timeline: --card-cover;
      animation-range: entry 0% cover 50%;
    }
  }
}
/* top/bottom, not translate, so no hairline at the cover edge on Android */
@keyframes mockup-rise {
  from {
    top: var(--spacing-16);
    bottom: calc(var(--spacing-16) * -1);
  }
}

/* Phone layout from the Figma card compositions (312 phones, 480 desktop) */
.phone {
  --phone-width: var(--w);
  width: var(--w);
  /* Same roundness as the case study phones (16 on 240) */
  border-radius: calc(var(--w) * 16 / 240);
}
.phone-left,
.phone-right {
  --w: calc(88 / 312 * 100cqw);
  top: calc(76 / 312 * 100cqw);
}
.phone-left {
  left: 0;
}
.phone-right {
  right: 0;
}
.phone-center {
  --w: calc(124 / 312 * 100cqw);
  top: 0;
  left: calc(94 / 312 * 100cqw);
}

@media (min-width: 46.5rem) {
  .phone-left,
  .phone-right {
    --w: calc(139 / 480 * 100cqw);
    top: calc(99 / 480 * 100cqw);
  }
  .phone-center {
    --w: calc(184 / 480 * 100cqw);
    left: calc(148 / 480 * 100cqw);
  }

  /* Up next centers the phones, sides a little bigger; the wide cover has room, so they sit 24 apart */
  .is-wide .phone-left,
  .is-wide .phone-right {
    --w: 10rem;
    top: 3.3125rem;
  }
  .is-wide .phone-left {
    left: calc(50% - 17.25rem);
  }
  .is-wide .phone-right {
    right: calc(50% - 17.25rem);
  }
  .is-wide .phone-center {
    --w: 11.5rem;
    left: calc(50% - 5.75rem);
  }
}
</style>
