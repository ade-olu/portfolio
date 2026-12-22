<script setup lang="ts">
import { email } from "~/data/links";

const [name, domain] = email.split("@");
const { copied, copy } = useCopy();

// Mouse users get click to copy, touch keeps the mailto link
let finePointer: MediaQueryList | undefined;
onMounted(() => {
  finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
});

async function onClick(event: MouseEvent) {
  if (!finePointer?.matches) return;
  event.preventDefault();
  if (!(await copy(email))) window.location.href = `mailto:${email}`;
}

const label = useCursorLabel(() => ({
  text: copied.value ? "Copied" : "Copy email",
  surface: "footer",
}));
</script>

<template>
  <div class="@container flex flex-col items-start gap-16 md:gap-24">
    <p class="text-body-16 text-on-footer-muted">
      Have a project or role in mind? Let’s talk.
    </p>
    <a
      :href="`mailto:${email}`"
      class="email text-display-50 whitespace-nowrap text-on-footer transition-[color,text-shadow] duration-180 ease-out motion-reduce:transition-none md:text-display-104 md:pointer-fine:text-on-footer-dim md:pointer-fine:hover:text-on-footer md:pointer-fine:hover:text-shadow-glow md:pointer-fine:focus-visible:text-on-footer md:pointer-fine:focus-visible:text-shadow-glow"
      @click="onClick"
      @pointermove="label.move"
      @pointerleave="label.hide"
    >
      <span class="block md:inline">{{ name }}</span>
      <span class="block md:inline">@{{ domain }}</span>
    </a>
    <UiPillButton class="md:hidden" @click="copy(email)">
      {{ copied ? "Copied" : "Copy email" }}
    </UiPillButton>
    <span class="sr-only" aria-live="polite">
      {{ copied ? "Email copied" : "" }}
    </span>
  </div>
</template>

<style scoped>
/* Fits the column: two lines on phones, one line from md up */
.email {
  font-size: min(3.125rem, 13cqi);
  line-height: 1.08;
}

@media (min-width: 48rem) {
  .email {
    font-size: 7.75cqi;
    line-height: 1;
  }
}

@media (min-width: 64rem) {
  .email {
    font-size: min(6.5rem, 8cqi);
  }
}
</style>
