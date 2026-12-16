<script setup lang="ts">
export interface CarouselSlide extends LightboxItem {
  description: string;
  // The whole page for the lightbox; the slide shows its top
  full?: string;
}

const {
  slides,
  title,
  nameInCaption = true,
  aspect = "aspect-[856/536]",
} = defineProps<{
  title: string;
  slides: CarouselSlide[];
  // Off when each description is a full sentence on its own
  nameInCaption?: boolean;
  // Slide shape; the page is cropped from the top
  aspect?: string;
}>();

const current = ref(0);
const caption = computed(() => {
  const slide = slides[current.value];
  if (!slide) return "";
  return nameInCaption
    ? `${slide.name}: ${slide.description}`
    : slide.description;
});
const fullPages = computed(() =>
  slides.map((slide) => ({ ...slide, src: slide.full ?? slide.src })),
);
const lightbox = useTemplateRef("lightbox");

// Wraps around at both ends
function go(step: number) {
  current.value = (current.value + step + slides.length) % slides.length;
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === "ArrowLeft") go(-1);
  if (event.key === "ArrowRight") go(1);
}

let startX: number | null = null;
function onTouchStart(event: TouchEvent) {
  startX = event.touches.length === 1 ? event.touches[0]!.clientX : null;
}
function onTouchEnd(event: TouchEvent) {
  const point = event.changedTouches[0];
  if (startX === null || !point) return;
  const dx = point.clientX - startX;
  if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  startX = null;
}
</script>

<template>
  <section
    class="flex flex-col gap-24"
    aria-roledescription="carousel"
    :aria-label="title"
    tabindex="0"
    @keydown="onKeydown"
  >
    <div
      class="@container overflow-hidden rounded-16 bg-subtle px-24 pt-24 md:px-48 md:pt-48"
      @touchstart.passive="onTouchStart"
      @touchend.passive="onTouchEnd"
    >
      <button
        type="button"
        class="relative block w-full overflow-hidden rounded-t-screen shadow-mockup"
        :class="aspect"
        :aria-label="`Open ${slides[current]?.name} larger`"
        @click="lightbox?.open(current, $event.currentTarget)"
      >
        <img
          v-for="(slide, i) in slides"
          :key="slide.src"
          :src="slide.src"
          :alt="i === current ? slide.alt : ''"
          :loading="i === 0 ? undefined : 'lazy'"
          class="absolute inset-0 size-full object-cover transition-opacity duration-240 ease-out motion-reduce:transition-none"
          :class="i === current ? 'opacity-100' : 'opacity-0'"
        />
      </button>
    </div>

    <div
      class="flex flex-col gap-24 md:flex-row md:items-start md:justify-between md:gap-32"
    >
      <div class="flex max-w-text flex-col gap-8">
        <h3 class="text-heading-24 text-primary">{{ title }}</h3>
        <p class="text-body-16 text-secondary">
          {{ caption }}
        </p>
      </div>
      <div class="flex shrink-0 items-center gap-16">
        <p
          class="flex-1 text-label-14-medium text-secondary md:flex-none"
          aria-live="polite"
        >
          {{ current + 1 }} of {{ slides.length }}
        </p>
        <UiButton variant="secondary" @click="go(-1)">Previous</UiButton>
        <UiButton variant="secondary" @click="go(1)">Next</UiButton>
      </div>
    </div>

    <UiLightbox ref="lightbox" :items="fullPages" />
  </section>
</template>
