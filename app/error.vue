<script setup lang="ts">
import type { NuxtError } from "#app";
import { siteName } from "#shared/data/site";

const { error } = defineProps<{ error: NuxtError }>();

const isNotFound = computed(() => error.statusCode === 404);
const copy = computed(() =>
  isNotFound.value
    ? {
        eyebrow: "Error 404",
        headline: "That went over the bar.",
        body: "The page has moved or doesn’t exist. Pick a target and shoot again.",
      }
    : {
        eyebrow: `Error ${error.statusCode}`,
        headline: "Something went wrong.",
        body: "This one’s on me. Try again in a moment, or head back to Home.",
      },
);

useSeoMeta({
  title: () =>
    `${isNotFound.value ? "Page not found" : "Something went wrong"} — ${siteName}`,
});
</script>

<template>
  <NuxtLayout>
    <main
      class="page-container flex flex-col gap-40 pt-48 pb-80 md:gap-48 md:pt-64 md:pb-96"
    >
      <div
        class="flex flex-col gap-16 md:gap-24 lg:flex-row lg:items-end lg:gap-64"
      >
        <div class="flex flex-1 flex-col gap-16">
          <p class="text-label-12-caps text-secondary">{{ copy.eyebrow }}</p>
          <h1 class="text-display-40 md:text-display-56">
            {{ copy.headline }}
          </h1>
        </div>
        <div class="flex flex-col gap-24 lg:w-[22.5625rem]">
          <p class="text-body-16 text-balance text-secondary">
            {{ copy.body }}
          </p>
          <!-- Phones: one row like Home, stacked if the labels don't fit -->
          <div class="flex gap-16 max-md:flex-wrap">
            <!-- external reloads the site, so this also works if Home itself failed -->
            <UiButton
              to="/"
              size="large"
              :external="!isNotFound"
              class="max-md:flex-1 max-md:px-16 max-xs:px-12"
            >
              Back to Home
            </UiButton>
            <UiButton
              to="/#work"
              variant="secondary"
              size="large"
              class="max-md:flex-1 max-md:px-16 max-xs:px-12"
            >
              View my work
            </UiButton>
          </div>
        </div>
      </div>
      <NotFoundPenalty v-if="isNotFound" />
    </main>
  </NuxtLayout>
</template>
