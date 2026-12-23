<script setup lang="ts">
const { surface = "page" } = defineProps<{
  locked?: boolean;
  surface?: "page" | "footer";
}>();

const pill = ref<HTMLElement>();
const map = ref("");
const filterId = `glass-${useId()}`;

// Each color bends a bit more than the last, which gives the rainbow edge
const channels = [
  { name: "red", bend: 20, matrix: "1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" },
  {
    name: "green",
    bend: 26,
    matrix: "0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0",
  },
  { name: "blue", bend: 32, matrix: "0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0" },
];

let observer: ResizeObserver | undefined;
onMounted(() => {
  // Only Chromium can bend the background, the rest keep the blur
  if (!("chrome" in window) || !pill.value) return;
  observer = new ResizeObserver(([entry]) => {
    const el = entry?.target as HTMLElement | undefined;
    if (!el?.offsetWidth) return;
    // Steps of 8 so the width transition doesn't redraw it every frame
    map.value = glassMap(Math.ceil(el.offsetWidth / 8) * 8, el.offsetHeight);
  });
  observer.observe(pill.value);
});
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <!-- The pill only; ui/CursorLayer moves it -->
  <span
    ref="pill"
    class="glass inline-flex items-center gap-8 rounded-full px-12 py-[0.375rem] text-label-12-medium whitespace-nowrap"
    :class="[
      surface === 'footer' ? 'is-footer' : 'is-page',
      { 'is-bent': map },
    ]"
    :style="map ? { '--glass-filter': `url(#${filterId})` } : undefined"
  >
    <svg v-if="map" class="absolute size-0" aria-hidden="true">
      <filter
        :id="filterId"
        x="0"
        y="0"
        width="100%"
        height="100%"
        color-interpolation-filters="sRGB"
      >
        <feImage :href="map" preserveAspectRatio="none" result="map" />
        <template v-for="channel in channels" :key="channel.name">
          <feDisplacementMap
            in="SourceGraphic"
            in2="map"
            :scale="channel.bend"
            xChannelSelector="R"
            yChannelSelector="G"
          />
          <feColorMatrix :values="channel.matrix" :result="channel.name" />
        </template>
        <feBlend in="red" in2="green" mode="screen" result="red-green" />
        <feBlend in="red-green" in2="blue" mode="screen" />
      </filter>
    </svg>
    <UiIcon v-if="locked" name="lock" />
    <slot />
  </span>
</template>

<style scoped>
/* Glass like adenekan.me, opaque enough to keep the text readable on any cover */
.glass {
  --shine: 16%;
  --rim: 30%;
  --edge-light: 60%;
  --edge-dim: 28%;
  --drop: 35%;
  background:
    linear-gradient(
      150deg,
      rgb(255 255 255 / var(--shine)),
      transparent 42%,
      transparent 70%,
      rgb(255 255 255 / 8%)
    ),
    color-mix(in srgb, var(--fill) 66%, transparent);
  box-shadow:
    inset 0 0 0 0.5px rgb(255 255 255 / var(--rim)),
    inset 1px 1px 1px -0.5px rgb(255 255 255 / var(--edge-light)),
    inset -1px -1px 1px -0.5px rgb(255 255 255 / var(--edge-dim)),
    0 1px 2px rgb(0 0 0 / var(--drop)),
    0 10px 22px -8px rgb(0 0 0 / var(--drop));
  -webkit-backdrop-filter: blur(12px) saturate(1.6);
  backdrop-filter: blur(12px) saturate(1.6);
}
.glass.is-bent {
  -webkit-backdrop-filter: var(--glass-filter) blur(1.5px) saturate(1.6);
  backdrop-filter: var(--glass-filter) blur(1.5px) saturate(1.6);
}
.is-page {
  --fill: var(--color-bg-inverse);
  color: var(--color-text-inverse);
}
.is-footer {
  --fill: var(--color-text-on-footer);
  color: var(--color-bg-footer);
}
/* The light pill needs a stronger shine to show */
.dark .glass,
.glass.is-footer {
  --shine: 35%;
  --rim: 55%;
  --edge-light: 90%;
  --edge-dim: 50%;
  --drop: 50%;
}
</style>
