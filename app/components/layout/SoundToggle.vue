<script setup lang="ts">
const { isOn, toggle } = useSound();
</script>

<template>
  <UiIconButton
    data-sound-toggle
    :icon="isOn ? 'sound' : 'sound-off'"
    label="Sounds"
    :tip="isOn ? 'Turn sounds off' : 'Turn sounds on'"
    :aria-pressed="isOn"
    @click="toggle"
  />
</template>
