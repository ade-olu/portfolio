<script setup lang="ts">
defineProps<{ sources: string[]; steps: PipelineStep[] }>();
</script>

<template>
  <!--
    Sources → steps, fitted to the panel: one row when wide (Figma desktop),
    sources above a row of steps in between, all stacked when narrow (Figma mobile)
  -->
  <figure v-reveal class="@container rounded-16 bg-subtle p-24 md:p-40">
    <div class="wide-row flex flex-col gap-16 @min-[40rem]:items-center">
      <ul class="sources flex flex-col gap-8" aria-label="Data sources">
        <li
          v-for="source in sources"
          :key="source"
          class="rounded-8 border border-default bg-page px-16 py-8 text-label-14-medium whitespace-nowrap text-primary"
        >
          {{ source }}
        </li>
      </ul>
      <UiIcon name="arrow-right" class="arrow self-center text-primary" />
      <ol class="steps flex flex-col gap-16">
        <li
          v-for="(step, i) in steps"
          :key="step.name"
          class="step flex flex-col gap-16"
        >
          <UiIcon
            v-if="i > 0"
            name="arrow-right"
            class="arrow self-center text-primary"
          />
          <div
            class="flex flex-1 flex-col gap-8 rounded-8 border border-default bg-page p-16"
          >
            <p class="text-body-16-semibold whitespace-nowrap text-primary">
              {{ step.name }}
            </p>
            <p class="text-label-12-caps whitespace-nowrap text-tertiary">
              {{ step.note }}
            </p>
          </div>
        </li>
      </ol>
    </div>
  </figure>
</template>

<style scoped>
/* Stacked: every arrow points down */
.arrow {
  rotate: 90deg;
}

/* In between: sources wrap in a row, then a row of steps */
@container (width >= 40rem) {
  /* Both rows fill the panel so their edges line up */
  .sources,
  .steps {
    align-self: stretch;
  }
  .sources {
    flex-direction: row;
    flex-wrap: wrap;
  }
  .sources > li {
    flex: 1 0 auto;
    text-align: center;
  }
  .steps,
  .step {
    flex-direction: row;
    align-items: center;
  }
  .step {
    flex: 1 1 auto;
  }
  .step .arrow {
    rotate: none;
  }
}

/* Wide: one row, sources stacked on the left */
@container (width >= 54.5rem) {
  .wide-row {
    flex-direction: row;
  }
  .sources,
  .steps {
    align-self: auto;
  }
  .sources {
    flex-direction: column;
  }
  .sources > li {
    flex: none;
    text-align: left;
  }
  .step {
    flex: none;
  }
  .arrow {
    rotate: none;
  }
}
</style>
