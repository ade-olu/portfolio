<template>
  <!-- The arrow flies out and a new one follows; the parent needs .group -->
  <span
    class="relative block size-16 shrink-0 overflow-hidden motion-reduce:group-hover:text-accent"
    aria-hidden="true"
  >
    <UiIcon
      name="arrow-up-right"
      class="transition-transform duration-300 ease-roll motion-safe:group-hover:translate-x-full motion-safe:group-hover:-translate-y-full motion-safe:group-focus-visible:translate-x-full motion-safe:group-focus-visible:-translate-y-full"
    />
    <UiIcon
      name="arrow-up-right"
      class="absolute inset-0 -translate-x-full translate-y-full transition-transform duration-300 ease-roll motion-safe:group-hover:translate-0 motion-safe:group-focus-visible:translate-0"
    />
  </span>
</template>
