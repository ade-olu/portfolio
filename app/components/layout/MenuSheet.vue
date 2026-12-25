<script setup lang="ts">
import { navLinks, resumeUrl, socialLinks, type NavLinkId } from "~/data/links";

const open = defineModel<boolean>("open", { required: true });
const { active } = defineProps<{ active?: NavLinkId }>();

const sheet = useTemplateRef<HTMLElement>("sheet");
const drag = ref(0);
let startY: number | null = null;

function close() {
  open.value = false;
}

// Focus the sheet itself so a tap doesn't ring the first link
const { trapTab } = useDialog(sheet, open, () => sheet.value);

watch(open, (isOpen) => {
  if (!isOpen) drag.value = 0;
});

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape") return close();
  trapTab(event);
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
        class="fixed inset-0 z-50 bg-scrim backdrop-blur-scrim lg:hidden"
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
        class="fit-narrow fixed inset-x-0 bottom-0 z-50 max-h-dvh overflow-y-auto overscroll-contain rounded-t-24 border border-b-0 border-default bg-surface px-24 pt-8 pb-[calc(var(--spacing-48)+env(safe-area-inset-bottom))] shadow-sheet outline-none md:px-40 lg:hidden"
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

        <div
          class="flex flex-wrap items-center justify-between gap-8 pt-12 pb-24"
        >
          <div class="flex gap-8">
            <UiIconButton
              v-for="social in socialLinks"
              :key="social.label"
              :icon="social.icon"
              :label="social.label"
              :href="social.href"
              class="max-md:tap-area max-md:size-40"
              target="_blank"
              rel="noopener"
            />
          </div>
          <UiButton
            variant="secondary"
            class="max-md:tap-area max-md:h-40 max-md:px-16"
            @click="close"
          >
            Close
          </UiButton>
        </div>

        <nav aria-label="Main">
          <ul>
            <li v-for="link in navLinks" :key="link.id">
              <NuxtLink
                :to="link.to"
                :aria-current="link.id === active ? 'true' : undefined"
                class="press-row block border-b border-default py-16 text-heading-28 text-primary"
                @click="close"
              >
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <div class="pt-40">
          <UiButton
            :to="resumeUrl"
            size="large"
            icon
            class="w-full md:w-auto"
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
