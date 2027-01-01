<script setup lang="ts">
import { keepPlaysDays } from "#shared/data/plays";

const recentDays = 14;

// Private: the server asks for a password first
useSeoMeta({ title: "Play log", robots: "noindex" });

const { data, error } = await useFetch("/api/plays", {
  // Runs on the server, so the dates match in the browser
  transform: (plays) => {
    const now = Date.now();
    return { now, plays: plays.map((play) => describePlay(play, now)) };
  },
});
const now = computed(() => data.value?.now ?? 0);
const plays = computed(() => data.value?.plays ?? []);

const link = ref("All");
const links = computed(() =>
  ["All", ...new Set(plays.value.map((play) => play.link))].map((name) => ({
    id: name,
    label: name,
  })),
);
const fromLink = computed(() =>
  plays.value.filter(
    (play) => link.value === "All" || play.link === link.value,
  ),
);

const showOlder = ref(false);
const shown = computed(() =>
  showOlder.value
    ? fromLink.value
    : fromLink.value.filter((play) => play.daysAgo < recentDays),
);
const hasOlder = computed(() =>
  plays.value.some((play) => play.daysAgo >= recentDays),
);

const count = (amount: number, word: string) =>
  `${amount} ${word}${amount === 1 ? "" : "s"}`;
const goals = computed(() =>
  shown.value.reduce((total, play) => total + play.goals, 0),
);

// Oldest day first
const bars = computed(() => {
  const days = Array.from({ length: recentDays }, (_, i) => {
    const daysAgo = recentDays - 1 - i;
    return {
      date: dayLabel(daysAgo, now.value, { month: "short", day: "numeric" }),
      plays: fromLink.value.filter((play) => play.daysAgo === daysAgo).length,
    };
  });
  const most = Math.max(1, ...days.map((day) => day.plays));
  return days.map((day) => ({
    ...day,
    height: `calc(var(--spacing-96) * ${day.plays / most})`,
  }));
});

const nearDays = ["Today", "Yesterday"];
const days = computed(() =>
  [...new Set(shown.value.map((play) => play.daysAgo))].map((daysAgo) => ({
    name: nearDays[daysAgo] ?? dayLabel(daysAgo, now.value),
    plays: shown.value.filter((play) => play.daysAgo === daysAgo),
  })),
);
</script>

<template>
  <main
    class="page-container flex flex-col gap-40 pt-48 pb-80 md:gap-48 md:pt-64 md:pb-96"
  >
    <h1 v-if="error" class="text-heading-32 md:text-heading-40">
      Couldn’t load the plays. Try again in a moment.
    </h1>
    <template v-else>
      <div class="grid gap-32 md:grid-cols-2 md:items-end md:gap-48">
        <div class="flex flex-col gap-8">
          <h1 class="text-heading-32 md:text-heading-40" aria-live="polite">
            {{ count(shown.length, "play") }}, {{ count(goals, "goal") }}
          </h1>
          <p class="max-w-text text-body-16 text-secondary">
            Who played the footer ball game in the last
            {{ showOlder ? keepPlaysDays : recentDays }} days. Only you can open
            this page.
          </p>
          <p class="text-label-14-medium text-tertiary">
            Times are in {{ zoneName(now) }}.
          </p>
        </div>
        <div class="flex flex-col gap-4 text-label-12-medium text-tertiary">
          <ol
            class="grid grid-cols-[repeat(14,minmax(0,1fr))] gap-4 text-center md:gap-8"
            :aria-label="`Plays per day, last ${recentDays} days`"
          >
            <li v-for="day in bars" :key="day.date" class="relative">
              <span class="sr-only">
                {{ day.date }}: {{ count(day.plays, "play") }}
              </span>
              <!-- Hover a bar to see its date -->
              <span
                class="flex h-120 flex-col justify-end gap-4 border-b border-default"
                :title="day.date"
                aria-hidden="true"
              >
                <span
                  v-if="day.plays"
                  class="text-label-12-semibold text-primary"
                >
                  {{ day.plays }}
                </span>
                <span
                  class="shrink-0 rounded-t-4 bg-accent"
                  :style="{ height: day.height }"
                />
              </span>
            </li>
          </ol>
          <p class="flex justify-between" aria-hidden="true">
            <span>{{ bars[0]?.date }}</span>
            <span>Today</span>
          </p>
        </div>
      </div>

      <UiChipGroup
        v-if="links.length > 2"
        v-model="link"
        :items="links"
        label="Filter by link"
      />

      <section v-for="day in days" :key="day.name">
        <h2 class="pb-8 text-body-16-semibold">{{ day.name }}</h2>
        <ul>
          <!-- Two lines on phones, one row of columns from tablets up -->
          <li
            v-for="(play, i) in day.plays"
            :key="i"
            class="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-16 border-t border-default py-16 text-label-14-medium text-secondary md:grid-cols-[5fr_3fr_3fr_4fr_5rem]"
          >
            <span class="text-body-16-semibold text-primary">
              {{ play.place }}
            </span>
            <span class="text-right md:order-1 md:text-left">
              {{ count(play.goals, "goal") }} from
              {{ count(play.kicks, "kick") }}
            </span>
            <span class="md:contents">
              <span>{{ play.device }}</span><span class="md:hidden">, </span
              ><span>{{ play.link }}</span>
            </span>
            <span class="text-right text-tertiary md:order-2">
              {{ play.time }}
            </span>
          </li>
        </ul>
      </section>

      <p v-if="!shown.length" class="text-body-16 text-secondary">
        No plays here yet. They show up after the first kick.
      </p>
      <UiButton
        v-if="hasOlder && !showOlder"
        variant="secondary"
        class="self-start"
        @click="showOlder = true"
      >
        Show older plays
      </UiButton>
    </template>
  </main>
</template>
