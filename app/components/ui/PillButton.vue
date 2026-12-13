<template>
  <!-- Small outlined pill on the dark footer, like Back to top; the label rolls on hover like the nav links -->
  <button
    type="button"
    class="group rounded-full border border-footer px-12 py-4 text-label-12-caps text-on-footer transition-colors duration-150 ease-out hover:border-current hover:text-accent"
  >
    <span class="flex h-16 items-start overflow-hidden">
      <span
        class="flex flex-col transition-transform duration-300 ease-roll motion-safe:group-hover:-translate-y-1/2 motion-safe:group-focus-visible:-translate-y-1/2"
      >
        <span class="flex h-16 items-center"><slot /></span>
        <span class="flex h-16 items-center" aria-hidden="true"><slot /></span>
      </span>
    </span>
  </button>
</template>
