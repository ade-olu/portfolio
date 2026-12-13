<script setup lang="ts">
import { navLinks, resumeUrl, socialLinks, type NavLinkId } from "~/data/links";

const open = defineModel<boolean>("open", { required: true });
const { active } = defineProps<{ active: NavLinkId }>();

const sheet = useTemplateRef<HTMLElement>("sheet");
const drag = ref(0);
let startY: number | null = null;
let returnFocus: HTMLElement | null = null;

function close() {
  open.value = false;
}

// Lock the page, move focus into the sheet and give it back on close
watch(open, async (isOpen) => {
  document.documentElement.style.overflow = isOpen ? "hidden" : "";
  if (isOpen) {
    returnFocus = document.activeElement as HTMLElement | null;
    await nextTick();
    // focus the sheet itself so a tap doesn't ring the first link
    sheet.value?.focus();
  } else {
    drag.value = 0;
    returnFocus?.focus();
  }
});

onBeforeUnmount(() => {
  document.documentElement.style.overflow = "";
});

// Esc closes, Tab stays inside the sheet
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape") return close();
  if (event.key !== "Tab" || !sheet.value) return;
  const items = [...sheet.value.querySelectorAll<HTMLElement>("a, button")];
  const first = items[0];
  const last = items.at(-1);
  const current = document.activeElement;
  if (event.shiftKey && (current === first || current === sheet.value)) {
    event.preventDefault();
    last?.focus();
  } else if (!event.shiftKey && current === last) {
    event.preventDefault();
    first?.focus();
  }
}

// Swipe down on the handle to close
function onPointerDown(event: PointerEvent) {
  startY = event.clientY;
  (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
}
function onPointerMove(event: PointerEvent) {
  if (startY !== null) drag.value = Math.max(0, event.clientY - startY);
}
function onPointerUp() {
  if (drag.value > 80) close();
  else drag.value = 0;
  startY = null;
}
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-320 ease-out motion-reduce:transition-none"
      leave-active-class="transition-opacity duration-200 ease-out motion-reduce:transition-none"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <div
        v-if="open"
        class="fixed inset-0 z-50 bg-scrim backdrop-blur-scrim md:hidden"
        aria-hidden="true"
        @click="close"
      />
    </Transition>

    <Transition
      enter-active-class="transition-transform duration-320 ease-out motion-reduce:transition-none"
      leave-active-class="transition-transform duration-200 ease-out motion-reduce:transition-none"
      enter-from-class="translate-y-full"
      leave-to-class="translate-y-full"
    >
      <div
        v-if="open"
        id="menu-sheet"
        ref="sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        tabindex="-1"
        class="fixed inset-x-0 bottom-0 z-50 rounded-t-24 border border-b-0 border-default bg-surface px-24 pt-8 pb-[calc(var(--spacing-48)+env(safe-area-inset-bottom))] shadow-sheet outline-none md:hidden"
        :class="{ 'transition-transform duration-200 ease-out': !drag }"
        :style="drag ? { transform: `translateY(${drag}px)` } : undefined"
        @keydown="onKeydown"
      >
        <div
          class="flex touch-none justify-center pb-8"
          @pointerdown="onPointerDown"
          @pointermove="onPointerMove"
          @pointerup="onPointerUp"
          @pointercancel="onPointerUp"
        >
          <span class="h-4 w-40 rounded-full bg-(--color-border-strong)" />
        </div>

        <div class="flex items-center justify-between pt-12 pb-24">
          <div class="flex gap-8">
            <UiIconButton
              v-for="social in socialLinks"
              :key="social.label"
              :icon="social.icon"
              :label="social.label"
              :href="social.href"
              target="_blank"
              rel="noopener"
            />
          </div>
          <UiButton variant="secondary" @click="close">Close</UiButton>
        </div>

        <nav aria-label="Main">
          <ul>
            <li v-for="link in navLinks" :key="link.id">
              <NuxtLink
                :to="link.to"
                :aria-current="link.id === active ? 'page' : undefined"
                class="flex items-center justify-between border-b border-default py-16 text-heading-32 text-primary"
                @click="close"
              >
                {{ link.label }}
                <UiIcon name="arrow-right" :size="24" />
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <div class="pt-40">
          <UiButton
            :to="resumeUrl"
            size="large"
            icon
            class="w-full"
            target="_blank"
            rel="noopener"
          >
            Resume
          </UiButton>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
