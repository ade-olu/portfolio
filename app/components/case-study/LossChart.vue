<script setup lang="ts">
const { risks } = defineProps<{ risks: CaseStudyRisk[] }>();

const largest = computed(() =>
  Math.max(...risks.map((r) => r.loss.today.amount)),
);
// Longest bar leaves room for its label (678 of 872 on desktop, 292 of 344 on phones)
function barWidth(amount: number) {
  return `calc(min(100% - 3.25rem, 42.375rem) * ${amount / largest.value})`;
}

const bars = (risk: CaseStudyRisk) => [
  { key: "today", ...risk.loss.today, color: "bg-(--color-text-tertiary)" },
  { key: "fix", ...risk.loss.withFix, color: "bg-accent" },
];
</script>

<template>
  <figure
    v-reveal
    class="flex flex-col gap-32 rounded-16 bg-subtle p-24 md:p-40"
  >
    <figcaption
      class="flex flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-24"
    >
      <span class="text-label-12-caps text-secondary">
        Expected yearly loss
      </span>
      <ul
        class="flex gap-24 text-label-14-medium text-secondary"
        aria-hidden="true"
      >
        <li class="flex items-center gap-8">
          <span
            class="size-12 rounded-[0.1875rem] bg-(--color-text-tertiary)"
          />Today
        </li>
        <li class="flex items-center gap-8">
          <span class="size-12 rounded-[0.1875rem] bg-accent" />With the fix
        </li>
      </ul>
    </figcaption>

    <dl class="flex flex-col gap-32">
      <div
        v-for="(risk, i) in risks"
        :key="risk.title"
        class="flex flex-col gap-8"
      >
        <dt class="flex items-start gap-8 text-body-16-semibold text-primary">
          <!-- One line tall, so the number centers on the first line when the title wraps -->
          <span class="flex h-[1.75rem] shrink-0 items-center">
            <CaseStudyRiskNumber :n="i + 1" class="size-24" />
          </span>
          {{ risk.title }}
        </dt>
        <dd
          v-for="bar in bars(risk)"
          :key="bar.key"
          class="flex items-center gap-8 text-label-14-semibold text-primary"
        >
          <span
            class="h-24 rounded-4"
            :class="bar.color"
            :style="{ width: barWidth(bar.amount) }"
          />
          <span>
            <span class="sr-only"
              >{{ bar.key === "today" ? "Today" : "With the fix" }}:</span
            >
            {{ bar.label }}
          </span>
        </dd>
      </div>
    </dl>
  </figure>
</template>
