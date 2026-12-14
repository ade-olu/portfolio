<template>
  <!-- Small outlined pill on the dark footer, like Back to top -->
  <button
    type="button"
    class="group press rounded-full border border-footer px-12 py-4 text-label-12-caps text-on-footer hover:border-current hover:text-accent"
  >
    <UiRollingText><slot /></UiRollingText>
  </button>
</template>
