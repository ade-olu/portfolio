<script setup lang="ts">
const { time } = useMarylandTime();
</script>

<template>
  <!-- Centered on tablets, where text and stickers stack -->
  <section
    class="page-container grid gap-32 pt-40 pb-64 md:py-120 md:max-lg:justify-items-center lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-0 lg:py-80 min-[70rem]:grid-cols-[minmax(0,1fr)_28rem] min-[90rem]:grid-cols-[minmax(0,1fr)_33.75rem] min-[90rem]:py-120"
  >
    <div
      class="flex flex-col gap-24 md:w-fit md:gap-32 md:max-lg:items-center md:max-lg:text-center lg:self-center"
    >
      <!-- Phones stack so the time can’t make it jump -->
      <div
        class="flex flex-col items-start gap-16 md:flex-row md:flex-wrap md:items-center"
      >
        <UiStatusPill>Available for work</UiStatusPill>
        <p class="flex gap-8 text-label-12-caps">
          <span class="text-tertiary">Maryland, USA</span>
          <span class="text-primary">{{ time }}</span>
        </p>
      </div>

      <div class="flex flex-col gap-16 md:gap-24">
        <!-- Smaller on laptops so the buttons stay above the fold -->
        <h1
          class="text-display-40 text-primary xs:text-display-44 xs:whitespace-nowrap min-[23.4375rem]:text-display-48 min-[26.875rem]:text-display-56 md:text-display-72 lg:text-display-64 min-[90rem]:text-display-80"
        >
          I design and<br />
          <span class="text-accent">build</span> products.
        </h1>

        <div class="flex flex-col gap-32 md:gap-40">
          <p
            class="text-body-16 text-secondary md:w-[36rem] lg:w-[26rem] min-[90rem]:w-[28rem]"
          >
            I’m Oluwatobiloba Adegbaju, but you can call me Tobi. I’m a product
            designer and web developer who also works with data. I take ideas
            from a blank canvas to websites and apps that feel intuitive.
          </p>
          <!-- Phones: the two buttons share the row like Figma -->
          <div class="flex flex-wrap gap-16 md:max-lg:justify-center">
            <UiButton
              to="/#work"
              size="large"
              class="max-md:flex-1 max-md:px-16 max-xs:px-12"
            >
              View my work
            </UiButton>
            <UiButton
              to="#contact"
              variant="secondary"
              size="large"
              class="max-md:flex-1 max-md:px-16 max-xs:px-12"
            >
              Get in touch
            </UiButton>
          </div>
        </div>
      </div>
    </div>

    <!-- Fills the hero top to bottom like Figma -->
    <HomeStickers
      class="md:max-w-[37.5rem] md:max-lg:w-full lg:-my-80 lg:max-w-none lg:self-center min-[90rem]:-my-120"
    />
  </section>
</template>
