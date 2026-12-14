<script setup lang="ts">
import type { IconName } from "~/components/ui/Icon.vue";

const { icon, label, href } = defineProps<{
  icon: IconName;
  label: string;
  href?: string;
}>();
</script>

<template>
  <!-- Round 48 button for toggles and social links -->
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :type="href ? undefined : 'button'"
    :aria-label="label"
    class="inline-flex size-48 shrink-0 press items-center justify-center rounded-full border border-default text-primary hover:bg-subtle"
  >
    <UiIcon :name="icon" :size="20" />
  </component>
</template>
