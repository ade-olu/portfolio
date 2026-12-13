import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2026-12-12",

  modules: ["@nuxt/eslint"],

  css: ["~/assets/css/main.css"],

  vite: {
    plugins: [tailwindcss()],
  },

  typescript: {
    strict: true,
  },

  app: {
    head: {
      htmlAttrs: { lang: "en" },
      title: "Oluwatobiloba Adegbaju - Product Designer & Web Developer",
      link: [{ rel: "icon", type: "image/svg+xml", href: "/logo.svg" }],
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
