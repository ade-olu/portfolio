<script setup lang="ts">
const { goal, hit } = defineProps<{ goal: PenaltyGoal; hit?: NetHit }>();

const { scene, front, back, columns, rows, hoops, cords } = goal;
const ground = front.y + front.height;

type Spot = [x: number, y: number];
const round = (value: number) => Math.round(value * 10) / 10;
const mix = (from: number, to: number, share: number) =>
  from + (to - from) * share;

// Nothing at both ends, where the net is tied, then quickly up to full
const tied = (share: number) =>
  Math.sin(Math.PI * Math.min(1, Math.max(0, share))) ** 0.35;

// Draws a spot toward the hit, as if the ball pushed the net back there
function pulled([x, y]: Spot, pull: number, reach: number) {
  if (!hit || !pull) return `${round(x)} ${round(y)}`;
  const toHitX = back.x + hit.x * back.width - x;
  const toHitY = back.y + hit.y * back.height - y;
  const near = Math.exp(-(toHitX ** 2 + toHitY ** 2) / reach ** 2);
  return `${round(x + toHitX * pull * near)} ${round(y + toHitY * pull * near)}`;
}

// A line bent by the pull at each point along it
function line(steps: number, at: (share: number) => string) {
  const points = Array.from({ length: steps + 1 }, (_, step) =>
    at(step / steps),
  );
  return `M${points.join("L")}`;
}

const backThreads = computed(() => {
  const pull = hit?.pull ?? 0;
  const steps = pull ? 16 : 1;
  const spot = (across: number, down: number) =>
    pulled(
      [back.x + back.width * across, back.y + back.height * down],
      pull * tied(across) * tied(down),
      back.height / 2,
    );
  let path = "";
  for (let column = 0; column <= columns; column++)
    path += line(steps, (share) => spot(column / columns, share));
  for (let row = 0; row <= rows; row++)
    path += line(steps * 2, (share) => spot(share, row / rows));
  return path;
});

// Sides and roof run from the posts to the back frame and only give in between
const sideThreads = computed(() => {
  const pull = (hit?.sides ?? 0) * 0.6;
  const steps = pull ? 6 : 1;
  const reach = front.height * 0.7;
  const spot = (across: number, down: number, depth: number) => {
    const x = mix(
      front.x + front.width * across,
      back.x + back.width * across,
      depth,
    );
    const y = mix(
      front.y + front.height * down,
      back.y + back.height * down,
      depth,
    );
    // Pegged to the ground too
    const loose = Math.min(1, (ground - y) / 60);
    return pulled([x, y], pull * tied(depth) * loose, reach);
  };

  let path = "";
  for (let row = 0; row <= rows; row++)
    for (const side of [0, 1])
      path += line(steps, (depth) => spot(side, row / rows, depth));
  for (let column = 1; column < columns; column++)
    path += line(steps, (depth) => spot(column / columns, 0, depth));
  for (const depth of hoops) {
    path += line(steps * 2, (share) => spot(0, 1 - share, depth));
    path += line(steps * 4, (share) => spot(share, 0, depth));
    path += line(steps * 2, (share) => spot(1, share, depth));
  }
  return path;
});

// Cords hold still at the top and follow their target at the bottom
const cordLines = computed(() => {
  const pull = (hit?.pull ?? 0) * 0.5;
  return cords
    .map(([x, top, bottom]) =>
      line(pull ? 6 : 1, (share) =>
        pulled([x, mix(top, bottom, share)], pull * share, back.height / 3),
      ),
    )
    .join("");
});
</script>

<template>
  <svg
    :viewBox="`0 0 ${scene.width} ${scene.height}`"
    class="overflow-visible"
    fill="none"
    aria-hidden="true"
  >
    <path :d="backThreads" stroke="var(--neutral-25)" stroke-opacity="0.2" />
    <path :d="sideThreads" stroke="var(--neutral-25)" stroke-opacity="0.12" />
    <path
      :d="cordLines"
      stroke="var(--neutral-200)"
      stroke-opacity="0.65"
      stroke-width="1.5"
    />
  </svg>
</template>
