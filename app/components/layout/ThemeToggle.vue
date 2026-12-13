<script setup lang="ts">
const colorMode = useColorMode();

// The new mode grows out of the toggle in a circle
async function toggle(event: MouseEvent) {
  const next = colorMode.value === "dark" ? "light" : "dark";
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || still) {
    colorMode.preference = next;
    return;
  }

  const button = (event.currentTarget as HTMLElement).getBoundingClientRect();
  const x = button.left + button.width / 2;
  const y = button.top + button.height / 2;
  const radius = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  );

  const transition = document.startViewTransition(async () => {
    colorMode.preference = next;
    await nextTick();
  });
  await transition.ready;
  document.documentElement.animate(
    {
      clipPath: [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${radius}px at ${x}px ${y}px)`,
      ],
    },
    {
      duration: 500,
      easing: "cubic-bezier(0.2, 0, 0, 1)",
      pseudoElement: "::view-transition-new(root)",
    },
  );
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
