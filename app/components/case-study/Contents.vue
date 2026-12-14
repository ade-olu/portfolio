<script setup lang="ts">
const { sections } = defineProps<{ sections: ContentsSection[] }>();

const active = ref(sections[0]?.id ?? "");
const visible = new Set<string>();
// A click scrolls past other sections; don't let them steal the highlight
let jumping = false;
let observer: IntersectionObserver | undefined;

// Sticky offset: the list and each section heading land 120px from the top
const OFFSET = 120;

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      }
      if (jumping) return;
      // First section (in page order) inside the band under the navbar
      const first = sections.find((s) => visible.has(s.id));
      if (first) active.value = first.id;
    },
    { rootMargin: `-${OFFSET}px 0px -50% 0px` },
  );
  for (const s of sections) {
    const el = document.getElementById(s.id);
    if (el) observer.observe(el);
  }
});
onBeforeUnmount(() => observer?.disconnect());

function jump(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  active.value = id;
  jumping = true;
  const done = () => {
    jumping = false;
    window.removeEventListener("scrollend", done);
  };
  window.addEventListener("scrollend", done);
  setTimeout(done, 1000);
  window.scrollTo({
    top: el.getBoundingClientRect().top + window.scrollY - OFFSET,
    behavior: still ? "instant" : "smooth",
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
    aria-label="Contents"
    class="self-start max-lg:hidden lg:sticky lg:top-120"
  >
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
