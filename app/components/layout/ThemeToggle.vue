<script setup lang="ts">
const colorMode = useColorMode();

function toggle() {
  colorMode.preference = colorMode.value === "dark" ? "light" : "dark";
}
</script>

<template>
  <!-- The mode isn't known on the server, so aria-pressed waits for the client -->
  <UiIconButton
    icon="moon"
    label="Dark mode"
    :aria-pressed="colorMode.unknown ? undefined : colorMode.value === 'dark'"
    @click="toggle"
  />
</template>
