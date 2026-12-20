<script setup lang="ts">
import ballPattern from "~/assets/footer/ball-pattern.svg";
import ballShading from "~/assets/footer/ball-shading.svg";
import goalDesktop from "~/assets/not-found/goal-desktop.svg";
import goalPhone from "~/assets/not-found/goal-mobile.svg";
import stadiumDesktop from "~/assets/not-found/stadium-desktop.svg";
import stadiumMobile from "~/assets/not-found/stadium-mobile.svg";

// Each target links to a page; clicking one shoots the ball at it first
const targets = [
  { label: "FootySeasons", to: "/works/footyseasons", spot: "top left" },
  { label: "Work Design", to: "/works/workdesign", spot: "top right" },
  { label: "TalkEase", to: "/works/talkease", spot: "bottom left" },
  { label: "Home", to: "/", spot: "bottom middle" },
  { label: "Archive", to: "/#archive", spot: "bottom right" },
];

const root = useTemplateRef("root");
const { hitTarget, netHit, shoot } = usePenalty(root);

// The target gives way with the net, then swings back
const swing = computed(() => ({
  transform: `scale(${1 - (netHit.value?.pull ?? 0) * 0.4})`,
}));
</script>

<template>
  <div
    ref="root"
    class="scene relative overflow-hidden rounded-16 shadow-mockup select-none md:rounded-24"
  >
    <div class="pitch">
      <!-- The grass is behind the picture, so it can go darker in dark mode -->
      <div class="grass absolute inset-x-0 bottom-0 bg-(--green-700)">
        <div class="size-full bg-(--neutral-950) opacity-0 dark:opacity-40" />
      </div>
      <picture>
        <source media="(min-width: 33rem)" :srcset="stadiumDesktop" />
        <img
          :src="stadiumMobile"
          alt=""
          class="stadium absolute inset-0 size-full max-w-none"
          draggable="false"
        />
      </picture>

      <NotFoundGoalNet
        :goal="penaltyGoals.desktop"
        :hit="netHit"
        class="goal-net max-phone"
      />
      <NotFoundGoalNet
        :goal="penaltyGoals.phone"
        :hit="netHit"
        class="goal-net min-phone"
      />
      <!-- Posts and the missed shot, in front of the net -->
      <picture>
        <source media="(min-width: 33rem)" :srcset="goalDesktop" />
        <img
          :src="goalPhone"
          alt=""
          class="stadium absolute inset-0 size-full max-w-none"
          draggable="false"
        />
      </picture>
      <!-- Only measures the back of the goal -->
      <span data-net class="net" />

      <div class="missed flex items-center" aria-hidden="true">
        <span class="missed-ball relative block">
          <img :src="ballPattern" alt="" class="size-full" draggable="false" />
        </span>
        <span class="label text-heading-24">404</span>
      </div>

      <nav aria-label="Pages to shoot at">
        <ul>
          <!-- Capture, so the shot comes before the link opens the page -->
          <li
            v-for="target in targets"
            :key="target.to"
            class="target"
            :class="target.spot"
            @click.capture="shoot($event, target.to)"
          >
            <NuxtLink
              :to="target.to"
              class="group flex flex-col items-center rounded-8"
              draggable="false"
            >
              <svg
                data-disc
                :style="hitTarget === target.to && swing"
                viewBox="0 0 80 80"
                class="disc overflow-visible transition-[scale] duration-200 ease-lift group-hover:scale-105 motion-reduce:transition-none"
                aria-hidden="true"
              >
                <circle
                  cx="40"
                  cy="44"
                  r="40"
                  fill="var(--neutral-950)"
                  fill-opacity="0.35"
                />
                <circle cx="40" cy="40" r="40" fill="var(--neutral-25)" />
                <circle cx="40" cy="40" r="31.2" fill="var(--neutral-900)" />
                <circle cx="40" cy="40" r="21.6" fill="var(--neutral-25)" />
                <circle cx="40" cy="40" r="11.2" fill="var(--orange-500)" />
              </svg>
              <span
                class="label text-label-12-semibold min-[33rem]:text-label-14-semibold"
              >
                {{ target.label }}
              </span>
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <span data-ball-shadow class="ball-shadow" />
      <span data-ball class="ball pointer-events-none">
        <span data-ball-pattern class="block size-full">
          <img :src="ballPattern" alt="" class="size-full" draggable="false" />
        </span>
        <img
          :src="ballShading"
          alt=""
          class="absolute inset-0 size-full opacity-40"
          draggable="false"
        />
      </span>
    </div>

    <p class="board left-0 hidden xl:block" aria-hidden="true">Error 404</p>
    <p class="board right-0 hidden xl:block" aria-hidden="true">
      Page not found
    </p>
  </div>
