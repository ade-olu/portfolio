<script setup lang="ts">
const colorMode = useColorMode();
const { play } = useSound();

// The server can't know the mode, so aria-pressed is set once mounted (hydration skips attributes)
const mounted = ref(false);
onMounted(() => (mounted.value = true));

// Back to following the system when the visitor picks the system's mode
function choose(mode: "light" | "dark") {
  const systemMode = matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
  colorMode.preference = mode === systemMode ? "system" : mode;
}

// The new mode grows out of the toggle in a circle
async function toggle(event: MouseEvent) {
  play("toggle");
  const next = colorMode.value === "dark" ? "light" : "dark";
  if (!document.startViewTransition || prefersReducedMotion()) {
    choose(next);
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
    choose(next);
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
  <!-- Shows the mode it switches to -->
  <UiIconButton
    icon="moon"
    dark-icon="sun"
    label="Dark mode"
    tip="Switch to dark mode"
    dark-tip="Switch to light mode"
    :aria-pressed="mounted ? colorMode.value === 'dark' : undefined"
    @click="toggle"
  />
</template>
