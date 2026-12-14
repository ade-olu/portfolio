<script setup lang="ts">
const { project, wide = false } = defineProps<{
  project: Project;
  // Up next spans the full width on desktop
  wide?: boolean;
}>();

const label = useFollowPointer();
</script>

<template>
  <NuxtLink
    :to="project.to"
    class="group flex flex-col gap-24 transition-[scale] duration-120 ease-out motion-safe:active:scale-98"
    @pointermove="label.move"
    @pointerleave="label.hide"
  >
    <div
      class="relative overflow-hidden rounded-16 px-40 pt-40 md:px-64 md:pt-64"
      :class="[project.cover, { 'md:h-[27.5rem]': wide }]"
    >
      <div class="absolute inset-0 cover-shade" />
      <!-- Keeps the Figma proportions at any card width -->
      <div
        class="relative aspect-312/252 md:aspect-480/376"
        :class="{ 'md:aspect-auto md:h-full': wide }"
      >
        <!-- On desktop it runs 16px past the bottom so it can rise on hover -->
        <div
          class="absolute inset-0 transition-transform duration-200 ease-out md:-bottom-16 md:motion-safe:group-hover:-translate-y-16 md:motion-safe:group-focus-visible:-translate-y-16"
          :class="
            project.screen.kind === 'site'
              ? [
                  'overflow-hidden rounded-t-8 shadow-mockup',
                  { 'border border-b-0 border-on-dark': project.screen.edge },
                ]
              : ['phones @container', { 'is-wide': wide }]
          "
        >
          <img
            v-if="project.screen.kind === 'site'"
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
      <div class="flex items-center justify-between gap-16">
        <h3 class="text-heading-24 text-primary">{{ project.title }}</h3>
        <span class="text-label-12-caps text-tertiary">{{ project.year }}</span>
      </div>
      <p class="text-body-16 text-secondary">{{ project.description }}</p>
      <p class="text-label-12-caps text-secondary">{{ project.role }}</p>
    </div>

    <Teleport to="body">
      <UiCursorLabel
        v-show="label.pointer.show"
        class="pointer-events-none fixed top-0 left-0 z-50"
        :style="label.style.value"
        aria-hidden="true"
      >
        {{ project.label }}
      </UiCursorLabel>
    </Teleport>
  </NuxtLink>
</template>

<style scoped>
/* Phone layout from the Figma card compositions (312 phones, 480 desktop) */
.phone {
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

@media (min-width: 48rem) {
  .phone-left,
  .phone-right {
    --w: calc(139 / 480 * 100cqw);
    top: calc(99 / 480 * 100cqw);
  }
  .phone-center {
    --w: calc(184 / 480 * 100cqw);
    left: calc(148 / 480 * 100cqw);
  }

  /* Up next centers the phones, sides a little bigger */
  .is-wide .phone-left,
  .is-wide .phone-right {
    --w: 10rem;
    top: 3.3125rem;
  }
  .is-wide .phone-left {
    left: calc(50% - 16.3125rem);
  }
  .is-wide .phone-right {
    right: calc(50% - 16.3125rem);
  }
  .is-wide .phone-center {
    --w: 11.5rem;
    left: calc(50% - 5.75rem);
  }
}
</style>
