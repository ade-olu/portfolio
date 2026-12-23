<script setup lang="ts">
const { sections } = defineProps<{ sections: ContentsSection[] }>();

// Sticky offset: the list and each section heading land 120px from the top
const OFFSET = 120;

const ids = sections.map((s) => s.id);
const active = ref(ids[0]);
const { jumpTo } = useActiveSection(
  ids,
  active,
  `-${OFFSET}px 0px -50% 0px`,
  ids[0],
);

// Orange marker that slides to the active link's dash
const nav = useTemplateRef<HTMLElement>("nav");
const markerY = ref(0);
const markerReady = ref(false);
function placeMarker() {
  const index = sections.findIndex((s) => s.id === active.value);
  const item = nav.value?.querySelectorAll("li")[index];
  if (item) markerY.value = item.offsetTop + item.offsetHeight / 2 - 1;
}
watch(active, placeMarker);

onMounted(() => {
  placeMarker();
  window.addEventListener("resize", placeMarker);
  // Fonts can change the row heights after mount
  document.fonts?.ready.then(placeMarker);
  // Start sliding only after the first placement, so it doesn't fly in from the top
  requestAnimationFrame(() => (markerReady.value = true));
});
onBeforeUnmount(() => {
  window.removeEventListener("resize", placeMarker);
});

function jump(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  jumpTo(id);
  window.scrollTo({
    top: el.getBoundingClientRect().top + window.scrollY - OFFSET,
    behavior: scrollMotion(),
  });
  // Keyboard and screen reader users carry on from the section
  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
  history.replaceState(history.state, "", `#${id}`);
}
</script>

<template>
  <!-- Desktop only: sticks under the navbar while the reading column scrolls -->
  <nav
    ref="nav"
    aria-label="Contents"
    class="self-start max-lg:hidden lg:sticky lg:top-120"
  >
    <!-- Positioned against the sticky nav, like the li offsets it reads -->
    <span
      class="marker absolute top-0 left-0 h-[2px] w-16 bg-accent"
      :class="{ 'is-ready': markerReady }"
      :style="{ transform: `translateY(${markerY}px)` }"
      aria-hidden="true"
    />
    <ul class="flex flex-col gap-8">
      <li v-for="s in sections" :key="s.id">
        <UiContentsLink
          :href="`#${s.id}`"
          :active="s.id === active"
          @click.prevent="jump(s.id)"
        >
          {{ s.label }}
        </UiContentsLink>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.marker.is-ready {
  transition: transform 400ms cubic-bezier(0.22, 1, 0.36, 1);
}
@media (prefers-reduced-motion: reduce) {
  .marker.is-ready {
    transition: none;
  }
}
</style>
