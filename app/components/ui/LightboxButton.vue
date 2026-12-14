<template>
  <button
    type="button"
    class="flex h-48 press items-center justify-center rounded-full bg-lightbox-button px-24 text-label-14-semibold text-on-footer enabled:hover:bg-lightbox-button-hover disabled:bg-lightbox-button-disabled disabled:text-on-footer-dim md:h-40"
  >
    <slot />
  </button>
</template>
