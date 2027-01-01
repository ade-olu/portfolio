<script setup lang="ts">
import ballPattern from "~/assets/footer/ball-pattern.svg";
import ballShading from "~/assets/footer/ball-shading.svg";
import goalFrameMobile from "~/assets/footer/goal-frame-mobile.svg";
import goalFrame from "~/assets/footer/goal-frame.svg";

const stage = useTemplateRef("stage");
const ball = useTemplateRef("ball");
const pattern = useTemplateRef("pattern");
const { counts, addKick, addGoal } = useKicks(stage);
const { play, prepareCheer } = useSound();
let cheer: ReturnType<typeof prepareCheer>;
// Slower than this is a drop, so no whoosh
const softestThrow = 0.15;
const {
  action,
  canReset,
  netBulge,
  isPhone,
  tally,
  showGoal,
  resetBall,
  onClick,
  onKeydown,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerLeave,
} = useBallGame(
  { stage, ball, pattern },
  {
    onLoad: () => (cheer = prepareCheer(loadGoalCrowd, goalCrowdLevel)),
    onKick(strength) {
      addKick();
      play("kick", strength);
    },
    onThrow(strength) {
      addKick();
      if (strength > softestThrow) play("throw", strength);
    },
    onGoal(strength) {
      addGoal();
      play("net", 0.5 + strength / 2);
      void cheer?.();
    },
    onFrameHit: (strength) => play("post", strength),
    onBounce: (strength) => play("bounce", strength),
  },
);

const tallyLine = computed(() => `You’re ${tally.goals} for ${tally.kicks}.`);
</script>

<template>
  <!-- Click near the ball to kick it or drag it to throw, into the goal if you can -->
  <div
    id="footer-game"
    ref="stage"
    class="relative flex h-[15rem] scroll-mt-[calc(var(--spacing-80)+1px)] flex-col justify-between border-t border-footer pt-24 select-none lg:scroll-mt-[calc(var(--spacing-96)+1px)]"
    :class="action === 'throw' ? 'cursor-grabbing' : action && 'cursor-pointer'"
    @click="onClick"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
    @pointerleave="onPointerLeave"
  >
    <!-- Net sits behind the ball, the frame in front -->
    <FooterGoalNet
      :shape="goalShapes.desktop"
      :bulge="isPhone ? stillNet : netBulge"
      class="absolute right-0 bottom-0 hidden h-[6.75rem] w-96 md:block"
    />
    <FooterGoalNet
      :shape="goalShapes.phone"
      :bulge="isPhone ? netBulge : stillNet"
      class="absolute right-0 bottom-0 h-[5.625rem] w-80 md:hidden"
    />

    <div class="relative">
      <p class="text-label-14-semibold text-on-footer">
        <template v-if="showGoal">
          <span class="text-(--orange-500)">Goal!</span> {{ tallyLine }}
        </template>
        <template v-else>Take a shot</template>
      </p>
      <span class="sr-only" aria-live="polite">
        {{ showGoal ? `Goal! ${tallyLine}` : "" }}
      </span>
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
        aria-keyshortcuts="ArrowLeft ArrowRight"
        class="group relative size-48 origin-bottom touch-manipulation rounded-full max-md:size-40"
        :class="{ 'motion-safe:cursor-grab': action && action !== 'throw' }"
        @keydown="onKeydown"
        @pointerdown="onPointerDown"
      >
        <!-- Only the patches turn, the light stays still -->
        <span class="wobble block">
          <span ref="pattern" class="block">
            <img
              :src="ballPattern"
              alt=""
              class="size-48 max-md:size-40"
              draggable="false"
            />
          </span>
        </span>
        <img
          :src="ballShading"
          alt=""
          class="absolute inset-0 size-full"
          draggable="false"
        />
      </button>
    </div>

    <!-- Only once the ball has stopped somewhere else; under the counter on phones -->
    <Transition
      enter-active-class="transition-opacity duration-200"
      enter-from-class="opacity-0"
      leave-active-class="transition-opacity duration-200"
      leave-to-class="opacity-0"
    >
      <UiPillButton
        v-if="canReset"
        class="absolute top-80 left-0 md:top-24 md:right-0 md:left-auto"
        @click.stop="resetBall"
        @pointermove.stop="onPointerLeave"
      >
        Reset ball
      </UiPillButton>
    </Transition>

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
