<script setup lang="ts">
const { links, arrows = true } = defineProps<{
  links: CaseStudyLink[];
  // Names (team, client) go without the arrow, so the list stays calm
  arrows?: boolean;
}>();

// The arrow stays on the line of the last word when a label wraps
const split = computed(() =>
  links.map((link) => {
    const i = link.label.lastIndexOf(" ");
    return {
      ...link,
      head: i === -1 ? "" : link.label.slice(0, i + 1),
      tail: link.label.slice(i + 1),
    };
  }),
);
</script>

<template>
  <!-- One link per line, arrow 4px after the label (Figma ui/meta-item Type=Link) -->
  <span class="flex flex-col items-start">
    <a
      v-for="link in split"
      :key="link.href"
      :href="link.href"
      target="_blank"
      class="transition-colors duration-200 hover:text-secondary"
    >
      {{ link.head
      }}<span class="whitespace-nowrap"
        >{{ link.tail
        }}<UiIcon
          v-if="arrows"
          name="arrow-up-right"
          class="ml-4 inline-block align-[-0.125em]"
      /></span>
    </a>
  </span>
</template>
