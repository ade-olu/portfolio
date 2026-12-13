<script setup lang="ts">
import frame from "~/assets/footer/match-frame.svg";
import postLeft from "~/assets/footer/match-post-left.svg";
import postRight from "~/assets/footer/match-post-right.svg";
import glare from "~/assets/footer/match-screen-glare.svg";
import screenMask from "~/assets/footer/match-screen-mask.svg";
import screen from "~/assets/footer/match-screen.svg";

// Only Match is drawn for now; the idle icons come with the live footer data
const { score = [0, 0] } = defineProps<{
  state?: "match";
  score?: [number, number];
}>();

// 7-segment digits from ui/segment-digit (a top, clockwise, g middle), in a 7x12 cell
const segments = {
  a: { x: 0.96, y: 0, w: 5.08, h: 1.6 },
  b: { x: 5.4, y: 0.96, w: 1.6, h: 4.56 },
  c: { x: 5.4, y: 6.48, w: 1.6, h: 4.56 },
  d: { x: 0.96, y: 10.4, w: 5.08, h: 1.6 },
  e: { x: 0, y: 6.48, w: 1.6, h: 4.56 },
  f: { x: 0, y: 0.96, w: 1.6, h: 4.56 },
  g: { x: 0.96, y: 5.2, w: 5.08, h: 1.6 },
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

// Every digit goes compact (5 wide) once either score reaches 10
const digits = computed(() => {
  const compact = score.some((n) => n >= 10);
  const width = compact ? 5 : 7;
  const home = String(score[0]).split("");
  const away = String(score[1]).split("");
  const teamWidth = (team: string[]) =>
    team.length * width + (team.length - 1) * 1.2;
  const total = teamWidth(home) + 8 + teamWidth(away);
  let x = (36 - total) / 2;
  const placed: { x: number; digit: number }[] = [];
  const place = (team: string[]) =>
    team.forEach((d, i) => {
      placed.push({ x, digit: Number(d) });
      x += width + (i < team.length - 1 ? 1.2 : 0);
    });
  place(home);
  const dash = x + 2;
  x += 8;
  place(away);
  return { placed, dash, scale: width / 7 };
});
</script>

<template>
  <div class="relative block size-48 shrink-0" aria-hidden="true">
    <div class="absolute inset-[69.52%_77.14%_11.43%_19.05%]">
      <img :src="postLeft" alt="" class="size-full" />
    </div>
    <div class="absolute inset-[69.52%_19.05%_11.43%_77.14%]">
      <img :src="postRight" alt="" class="size-full" />
    </div>
    <div class="absolute inset-[11.43%_0_29.05%_0]">
      <img :src="frame" alt="" class="size-full" />
    </div>
    <div class="absolute inset-[12.86%_1.43%_30.48%_1.43%]">
      <img :src="screen" alt="" class="size-full" />
    </div>
    <svg
      viewBox="0 0 36 22"
      class="absolute top-[16.19%] left-[9.08%] h-1/2 w-[81.82%] text-(--orange-500)"
    >
      <g
        v-for="(d, i) in digits.placed"
        :key="i"
        :transform="`translate(${d.x} 5) scale(${digits.scale} 1)`"
      >
        <rect
          v-for="(s, name) in segments"
          :key="name"
          v-bind="{ x: s.x, y: s.y, width: s.w, height: s.h }"
          rx="0.64"
          fill="currentColor"
          :opacity="lit[d.digit]?.includes(name) ? 1 : 0.06"
        />
      </g>
      <rect
        :x="digits.dash"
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
