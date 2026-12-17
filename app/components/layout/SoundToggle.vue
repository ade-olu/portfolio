<script setup lang="ts">
const { enabled, toggle } = useSound();
</script>

<template>
  <UiIconButton
    :icon="enabled ? 'sound' : 'sound-off'"
    label="Sounds"
    :tip="enabled ? 'Turn sounds off' : 'Turn sounds on'"
    :aria-pressed="enabled"
    @click="toggle"
  />
</template>
