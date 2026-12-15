<script setup lang="ts" generic="T extends string">
const { items } = defineProps<{
  items: { id: T; label: string }[];
  label: string;
}>();
const selected = defineModel<T>({ required: true });

// One pill slides behind the chips to the picked one
const group = useTemplateRef<HTMLElement>("group");
const pill = reactive({ ready: false, snap: true, x: 0, w: 0, h: 0 });

function placePill(snap: boolean) {
  const i = items.findIndex((item) => item.id === selected.value);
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

// Phones: center the picked chip so the ones beside it come into view
function pick(id: T, event: MouseEvent) {
  if (id === selected.value) return;
  selected.value = id;
  nextTick(() => placePill(false));
  const strip = group.value;
  const chip = event.currentTarget as HTMLElement;
  if (!strip) return;
  strip.scrollTo({
    left: chip.offsetLeft - (strip.clientWidth - chip.offsetWidth) / 2,
    behavior: scrollMotion(),
  });
}
</script>

<template>
  <div
    ref="group"
    role="group"
    :aria-label="label"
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
    <UiChip
      v-for="item in items"
      :key="item.id"
      :selected="item.id === selected"
      :filled="!pill.ready"
      @click="pick(item.id, $event)"
    >
      {{ item.label }}
    </UiChip>
  </div>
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
