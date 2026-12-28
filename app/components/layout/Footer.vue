<script setup lang="ts">
import { resumeUrl, socialLinks } from "~/data/links";

const links = [
  ...socialLinks.map(({ label, href }) => ({ label, href })),
  { label: "Resume", href: resumeUrl },
];

const { time, now } = useMarylandTime();
const year = new Date().getFullYear();

const activityRow = useTemplateRef("activityRow");
// Live or previewing: both lines shift right with the disc
const discOut = ref(false);
const listening = useListening(activityRow);
// "Title · Artist"; the fallback has no artist
const song = computed(() =>
  listening.value
    ? [listening.value.title, listening.value.artist]
        .filter(Boolean)
        .join(" · ")
    : undefined,
);

const match = useMatch(activityRow);
// Loading until the match and music checks answer (3s at most), then live or idle
const activity = computed(() => {
  const line = match.value;
  if (!line || !listening.value || !now.value)
    return { state: "loading" as const };
  const idle = idleActivity(now.value, isMusicOn(listening.value, now.value));
  // Church comes before a match
  if (line.state === "idle" || idle === "church")
    return { state: "idle" as const, idle };
  const [home, away] = line.score;
  return {
    state: "match" as const,
    label: "Watching",
    text: `${line.home} vs ${line.away}, ${home}-${away} (${line.minute})`,
    score: [home, away] as [number, number],
  };
});
</script>

<template>
  <!-- Contact lands right under the sticky navbar (81 with the Menu button, 97 desktop) -->
  <footer
    id="contact"
    class="scroll-mt-[calc(var(--spacing-80)+1px)] bg-footer lg:scroll-mt-[calc(var(--spacing-96)+1px)]"
  >
    <div
      class="page-container flex flex-col gap-56 pt-56 pb-[calc(var(--spacing-32)+env(safe-area-inset-bottom))] md:gap-80 md:pt-80 md:pb-32"
    >
      <FooterEmail v-reveal />

      <div
        class="flex flex-col gap-32 border-t border-footer pt-32 md:flex-row md:justify-between md:pt-40"
      >
        <div ref="activityRow" class="flex flex-col gap-24">
          <UiNowPlaying
            v-model:text-shifted="discOut"
            :state="listening?.state"
            :track="song"
            :cover="listening?.cover"
            :preview-id="listening?.previewId"
          />
          <UiActivity v-bind="activity" :disc-out="discOut" />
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
              class="group press-row flex items-center justify-between border-t border-footer py-16 text-body-16-semibold text-on-footer [--press-tint:var(--color-bg-footer-pressed)]"
            >
              {{ link.label }}
              <UiLeavingArrow />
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
            <span class="text-on-footer-muted">Maryland, USA</span>
            <span class="text-on-footer">{{ time }}</span>
          </p>
          <div class="flex justify-end">
            <UiPillButton @click="scrollToTop">Back to top</UiPillButton>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
