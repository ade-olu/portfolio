<script setup lang="ts">
import frame from "~/assets/footer/match-frame.svg";
import postLeft from "~/assets/footer/match-post-left.svg";
import postRight from "~/assets/footer/match-post-right.svg";
import glare from "~/assets/footer/match-screen-glare.svg";
import screenMask from "~/assets/footer/match-screen-mask.svg";
import screen from "~/assets/footer/match-screen.svg";

const { score } = defineProps<{ score: [number, number] }>();

type Segment = { x: number; y: number; w: number; h: number };
type Cell = {
  width: number;
  radius: number;
  segments: Record<string, Segment>;
};

// ui/segment-digit Default (7x12) and Compact (5x12); a is the top, then clockwise, g the middle
const cells: Record<"default" | "compact", Cell> = {
  default: {
    width: 7,
    radius: 0.64,
    segments: {
      a: { x: 0.96, y: 0, w: 5.08, h: 1.6 },
      b: { x: 5.4, y: 0.96, w: 1.6, h: 4.56 },
      c: { x: 5.4, y: 6.48, w: 1.6, h: 4.56 },
      d: { x: 0.96, y: 10.4, w: 5.08, h: 1.6 },
      e: { x: 0, y: 6.48, w: 1.6, h: 4.56 },
      f: { x: 0, y: 0.96, w: 1.6, h: 4.56 },
      g: { x: 0.96, y: 5.2, w: 5.08, h: 1.6 },
    },
  },
  compact: {
    width: 5,
    radius: 0.52,
    segments: {
      a: { x: 0.78, y: 0, w: 3.44, h: 1.3 },
      b: { x: 3.7, y: 0.78, w: 1.3, h: 4.83 },
      c: { x: 3.7, y: 6.39, w: 1.3, h: 4.83 },
      d: { x: 0.78, y: 10.7, w: 3.44, h: 1.3 },
      e: { x: 0, y: 6.39, w: 1.3, h: 4.83 },
      f: { x: 0, y: 0.78, w: 1.3, h: 4.83 },
      g: { x: 0.78, y: 5.35, w: 3.44, h: 1.3 },
    },
  },
};
const lit = [
  "abcdef",
  "bc",
  "abged",
  "abgcd",
  "fgbc",
  "afgcd",
  "afgedc",
  "abc",
  "abcdefg",
  "abcdfg",
];

// Every digit goes compact once either score reaches 10
const board = computed(() => {
  const cell = score.some((n) => n >= 10) ? cells.compact : cells.default;
  const [home, away] = score.map((n) => String(n).split("").map(Number)) as [
    number[],
    number[],
  ];
  const teamWidth = (team: number[]) =>
    team.length * cell.width + (team.length - 1) * 1.2;
  let x = (36 - teamWidth(home) - 8 - teamWidth(away)) / 2;
  const place = (team: number[]) =>
    team.map((digit) => {
      const placed = { x, digit };
      x += cell.width + 1.2;
      return placed;
    });
  const homeDigits = place(home);
  const dash = x - 1.2 + 2;
  x = dash + 6;
  return { cell, teams: [homeDigits, place(away)], dash };
});

// A new goal flashes that side 3 times
const flashes = ref([0, 0]);
watch(
  () => [...score],
  (now, before) => {
    now.forEach((n, side) => {
      if (n !== before[side]) flashes.value[side]!++;
    });
  },
);
</script>

<template>
  <div class="absolute inset-0">
    <UiActivityIconLayer :src="postLeft" inset="69.52% 77.14% 11.43% 19.05%" />
    <UiActivityIconLayer :src="postRight" inset="69.52% 19.05% 11.43% 77.14%" />
    <UiActivityIconLayer :src="frame" inset="11.43% 0 29.05% 0" />
    <UiActivityIconLayer :src="screen" inset="12.86% 1.43% 30.48% 1.43%" />
    <svg
      viewBox="0 0 36 22"
      class="score absolute top-[16.19%] left-[9.08%] h-1/2 w-[81.82%] text-(--orange-500)"
    >
      <g
        v-for="(team, side) in board.teams"
        :key="`${side}-${flashes[side]}`"
        :class="{ flash: flashes[side] }"
      >
        <g v-for="(d, i) in team" :key="i" :transform="`translate(${d.x} 5)`">
          <rect
            v-for="(s, name) in board.cell.segments"
            :key="name"
            v-bind="{ x: s.x, y: s.y, width: s.w, height: s.h }"
            :rx="board.cell.radius"
            fill="currentColor"
            :opacity="lit[d.digit]?.includes(name) ? 1 : 0.06"
          />
        </g>
      </g>
      <rect
        :x="board.dash"
        y="10.2"
        width="4"
        height="1.6"
        rx="0.64"
        fill="currentColor"
      />
    </svg>
    <div
      class="absolute inset-[12.86%_35.72%_30.48%_1.43%]"
      :style="{
        maskImage: cssUrl(screenMask),
        maskSize: '154.55% 100%',
        maskRepeat: 'no-repeat',
      }"
    >
      <img :src="glare" alt="" class="size-full" />
    </div>
  </div>
</template>

<style scoped>
/* Figma Motion / Match, 4s: the digits flicker twice like an LED board; first they power on */
@media (prefers-reduced-motion: no-preference) {
  .score {
    animation:
      power-on 600ms ease-out both,
      flicker 4s 600ms infinite;
  }
  .flash {
    animation: flash 240ms 3;
  }
}

@keyframes power-on {
  0% {
    opacity: 0;
  }
  25% {
    opacity: 0.7;
  }
  40% {
    opacity: 0.15;
  }
  65% {
    opacity: 1;
  }
  78% {
    opacity: 0.5;
  }
  100% {
    opacity: 1;
  }
}

@keyframes flicker {
  76.5%,
  77.99%,
  80%,
  81.99% {
    opacity: 0.55;
  }
  0%,
  76.49%,
  78%,
  79.99%,
  82%,
  100% {
    opacity: 1;
  }
}

@keyframes flash {
  50% {
    opacity: 0.15;
  }
}
</style>
