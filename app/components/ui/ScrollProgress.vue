<script setup lang="ts">
const bar = useTemplateRef<HTMLElement>("bar");
let frame = 0;

// Straight to the style on each frame, no transition, so it tracks the finger exactly
function update() {
  frame = 0;
  if (!bar.value) return;
  const root = document.documentElement;
  const max = root.scrollHeight - window.innerHeight;
  const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
  const cover = document.querySelector("[data-cover]");
  const pastCover = !cover || cover.getBoundingClientRect().bottom < 0;
  bar.value.style.transform = `scaleX(${progress})`;
  bar.value.style.opacity = progress > 0 && pastCover ? "1" : "0";
}

function onScroll() {
  frame ||= requestAnimationFrame(update);
}

onMounted(() => {
  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
});
onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onScroll);
});
</script>

<template>
  <div
    ref="bar"
    style="transform: scaleX(0)"
    class="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-(--orange-500) opacity-0"
    aria-hidden="true"
  />
</template>
