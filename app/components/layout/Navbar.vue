<script setup lang="ts">
import { navLinks, resumeUrl, type NavLinkId } from "~/data/links";

const route = useRoute();
const menuOpen = ref(false);
const { scrolled } = useNavbarScroll();

// Galleries live under Archive, everything else under Work
const active = computed<NavLinkId>(() =>
  route.path.startsWith("/designs") ? "archive" : "work",
);

watch(
  () => route.fullPath,
  () => (menuOpen.value = false),
);

// Close the sheet if the window grows past the phone layout
let desktop: MediaQueryList | undefined;
function onBreakpoint() {
  if (desktop?.matches) menuOpen.value = false;
}
onMounted(() => {
  desktop = window.matchMedia("(min-width: 48rem)");
  desktop.addEventListener("change", onBreakpoint);
});
onBeforeUnmount(() => desktop?.removeEventListener("change", onBreakpoint));
</script>

<template>
  <!-- Stays visible on every page so the case study sidebar and progress bar have a fixed edge -->
  <header class="sticky top-0 z-40">
    <!-- Desktop: clear at the top, blurred bar once scrolled -->
    <div
      class="hidden border-b transition-colors duration-300 ease-out md:block"
      :class="
        scrolled
          ? 'border-default bg-navbar-blur backdrop-blur-navbar'
          : 'border-transparent'
      "
    >
      <nav
        aria-label="Main"
        class="page-container grid grid-cols-[1fr_auto_1fr] items-center gap-24 py-24"
      >
        <NuxtLink to="/" aria-label="Home" class="flex justify-self-start">
          <BrandLogo :size="48" />
        </NuxtLink>
        <ul class="flex gap-40">
          <li v-for="link in navLinks" :key="link.id" class="flex">
            <UiTextLink :to="link.to" :active="link.id === active">
              {{ link.label }}
            </UiTextLink>
          </li>
        </ul>
        <div class="flex items-center justify-end gap-16">
          <LayoutSoundToggle />
          <LayoutThemeToggle />
          <UiButton
            :to="resumeUrl"
            variant="secondary"
            icon
            target="_blank"
            rel="noopener"
          >
            Resume
          </UiButton>
        </div>
      </nav>
    </div>

    <!-- Phones: always the blurred bar, links live in the menu sheet -->
    <div
      class="flex items-center justify-between border-b border-default bg-navbar-blur px-(--gutter) py-16 backdrop-blur-navbar md:hidden"
    >
      <NuxtLink to="/" aria-label="Home" class="flex">
        <BrandLogo :size="48" />
      </NuxtLink>
      <div class="flex items-center gap-8">
        <LayoutSoundToggle />
        <LayoutThemeToggle />
        <UiButton
          variant="secondary"
          aria-controls="menu-sheet"
          :aria-expanded="menuOpen"
          @click="menuOpen = !menuOpen"
        >
          {{ menuOpen ? "Close" : "Menu" }}
        </UiButton>
      </div>
    </div>
  </header>

  <LayoutMenuSheet v-model:open="menuOpen" :active="active" />
</template>
