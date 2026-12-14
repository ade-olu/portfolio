<script setup lang="ts">
import { resumeUrl, socialLinks } from "~/data/links";

const links = [
  ...socialLinks.map(({ label, href }) => ({ label, href })),
  { label: "Resume", href: resumeUrl },
];

const { time } = useMarylandTime();
const year = new Date().getFullYear();

function backToTop() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}
</script>

<template>
  <!-- Contact lands right under the sticky navbar (81 phones, 97 desktop) -->
  <footer
    id="contact"
    class="scroll-mt-[calc(var(--spacing-80)+1px)] bg-footer md:scroll-mt-[calc(var(--spacing-96)+1px)]"
  >
    <div
      class="page-container flex flex-col gap-56 pt-56 pb-[calc(var(--spacing-32)+env(safe-area-inset-bottom))] md:gap-80 md:pt-80 md:pb-32"
    >
      <FooterEmail />

      <div
        class="flex flex-col gap-32 border-t border-footer pt-32 md:flex-row md:justify-between md:pt-40"
      >
        <!-- Live data arrives with step 7, until then they show their loading state -->
        <div class="flex flex-col gap-24">
          <UiNowPlaying />
          <UiActivity />
        </div>

        <ul class="hidden flex-col items-end gap-8 md:flex">
          <li v-for="link in links" :key="link.label" class="flex">
            <UiTextLink :to="link.href" surface="footer" external>
              {{ link.label }}
            </UiTextLink>
          </li>
        </ul>
        <ul class="md:hidden">
          <li v-for="link in links" :key="link.label">
            <NuxtLink
              :to="link.href"
              target="_blank"
              class="press-row flex items-center justify-between border-t border-footer py-16 text-body-16-semibold text-on-footer [--press-tint:var(--color-bg-footer-pressed)]"
            >
              {{ link.label }}
              <UiIcon name="arrow-up-right" />
            </NuxtLink>
          </li>
        </ul>
      </div>

      <div>
        <FooterStage />

        <div
          class="grid grid-cols-[1fr_auto] items-center gap-x-24 gap-y-16 border-t border-footer pt-32 md:grid-cols-[1fr_auto_1fr]"
        >
          <p
            class="col-span-2 row-start-2 text-label-14-medium text-on-footer-muted md:col-span-1 md:row-start-1"
          >
            © {{ year }} Oluwatobiloba Adegbaju. Made with music on :)
          </p>
          <p
            class="flex flex-wrap gap-x-8 gap-y-8 text-label-12-caps whitespace-nowrap"
          >
            <span class="text-on-footer-muted">Laurel, Maryland, USA</span>
            <span class="text-on-footer">{{ time }}</span>
          </p>
          <div class="flex justify-end">
            <UiPillButton @click="backToTop">Back to top</UiPillButton>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
