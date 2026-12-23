import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2026-12-12",

  modules: ["@nuxt/eslint", "@nuxt/fonts", "@nuxtjs/color-mode"],

  css: ["~/assets/css/main.css"],

  vite: {
    plugins: [tailwindcss()],
  },

  typescript: {
    strict: true,
  },

  // Bricolage is imported from fontsource in main.css to keep its optical size axis
  fonts: {
    families: [
      {
        name: "Plus Jakarta Sans",
        provider: "google",
        weights: [400, 500, 600],
      },
      { name: "Caveat", provider: "google", weights: [400] },
      { name: "Bricolage Grotesque Variable", provider: "none" },
    ],
    defaults: {
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
    },
  },

  // Light/dark follows the system; dark when the system gives no answer
  colorMode: {
    preference: "system",
    fallback: "dark",
    classSuffix: "",
    storageKey: "color-mode",
  },

  // Server-only; listenbrainzUser is set with NUXT_LISTENBRAINZ_USER
  runtimeConfig: {
    listenbrainzUser: "",
    // Lets Pano Scrobbler send songs to /api/pano; set with NUXT_PANO_TOKEN
    panoToken: "",
    // The Upstash integration on Vercel sets these two
    upstashUrl: "{{KV_REST_API_URL}}",
    upstashToken: "{{KV_REST_API_TOKEN}}",
  },

  // Fills in the {{…}} values above when the server starts
  nitro: { experimental: { envExpansion: true } },

  // Fade and rise between pages (skipped under reduced motion)
  experimental: { viewTransition: true },

  app: {
    viewTransition: { enabled: true, types: ["page"] },
    head: {
      htmlAttrs: { lang: "en" },
      title: "Oluwatobiloba Adegbaju - Product Designer & Web Developer",
      link: [{ rel: "icon", type: "image/svg+xml", href: "/logo.svg" }],
    },
  },

  // Hide the /foundations token page in production
  $production: {
    hooks: {
      "pages:extend"(pages) {
        const index = pages.findIndex((page) => page.path === "/foundations");
        if (index !== -1) pages.splice(index, 1);
      },
    },
  },

  // Redirect old project pages that were removed
  routeRules: {
    "/works/getfood": { redirect: { to: "/", statusCode: 301 } },
    "/works/portfolio": { redirect: { to: "/", statusCode: 301 } },
    "/works/findfont": { redirect: { to: "/", statusCode: 301 } },
    "/works/weatherly": { redirect: { to: "/", statusCode: 301 } },
    "/works/ear1": { redirect: { to: "/designs/ui", statusCode: 301 } },
    "/works/tripvoyager": { redirect: { to: "/designs/ui", statusCode: 301 } },
  },
});
