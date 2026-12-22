<script lang="ts">
import ArrowLeft from "reicon-vue/icons/ArrowLeft";
import ArrowRight from "reicon-vue/icons/ArrowRight";
import ArrowRightUp from "reicon-vue/icons/ArrowRightUp";
import ArrowUp from "reicon-vue/icons/ArrowUp";
import Dribbble from "reicon-vue/icons/Dribbble";
import Github from "reicon-vue/icons/Github";
import Linkedin from "reicon-vue/icons/Linkedin";
import Lock from "reicon-vue/icons/Lock";
import Moon3 from "reicon-vue/icons/Moon3";
import Mute from "reicon-vue/icons/Mute";
import Pause from "reicon-vue/icons/Pause";
import Play from "reicon-vue/icons/Play";
import Sun from "reicon-vue/icons/Sun";
import VolumeUp from "reicon-vue/icons/VolumeUp";

// Reicon icons, same picks as the Figma icon/* components (size in px)
const icons = {
  "arrow-up-right": { icon: ArrowRightUp, weight: "Outline", size: 16 },
  "arrow-left": { icon: ArrowLeft, weight: "Outline", size: 16 },
  "arrow-right": { icon: ArrowRight, weight: "Outline", size: 16 },
  "arrow-up": { icon: ArrowUp, weight: "Outline", size: 16 },
  moon: { icon: Moon3, weight: "Outline", size: 16 },
  sun: { icon: Sun, weight: "Outline", size: 16 },
  lock: { icon: Lock, weight: "Filled", size: 16 },
  play: { icon: Play, weight: "Filled", size: 16 },
  pause: { icon: Pause, weight: "Filled", size: 16 },
  sound: { icon: VolumeUp, weight: "Outline", size: 16 },
  "sound-off": { icon: Mute, weight: "Outline", size: 16 },
  linkedin: { icon: Linkedin, weight: "Outline", size: 20 },
  github: { icon: Github, weight: "Outline", size: 20 },
  dribbble: { icon: Dribbble, weight: "Outline", size: 20 },
} as const;

export type IconName = keyof typeof icons;
</script>

<script setup lang="ts">
const { name, size } = defineProps<{ name: IconName; size?: number }>();

// rem so icons scale with the root font size like the rest of the tokens
const rem = computed(() => `${(size ?? icons[name].size) / 16}rem`);
</script>

<template>
  <component
    :is="icons[name].icon"
    :weight="icons[name].weight"
    :size="rem"
    class="shrink-0"
    aria-hidden="true"
  />
</template>
