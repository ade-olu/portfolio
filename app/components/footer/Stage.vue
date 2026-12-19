<script setup lang="ts">
import ballPattern from "~/assets/footer/ball-pattern.svg";
import ballShading from "~/assets/footer/ball-shading.svg";
import goalFrameMobile from "~/assets/footer/goal-frame-mobile.svg";
import goalFrame from "~/assets/footer/goal-frame.svg";
import netMaskMobile from "~/assets/footer/goal-net-mask-mobile.svg";
import netMask from "~/assets/footer/goal-net-mask.svg";
import netMeshMobile from "~/assets/footer/goal-net-mesh-mobile.svg";
import netMesh from "~/assets/footer/goal-net-mesh.svg";
import netMobile from "~/assets/footer/goal-net-mobile.svg";
import net from "~/assets/footer/goal-net.svg";

const stage = useTemplateRef("stage");
const ball = useTemplateRef("ball");
const pattern = useTemplateRef("pattern");
const { counts, addKick } = useKicks(stage);
const { zone, onClick, onPointerMove, onPointerLeave } = useBallGame(
  { stage, ball, pattern },
  addKick,
);
</script>

<template>
  <!-- Click near the ball to kick it; scoring comes with the goal step -->
  <div
    id="footer-game"
    ref="stage"
    class="relative flex h-[15rem] scroll-mt-[calc(var(--spacing-80)+1px)] flex-col justify-between border-t border-footer pt-24 select-none md:scroll-mt-[calc(var(--spacing-96)+1px)]"
    :class="{ 'cursor-pointer': zone }"
    @click="onClick"
    @pointermove="onPointerMove"
    @pointerleave="onPointerLeave"
  >
    <!-- Net sits behind the ball, the frame in front -->
    <div
      class="absolute right-0 bottom-0 hidden h-[6.75rem] w-96 overflow-hidden md:block"
      aria-hidden="true"
    >
      <img
        :src="net"
        alt=""
        class="absolute top-[0.171875rem] left-[0.1875rem] h-[6.4375rem] w-[5.640625rem] max-w-none"
      />
      <div
        class="absolute inset-y-0 left-[-6.75rem] w-[20.8125rem]"
        :style="{
          maskImage: cssUrl(netMask),
          maskPosition: '6.9375rem 0.171875rem',
          maskSize: '5.640625rem 6.4375rem',
          maskRepeat: 'no-repeat',
        }"
      >
        <div class="absolute inset-[-0.33%_-0.11%]">
          <img :src="netMesh" alt="" class="size-full max-w-none" />
        </div>
      </div>
    </div>
    <div
      class="absolute right-0 bottom-0 h-[5.625rem] w-80 overflow-hidden md:hidden"
      aria-hidden="true"
    >
      <img
        :src="netMobile"
        alt=""
        class="absolute top-[0.0625rem] left-[0.125rem] h-[5.5rem] w-[4.75rem] max-w-none"
      />
      <div
        class="absolute inset-y-0 left-[-5.625rem] w-[18.125rem]"
        :style="{
          maskImage: cssUrl(netMaskMobile),
          maskPosition: '5.75rem 0.0625rem',
          maskSize: '4.75rem 5.5rem',
          maskRepeat: 'no-repeat',
        }"
      >
        <div class="absolute inset-[-0.39%_-0.12%]">
          <img :src="netMeshMobile" alt="" class="size-full max-w-none" />
        </div>
      </div>
    </div>

    <div class="relative">
      <p class="text-label-14-semibold text-on-footer">Take a shot</p>
      <p class="text-label-14-medium text-on-footer-muted">
        <UiRollingNumber :value="counts.goals" />
        {{ counts.goals === 1 ? "goal" : "goals" }} from
        <UiRollingNumber :value="counts.kicks" />
        {{ counts.kicks === 1 ? "kick" : "kicks" }}. Barça would be proud.
      </p>
    </div>

    <div class="relative flex pl-64 md:justify-center md:pl-0">
      <button
        ref="ball"
        type="button"
        aria-label="Kick the ball"
        class="group relative size-48 origin-bottom touch-manipulation rounded-full"
      >
        <!-- Only the patches turn, the light stays still -->
        <span class="wobble block">
          <span ref="pattern" class="block">
            <img :src="ballPattern" alt="" class="size-48" draggable="false" />
          </span>
        </span>
        <img
          :src="ballShading"
          alt=""
          class="absolute inset-0 size-48"
          draggable="false"
        />
      </button>
    </div>

    <img
      :src="goalFrame"
      alt=""
      class="absolute right-0 bottom-0 hidden h-[6.75rem] w-96 md:block"
    />
    <img
      :src="goalFrameMobile"
      alt=""
      class="absolute right-0 bottom-0 h-[5.625rem] w-80 md:hidden"
    />
  </div>
</template>

<style scoped>
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  button:hover .wobble {
    animation: wobble 300ms ease-in-out;
  }
}

@keyframes wobble {
  25% {
    rotate: -6deg;
  }
  75% {
    rotate: 6deg;
  }
}
</style>
