<script setup lang="ts">
import logo from "~/assets/svg/logo.svg?raw";
</script>

<template>
  <!-- Follows text-primary so it flips in dark mode -->
  <!-- eslint-disable-next-line vue/no-v-html -- our own SVG file -->
  <span class="inline-flex shrink-0 text-primary" v-html="logo" />
</template>
