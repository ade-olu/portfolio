<script setup lang="ts">
import { navLinks, resumeUrl, type NavLinkId } from "~/data/links";

const route = useRoute();
const error = useError();
const menuOpen = ref(false);
const { scrolled } = useNavbarScroll();

const homeSection = useHomeSection();

// Home follows the scroll, galleries live under Archive, everything else under Work
const active = computed<NavLinkId | undefined>(() => {
  if (error.value) return undefined;
  if (route.path === "/") return homeSection.value;
  return route.path.startsWith("/designs") ? "archive" : "work";
});

watch(
  () => route.fullPath,
  () => (menuOpen.value = false),
);

// Close the sheet if the window grows past the Menu button layout
let desktop: MediaQueryList | undefined;
function onBreakpoint() {
  if (desktop?.matches) menuOpen.value = false;
}
onMounted(() => {
  desktop = window.matchMedia("(min-width: 64rem)");
  desktop.addEventListener("change", onBreakpoint);
});
onBeforeUnmount(() => desktop?.removeEventListener("change", onBreakpoint));

// Already on / the router does nothing, so scroll up ourselves
function toTop(event: MouseEvent) {
  if (route.fullPath !== "/") return;
  event.preventDefault();
  scrollToTop();
}
</script>

<template>
  <header class="site-navbar sticky top-0 z-40">
    <div
      class="hidden border-b transition-colors duration-300 ease-out lg:block"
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
        <NuxtLink
          to="/"
          aria-label="Home"
          class="flex justify-self-start"
          @click="toTop"
        >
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

    <div
      class="fit-narrow flex min-h-[calc(var(--spacing-80)+1px)] items-center justify-between border-b border-default bg-navbar-blur px-(--gutter) backdrop-blur-navbar lg:hidden"
    >
      <NuxtLink to="/" aria-label="Home" class="flex" @click="toTop">
        <BrandLogo :size="48" class="size-40! md:size-48!" />
      </NuxtLink>
      <div class="flex items-center gap-8">
        <LayoutSoundToggle class="max-md:tap-area max-md:size-40" />
        <LayoutThemeToggle class="max-md:tap-area max-md:size-40" />
        <UiButton
          variant="secondary"
          class="max-md:tap-area max-md:h-40 max-md:px-16"
          aria-controls="menu-sheet"
          :aria-expanded="menuOpen"
          @click="menuOpen = !menuOpen"
        >
          Menu
        </UiButton>
      </div>
    </div>
    <UiScrollProgress v-if="route.meta.scrollProgress" :visible="scrolled" />
  </header>

  <LayoutMenuSheet v-model:open="menuOpen" :active="active" />
</template>
