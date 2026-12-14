import type { RouterConfig } from "@nuxt/schema";

// Vue Router ignores CSS scroll-margin, so pass it in as the offset
function marginTop(hash: string) {
  const el = document.querySelector(hash);
  return el ? parseFloat(getComputedStyle(el).scrollMarginTop) || 0 : 0;
}

export default {
  scrollBehavior(to, from, savedPosition) {
    // Back/forward keeps where you were
    if (savedPosition) return savedPosition;

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (to.hash) {
      const target = (behavior: ScrollBehavior) => ({
        el: to.hash,
        top: marginTop(to.hash),
        behavior,
      });
      // Same page: glide there. New page: wait until it has rendered
      if (to.path === from.path) return target(still ? "instant" : "smooth");
      const nuxtApp = useNuxtApp();
      return new Promise((resolve) => {
        nuxtApp.hooks.hookOnce("page:finish", () => resolve(target("instant")));
      });
    }

    // New page starts at the top once it has rendered
    if (to.path !== from.path) {
      const nuxtApp = useNuxtApp();
      return new Promise((resolve) => {
        nuxtApp.hooks.hookOnce("page:finish", () => resolve({ top: 0 }));
      });
    }

    // Same page without a hash (the logo from /#work): glide to the top
    return { top: 0, behavior: still ? "instant" : "smooth" };
  },
} satisfies RouterConfig;
