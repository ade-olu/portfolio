<script setup lang="ts">
import { galleries, galleryIds } from "~/data/galleries";

defineProps<{ current: GalleryId }>();
</script>

<template>
  <nav aria-label="Galleries" class="flex flex-wrap gap-8">
    <UiChip
      v-for="id in galleryIds"
      :key="id"
      :to="`/designs/${id}`"
      :selected="id === current"
      filled
    >
      {{ galleries[id].title }}
      <span :class="id === current ? 'text-inverse-muted' : 'text-tertiary'">
        {{ galleries[id].pieces.length }}
      </span>
    </UiChip>
  </nav>
</template>
