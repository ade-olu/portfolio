<script setup lang="ts">
import { projectRows } from "~/data/projects";

const chips: { id: RowFilter | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "design", label: "Design" },
  { id: "development", label: "Development" },
  { id: "research", label: "Research" },
  { id: "galleries", label: "Galleries" },
];

const selected = ref<RowFilter | "all">("all");
// Rows only animate in after a pick, not on page load
const picked = ref(false);
const rows = computed(() =>
  selected.value === "all"
    ? projectRows
    : projectRows.filter((row) =>
        row.filters.includes(selected.value as RowFilter),
      ),
);

// One pill slides behind the chips to the picked one
const group = useTemplateRef<HTMLElement>("group");
const pill = reactive({ ready: false, snap: true, x: 0, w: 0, h: 0 });

function placePill(snap: boolean) {
  const i = chips.findIndex((c) => c.id === selected.value);
  const chip = group.value?.querySelectorAll("button")[i];
  if (!chip) return;
  pill.snap = snap;
  pill.x = chip.offsetLeft;
  pill.w = chip.offsetWidth;
  pill.h = chip.offsetHeight;
  pill.ready = true;
}

let observer: ResizeObserver | undefined;
onMounted(() => {
  placePill(true);
  // Fonts and breakpoints change the chip widths
  observer = new ResizeObserver(() => placePill(true));
  if (group.value) observer.observe(group.value);
});
onBeforeUnmount(() => observer?.disconnect());

// Phones: keep the picked chip in view on the sideways strip
function pick(id: RowFilter | "all", event: MouseEvent) {
  if (id === selected.value) return;
  selected.value = id;
  picked.value = true;
  placePill(false);
  (event.currentTarget as HTMLElement).scrollIntoView({
    block: "nearest",
    inline: "nearest",
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
}
</script>

<template>
  <section
    id="archive"
    class="page-container flex flex-col gap-24 pt-96 md:gap-40 md:pt-160"
  >
    <UiSectionHeading>More projects &amp; explorations</UiSectionHeading>
    <div
      ref="group"
      role="group"
      aria-label="Filter projects"
      class="chips relative -mr-(--gutter) flex snap-x gap-8 overflow-x-auto pr-(--gutter) md:mr-0 md:pr-0"
    >
      <span
        v-if="pill.ready"
        class="pill pointer-events-none absolute top-0 left-0 rounded-full bg-inverse"
        :class="{ 'is-snap': pill.snap }"
        :style="{
          width: `${pill.w}px`,
          height: `${pill.h}px`,
          transform: `translateX(${pill.x}px)`,
        }"
        aria-hidden="true"
      />
      <button
        v-for="chip in chips"
        :key="chip.id"
        type="button"
        class="group relative shrink-0 snap-start rounded-full border px-12 py-4 text-label-12-caps transition-colors duration-250 ease-out"
        :class="[
          chip.id === selected
            ? 'border-transparent text-inverse'
            : 'border-default text-secondary hover:text-primary',
          // Before the pill is placed, the chip paints its own fill
          chip.id === selected && !pill.ready && 'bg-inverse',
        ]"
        :aria-pressed="chip.id === selected"
        @click="pick(chip.id, $event)"
      >
        <!-- Label rolls on hover, like Back to top -->
        <span class="flex h-16 items-start overflow-hidden">
          <span
            class="flex flex-col transition-transform duration-300 ease-roll motion-safe:group-hover:-translate-y-1/2 motion-safe:group-focus-visible:-translate-y-1/2"
          >
            <span class="flex h-16 items-center">{{ chip.label }}</span>
            <span class="flex h-16 items-center" aria-hidden="true">
              {{ chip.label }}
            </span>
          </span>
        </span>
      </button>
    </div>
    <p class="sr-only" aria-live="polite">
      {{ rows.length }} {{ rows.length === 1 ? "project" : "projects" }}
    </p>
    <!-- New key per filter, so the picked rows play their entrance -->
    <ListsProjectRows :key="selected" :rows="rows" :enter="picked" />
  </section>
</template>

<style scoped>
.chips {
  scrollbar-width: none;
}
.chips::-webkit-scrollbar {
  display: none;
}

.pill {
  transition:
    transform 250ms cubic-bezier(0.215, 0.61, 0.355, 1),
    width 250ms cubic-bezier(0.215, 0.61, 0.355, 1);
}
.pill.is-snap {
  transition: none;
}

@media (prefers-reduced-motion: reduce) {
  .pill {
    transition: none;
  }
}
</style>
