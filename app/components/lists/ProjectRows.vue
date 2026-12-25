<script setup lang="ts">
const {
  rows,
  enter = false,
  filter = "all",
} = defineProps<{
  rows: ProjectRowItem[];
  filter?: RowFilter | "all";
  // Rows fade in one after another (after a filter change)
  enter?: boolean;
}>();

const list = useTemplateRef<HTMLUListElement>("list");
const pill = reactive({ show: false, snap: true, top: 0, height: 0 });
const current = ref(-1);

// Only desktop mouse/keyboard gets the sliding pill; phones keep the press tint
let desktop: MediaQueryList | undefined;
let canHover = false;
let observer: ResizeObserver | undefined;

function moveTo(i: number) {
  const li = list.value?.children[i] as HTMLElement | undefined;
  if (!li || !desktop?.matches) return;
  // Coming in from outside: appear on the row, don't slide from the last one
  pill.snap = !pill.show;
  pill.top = li.offsetTop;
  pill.height = li.offsetHeight;
  pill.show = true;
  current.value = i;
}

function hide() {
  pill.show = false;
  current.value = -1;
}

// A filter swaps the rows, so the pill's row may be gone
watch(
  () => rows,
  () => hide(),
);

function onEnter(e: PointerEvent, i: number) {
  if (e.pointerType === "mouse" && canHover) moveTo(i);
}

function onFocusIn(e: FocusEvent, i: number) {
  if ((e.target as HTMLElement).matches(":focus-visible")) moveTo(i);
}

function onFocusOut(e: FocusEvent) {
  if (!list.value?.contains(e.relatedTarget as Node)) hide();
}

onMounted(() => {
  desktop = matchMedia("(min-width: 46.5rem)");
  canHover = matchMedia("(hover: hover)").matches;
  // Keep the pill on its row when the layout changes under it
  observer = new ResizeObserver(() => {
    if (current.value < 0) return;
    if (!desktop?.matches) return hide();
    pill.show = false;
    moveTo(current.value);
  });
  if (list.value) observer.observe(list.value);
});
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <ul
    ref="list"
    class="rows relative"
    :class="{
      'is-on': pill.show,
      'is-snap': pill.snap,
      'is-dim': current >= 0,
    }"
    :style="{ '--pill-top': `${pill.top}px`, '--pill-h': `${pill.height}px` }"
    @pointerleave="hide"
    @focusout="onFocusOut"
  >
    <li
      v-for="(row, i) in rows"
      :key="row.title"
      class="relative"
      :class="{ 'is-current': i === current, 'is-enter': enter }"
      :style="enter ? { animationDelay: `${i * 40}ms` } : undefined"
      @pointerenter="onEnter($event, i)"
      @focusin="onFocusIn($event, i)"
    >
      <div v-reveal="40">
        <ListsProjectRow :row="row" :filter="filter" />
      </div>
    </li>
  </ul>
</template>

<style scoped>
/* One pill for the whole list that slides from row to row (after Collins) */
.rows::before {
  content: "";
  position: absolute;
  inset-inline: 0;
  top: 0;
  height: var(--pill-h);
  transform: translateY(var(--pill-top));
  border-radius: var(--radius-8);
  background: var(--color-bg-subtle);
  opacity: 0;
  pointer-events: none;
  transition:
    transform 250ms cubic-bezier(0.215, 0.61, 0.355, 1),
    height 250ms cubic-bezier(0.215, 0.61, 0.355, 1),
    opacity 300ms ease-out;
}
.rows.is-on::before {
  opacity: 1;
  transition-duration: 250ms, 250ms, 200ms;
}
/* Fresh entry: fade in on the row instead of sliding from the last one */
.rows.is-snap::before {
  transition-property: opacity;
}

/* The other rows step back so the hovered one leads */
li {
  transition: opacity 250ms ease-out;
}
.is-dim > li:not(.is-current) {
  opacity: 0.55;
}

li.is-enter {
  animation: row-in 300ms cubic-bezier(0.215, 0.61, 0.355, 1) backwards;
}
@keyframes row-in {
  from {
    opacity: 0;
    translate: 0 0.5rem;
  }
}

@media (max-width: 46.49rem) {
  .rows::before {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rows::before,
  li {
    transition: none;
  }
  li.is-enter {
    animation: none;
  }
}
</style>
