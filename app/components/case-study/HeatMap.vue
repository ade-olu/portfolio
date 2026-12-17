<script setup lang="ts">
const { risks } = defineProps<{ risks: CaseStudyRisk[] }>();

const ratings: RiskRating[] = ["Very low", "Low", "Medium", "High", "Extreme"];
// Likelihood runs top to bottom from Extreme
const rows = ratings.toReversed();

// Darker toward the top right: 6% orange in the corner, 10% more per step
function tint(likelihood: RiskRating, impact: RiskRating) {
  const steps = ratings.indexOf(likelihood) + ratings.indexOf(impact);
  return (6 + steps * 10) / 100;
}

const numbered = computed(() =>
  risks.map((risk, i) => ({ ...risk, n: i + 1 })),
);
function risksIn(likelihood: RiskRating, impact: RiskRating) {
  return numbered.value.filter(
    (r) => r.likelihood === likelihood && r.impact === impact,
  );
}

const summary = computed(() =>
  numbered.value
    .map(
      (r) =>
        `${r.n}. ${r.title}: likelihood ${r.likelihood}, impact ${r.impact}`,
    )
    .join(". "),
);
</script>

<template>
  <!-- Heat map with its legend below -->
  <figure
    v-reveal
    class="flex flex-col gap-32 rounded-16 bg-subtle p-24 md:p-40"
  >
    <div
      class="heat-map grid w-full max-w-[39rem] grid-cols-[3.75rem_1fr] gap-x-8 md:grid-cols-[4.5rem_1fr] md:gap-x-16"
      aria-hidden="true"
    >
      <p class="col-span-2 pb-16 text-label-12-caps text-secondary">
        Likelihood
      </p>
      <div class="grid grid-rows-5 gap-4">
        <span
          v-for="row in rows"
          :key="row"
          class="flex items-center justify-end text-label-14-medium text-secondary"
        >
          {{ row }}
        </span>
      </div>
      <div class="grid grid-cols-5 grid-rows-5 gap-4">
        <template v-for="row in rows" :key="row">
          <span
            v-for="col in ratings"
            :key="col"
            class="relative flex h-48 items-center justify-center gap-4 md:h-64"
          >
            <span
              class="absolute inset-0 rounded-[0.375rem] bg-accent"
              :style="{ opacity: tint(row, col) }"
            />
            <CaseStudyRiskNumber
              v-for="risk in risksIn(row, col)"
              :key="risk.n"
              :n="risk.n"
              class="relative size-[1.75rem] md:size-[2.25rem]"
            />
          </span>
        </template>
      </div>
      <!-- Small screens only fit the two ends of the scale -->
      <div
        class="col-start-2 flex justify-between pt-16 sm:grid sm:grid-cols-5 sm:gap-4"
      >
        <span
          v-for="(col, i) in ratings"
          :key="col"
          class="text-label-14-medium whitespace-nowrap text-secondary sm:flex sm:justify-center"
          :class="{ 'hidden sm:flex': i > 0 && i < ratings.length - 1 }"
        >
          {{ col }}
        </span>
      </div>
      <p
        class="col-start-2 flex items-center gap-4 pt-16 text-label-12-caps text-secondary"
      >
        Impact
        <UiIcon name="arrow-right" class="sm:hidden" />
      </p>
    </div>

    <figcaption class="flex flex-col gap-16">
      <span class="sr-only">{{ summary }}.</span>
      <ol class="flex flex-col gap-16" aria-hidden="true">
        <li
          v-for="risk in numbered"
          :key="risk.n"
          class="flex items-start gap-8 text-body-16-semibold text-primary"
        >
          <!-- Top aligned so a wrapped title keeps its number on the first line -->
          <CaseStudyRiskNumber :n="risk.n" class="size-[1.75rem]" />
          {{ risk.title }}
        </li>
      </ol>
      <p class="text-label-14-medium text-tertiary">
        Most likely rating for each risk
      </p>
    </figcaption>
  </figure>
</template>
