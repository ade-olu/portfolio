<script setup lang="ts">
const { shape, bulge } = defineProps<{ shape: GoalShape; bulge: NetBulge }>();

const id = useId();
const { width, height, roof, mesh, net } = shape;

// Straight out from the slanted tube at the back
const slant = Math.atan2(net.bottom - net.top, net.right - roof);
const outward = { x: Math.sin(slant), y: -Math.cos(slant) };

const heightOnNet = (y: number) =>
  Math.min(1, Math.max(0, (y - net.top) / (net.bottom - net.top)));
const tubeX = (at: number) => roof + (net.right - roof) * at;

// Most where the ball hit, nothing at the bar and the floor
function backPush(at: number) {
  const nearHit = Math.exp(-(((at - bulge.at) / 0.45) ** 2));
  const tied = Math.sin(Math.PI * at) ** 0.35;
  return Math.max(-3, bulge.push * nearHit * tied);
}

// The side net is tied to every tube, so only its middle moves a little
function sidePush(at: number) {
  const nearHit = Math.exp(-(((at - bulge.at) / 0.5) ** 2));
  const most = bulge.push * 0.2 * Math.sin(Math.PI * at) * nearHit;
  const netWidth = tubeX(at) - net.left;
  return (x: number) => {
    const across = Math.min(1, Math.max(0, (x - net.left) / netWidth));
    return most * Math.sin(Math.PI * across);
  };
}

const round = (value: number) => Math.round(value * 10) / 10;
const point = (x: number, y: number, push: number) =>
  `${round(x + outward.x * push)} ${round(y + outward.y * push)}`;

// Diagonal threads both ways, bent by how far each point is pushed.
// Runs every frame while the net swings, so each row is worked out once
function threads(rowPush: (at: number) => (x: number) => number) {
  const steps = bulge.push ? 9 : 1;
  const rows = Array.from({ length: steps + 1 }, (_, step) => {
    const y = (height * step) / steps;
    return { y, pushAt: rowPush(heightOnNet(y)) };
  });
  const margin = bulge.push ? height / steps : Infinity;
  const isNearNet = (x: number) => x > -margin && x < width + 40 + margin;

  const thread = (startX: number, direction: 1 | -1) => {
    const points: string[] = [];
    for (const { y, pushAt } of rows) {
      const x = startX + y * direction;
      if (isNearNet(x)) points.push(point(x, y, pushAt(x)));
    }
    return points.length > 1 ? `M${points.join("L")}` : "";
  };

  let path = "";
  for (let x = -height; x < width + 48; x += mesh)
    path += thread(x, 1) + thread(x + height, -1);
  return path;
}

const side = `M${net.left} ${net.top}H${roof}L${net.right} ${net.bottom}H${net.left}Z`;
const sideThreads = computed(() => threads(sidePush));

const back = computed(() => {
  if (!bulge.push) return;
  const points = Array.from({ length: 25 }, (_, step) => {
    const at = step / 24;
    return point(
      tubeX(at),
      net.top + (net.bottom - net.top) * at,
      backPush(at),
    );
  });
  return {
    edge: `M${points.join("L")}`,
    threads: threads((at) => {
      const push = backPush(at) * 0.5;
      return () => push;
    }),
  };
});
</script>

<template>
  <svg
    :viewBox="`0 0 ${width} ${height}`"
    class="overflow-visible text-on-footer"
    fill="none"
    stroke="currentColor"
    aria-hidden="true"
  >
    <clipPath :id="`${id}-side`"><path :d="side" /></clipPath>
    <path :d="side" fill="currentColor" fill-opacity="0.03" stroke="none" />
    <path
      :d="sideThreads"
      stroke-opacity="0.2"
      :clip-path="`url(#${id}-side)`"
    />

    <!-- The back net, only seen while it's pushed out past the tube -->
    <template v-if="back">
      <clipPath :id="`${id}-back`"><path :d="`${back.edge}Z`" /></clipPath>
      <path
        :d="back.threads"
        stroke-opacity="0.12"
        :clip-path="`url(#${id}-back)`"
      />
      <path :d="back.edge" stroke-opacity="0.45" />
    </template>
  </svg>
</template>