</template>

<style scoped>
/* Sizes are Figma pixels times --u, which shrinks the scene on narrow screens.
   Phones show the 392 wide scene, wider screens the 1280 one with its sides cropped */
.scene {
  container-type: inline-size;
  background-color: var(--neutral-900);
}
.pitch {
  --u: calc(100cqw / 392);
  --grass: 240;
  --column: max(88 * var(--u), 16 * var(--u) + 3.8125rem);
  --row: 160;
  --row-gap: 104;
  --disc: calc(48 * var(--u));
  --ball: 56;
  --ball-top: 436;
  position: relative;
  left: 50%;
  width: calc(392 * var(--u));
  height: calc(560 * var(--u));
  translate: -50% 0;
}
/* Own layers, or the first kick redraws the whole crowd and freezes for a moment */
.stadium,
.goal-net,
.target,
.ball,
.ball-shadow {
  will-change: transform;
}
.grass {
  height: calc(var(--grass) * var(--u));
}
.goal-net {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.net {
  position: absolute;
  left: calc(36 * var(--u));
  top: calc(150 * var(--u));
  width: calc(320 * var(--u));
  height: calc(202 * var(--u));
}
.max-phone {
  display: none;
}

.label {
  border-radius: var(--radius-8);
  background-color: var(--neutral-900);
  color: var(--neutral-0);
  padding: 0 var(--spacing-8);
  white-space: nowrap;
}
.missed {
  position: absolute;
  left: calc(212 * var(--u));
  top: calc(48 * var(--u));
  gap: var(--spacing-8);
}
.missed-ball {
  width: calc(32 * var(--u));
  height: calc(32 * var(--u));
}

.target {
  position: absolute;
  z-index: 1;
  top: calc(var(--row) * var(--u));
  left: 50%;
  translate: -50% 0;
}
.target.bottom {
  top: calc((var(--row) + var(--row-gap)) * var(--u));
}
.target.left {
  left: var(--column);
}
.target.right {
  left: calc(100% - var(--column));
}
.disc {
  width: var(--disc);
  height: var(--disc);
  margin-bottom: var(--spacing-12);
}

.ball,
.ball-shadow {
  position: absolute;
  left: 50%;
  width: calc(var(--ball) * var(--u));
  margin-left: calc(var(--ball) * var(--u) / -2);
}
.ball {
  top: calc(var(--ball-top) * var(--u));
  height: calc(var(--ball) * var(--u));
}
.ball {
  z-index: 2;
}
.ball-shadow {
  top: calc((var(--ball-top) + var(--ball) * 0.88) * var(--u));
  height: calc(var(--ball) * 0.24 * var(--u));
  border-radius: 50%;
  background-color: var(--neutral-950);
  opacity: 0.4;
}

/* Halfway between the goal and the edge of the scene */
.board {
  position: absolute;
  top: 20rem;
  width: calc((100% - 48.75rem) / 2);
  text-align: center;
  color: var(--neutral-300);
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

@media (width < 33rem) {
  .target .label {
    padding-block: var(--spacing-4);
  }
}
@media (width < 24.5rem) {
  .disc {
    margin-bottom: var(--spacing-8);
  }
}

@media (min-width: 33rem) {
  .pitch {
    --u: min(0.0625rem, calc(100cqw / 860));
    --grass: 208;
    --column: calc(376 * var(--u));
    --row: 136;
    --row-gap: 144;
    --disc: calc(80 * var(--u));
    --ball: 72;
    --ball-top: 460;
    width: calc(1280 * var(--u));
  }
  .net {
    left: calc(312 * var(--u));
    top: calc(152 * var(--u));
    width: calc(656 * var(--u));
    height: calc(244 * var(--u));
  }
  .max-phone {
    display: block;
  }
  .min-phone {
    display: none;
  }
  .missed {
    left: calc(820 * var(--u));
    top: calc(40 * var(--u));
    gap: var(--spacing-12);
  }
  .missed-ball {
    width: calc(40 * var(--u));
    height: calc(40 * var(--u));
  }
}
@media (min-width: 64rem) {
  .label {
    padding: var(--spacing-4) var(--spacing-12);
  }
}
</style>
