<script setup lang="ts">
const { row, filter = "all" } = defineProps<{
  row: ProjectRowItem;
  filter?: RowFilter | "all";
}>();

// Phones and tablets show one part: the one matching the picked chip, or the first
const shortCategory = computed(() => {
  const parts = row.category.split(" / ");
  const match = (part: string) => {
    const name = part.toLowerCase();
    return name === filter || name.endsWith(` ${filter}`);
  };
  return parts.find(match) ?? parts[0];
});

const NuxtLink = resolveComponent("NuxtLink");

const tag = computed(() => {
  if (row.locked) return "article";
  return row.external ? "a" : NuxtLink;
});

const attrs = computed(() => {
  if (row.locked) return { tabindex: 0, "aria-disabled": "true" };
  if (row.external) return { href: row.to, target: "_blank", rel: "noopener" };
  return { to: row.to };
});

const label = useCursorLabel(() => ({ text: row.label, locked: row.locked }));
</script>

<template>
  <component
    :is="tag"
    v-bind="attrs"
    class="row flex items-center gap-16 border-b border-default py-16 max-md:press-row md:gap-24 md:p-24 md:transition-colors md:duration-200 md:ease-out md:hover:border-transparent md:focus-visible:rounded-8 md:focus-visible:border-transparent"
    @pointermove="label.move"
    @pointerleave="label.hide"
  >
    <div
      class="thumb relative shrink-0"
      :class="{ 'is-image': row.thumb.kind === 'image' }"
      aria-hidden="true"
    >
      <picture v-if="row.thumb.kind === 'image'" class="block size-full">
        <source media="(min-width: 46.5rem)" :srcset="row.thumb.desktop" />
        <img
          :src="row.thumb.mobile"
          alt=""
          loading="lazy"
          decoding="async"
          class="size-full object-cover"
        />
      </picture>
      <template v-else>
        <img
          v-for="(src, i) in [...row.thumb.images].reverse()"
          :key="src"
          :src="src"
          alt=""
          loading="lazy"
          decoding="async"
          class="card absolute border border-default bg-(--color-gallery-neutral) object-cover shadow-stack"
          :class="`card-${3 - i}`"
        />
      </template>
      <div
        v-if="row.locked"
        class="absolute inset-0 flex items-center justify-center bg-(--neutral-900)/60 text-(--neutral-0)"
      >
        <UiIcon name="lock" class="md:hidden" :size="20" />
        <UiIcon name="lock" class="max-md:hidden" />
      </div>
    </div>

    <!-- Phones stack the meta under the title -->
    <div
      class="flex min-w-0 flex-1 flex-col gap-8 md:flex-row md:items-center md:gap-24"
    >
      <h3 class="text-heading-20 text-primary md:flex-1">{{ row.title }}</h3>
      <div class="flex justify-between gap-16 text-label-12-caps md:contents">
        <span class="text-secondary md:w-[9rem] lg:w-[20rem]">
          <!-- Phones and tablets show one part so it stays on one line -->
          <span class="lg:hidden">{{ shortCategory }}</span>
          <span class="max-lg:hidden">{{ row.category }}</span>
        </span>
        <span class="whitespace-nowrap text-tertiary md:w-80 md:text-right">
          {{ row.year }}
        </span>
      </div>
    </div>
    <span v-if="row.locked" class="sr-only">Still in the works</span>
    <span v-else-if="row.external" class="sr-only">(opens in a new tab)</span>
  </component>
</template>

<style scoped>
.thumb {
  width: 3.5rem;
  height: 3.5rem;
}
.thumb.is-image {
  overflow: hidden;
  border-radius: var(--radius-8);
}

/* Stack cards from the Figma rows (top-left corner, size, tilt) */
.card {
  border-radius: var(--radius-8);
  transition:
    translate 350ms ease-out,
    rotate 350ms ease-out,
    scale 350ms ease-out;
}
.card-3 {
  left: 0.25rem;
  top: 0.375rem;
  width: 2.75rem;
  height: 2.125rem;
  rotate: 8deg;
}
.card-2 {
  left: 0.5625rem;
  top: 0.5625rem;
  width: 2.75rem;
  height: 2.125rem;
  rotate: -7deg;
}
.card-1 {
  left: 0.3125rem;
  top: 1rem;
  width: 2.875rem;
  height: 2.25rem;
}

@media (min-width: 46.5rem) {
  .thumb {
    width: 4rem;
    height: 2.5rem;
  }
  .thumb.is-image {
    border-radius: var(--radius-4);
  }
  .card {
    border-radius: var(--radius-4);
  }
  .card-3 {
    left: 0.4375rem;
    top: 0.1875rem;
    height: 1.75rem;
    rotate: 7deg;
  }
  .card-2 {
    left: 0.875rem;
    top: 0.3125rem;
    height: 1.75rem;
    rotate: -6deg;
  }
  .card-1 {
    left: 0.5625rem;
    top: 0.5625rem;
    height: 1.875rem;
  }
}

/* The row above drops its divider too, so the pill has no line on top
   (descendant, not child: each row sits in a reveal wrapper) */
@media (min-width: 46.5rem) {
  li:has(+ li .row:focus-visible) .row {
    border-color: transparent;
  }
}
@media (min-width: 46.5rem) and (hover: hover) {
  li:has(+ li .row:hover) .row {
    border-color: transparent;
  }
}

/* Mouse users: the thumbnail slides in on hover */
@media (min-width: 46.5rem) and (hover: hover) {
  .thumb {
    width: 0;
    /* Eats 4px of the row padding so hover never changes the height */
    margin-block: -0.25rem;
    margin-right: calc(-1 * var(--spacing-24));
    opacity: 0;
    transition:
      width 200ms ease-out,
      margin 200ms ease-out,
      opacity 200ms ease-out;
  }
  .row:hover .thumb,
  .row:focus-visible .thumb {
    width: 4rem;
    margin-right: 0;
    opacity: 1;
  }

  .row:hover .card,
  .row:focus-visible .card {
    transition-duration: 450ms;
    transition-timing-function: cubic-bezier(0.34, 1.45, 0.64, 1);
  }
  .row:hover .card-3,
  .row:focus-visible .card-3 {
    translate: 0.625rem -0.25rem;
    rotate: 17deg;
  }
  .row:hover .card-2,
  .row:focus-visible .card-2 {
    translate: -0.625rem -0.25rem;
    rotate: -16deg;
  }
  .row:hover .card-1,
  .row:focus-visible .card-1 {
    translate: 0 -0.125rem;
    scale: 1.05;
  }
}

@media (prefers-reduced-motion: reduce) {
  .thumb,
  .card {
    transition: none !important;
  }
  .row:hover .card,
  .row:focus-visible .card {
    translate: none !important;
    scale: none !important;
  }
  .row:hover .card-3,
  .row:focus-visible .card-3 {
    rotate: 7deg !important;
  }
  .row:hover .card-2,
  .row:focus-visible .card-2 {
    rotate: -6deg !important;
  }
}
</style>
