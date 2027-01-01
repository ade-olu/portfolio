import tailwindcss from "@tailwindcss/vite";
import { siteTitle } from "./shared/data/site";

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

  fonts: {
    local: { dirs: ["app/assets/fonts"] },
    families: [
      // One variable file, needed right away
      {
        name: "Aspekta",
        provider: "local",
        weights: ["100 900"],
        preload: true,
      },
      { name: "Caveat", provider: "google", weights: [400] },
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
    // Opens the play log at /plays; set with NUXT_PLAYS_PASSWORD
    playsPassword: "",
    // The Upstash integration on Vercel sets these two
    upstashUrl: "{{KV_REST_API_URL}}",
    upstashToken: "{{KV_REST_API_TOKEN}}",
    // The address in link previews and the sitemap
    public: { siteUrl: "https://tobiadegbaju.com" },
  },

  // Fills in the {{…}} values above when the server starts
  nitro: { experimental: { envExpansion: true } },

  // Fade and rise between pages (skipped under reduced motion)
  experimental: { viewTransition: true },

  app: {
    viewTransition: { enabled: true, types: ["page"] },
    head: {
      htmlAttrs: { lang: "en" },
      title: siteTitle,
      link: [
        { rel: "icon", type: "image/svg+xml", href: "/logo.svg" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      ],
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

  // Redirect old addresses: the first resume and removed project pages
  routeRules: {
    "/resume.pdf": {
      redirect: { to: "/Oluwatobiloba_Adegbaju_Resume.pdf", statusCode: 301 },
    },
    "/works/getfood": { redirect: { to: "/", statusCode: 301 } },
    "/works/portfolio": { redirect: { to: "/", statusCode: 301 } },
    "/works/findfont": { redirect: { to: "/", statusCode: 301 } },
    "/works/weatherly": { redirect: { to: "/", statusCode: 301 } },
    "/works/ear1": { redirect: { to: "/designs/ui", statusCode: 301 } },
    "/works/tripvoyager": { redirect: { to: "/designs/ui", statusCode: 301 } },
  },
});
