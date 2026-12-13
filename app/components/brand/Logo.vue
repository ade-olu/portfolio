<script setup lang="ts">
import logo from "~/assets/svg/logo.svg?raw";

const { size = 40 } = defineProps<{ size?: number }>();
</script>

<template>
  <!-- eslint-disable vue/no-v-html -- our own SVG file -->
  <span
    class="inline-flex shrink-0 text-primary [&_svg]:size-full"
    :style="{ width: `${size / 16}rem`, height: `${size / 16}rem` }"
    v-html="logo"
  />
  <!-- eslint-enable vue/no-v-html -->
</template>
