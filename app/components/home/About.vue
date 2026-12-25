<template>
  <section
    id="about"
    class="page-container flex flex-col gap-24 py-80 md:gap-48 md:py-120"
  >
    <UiSectionHeading v-reveal>About</UiSectionHeading>
    <div v-reveal class="grid gap-40 lg:grid-cols-2 lg:gap-32">
      <p class="text-heading-32 text-primary md:text-heading-40">
        I came to design through code.
      </p>
      <div class="flex flex-col gap-40">
        <div class="prose-flow text-body-16 text-secondary">
          <p>
            I’m Tobi, a product designer and web developer. Early on, I had
            websites I wanted to build but no one to design them, so I learned
            to do it myself, one pixel at a time. Now I do both, often on the
            same project.
          </p>
          <p>
            Every idea starts as a mix of overthinking, research, inspiration
            from anywhere and sometimes a quick sketch. It usually ends with me
            nudging a button 2px until it feels right.
          </p>
          <p>
            There’s always music on while I work, and if Barça is playing, I’m
            probably not working.
          </p>
        </div>
        <dl class="grid grid-cols-2 gap-x-24 gap-y-32 md:gap-x-32">
          <UiMetaItem label="Based in">Maryland, USA</UiMetaItem>
          <UiMetaItem label="Open to">
            Design, web, IT and analyst roles
          </UiMetaItem>
          <UiMetaItem label="Education">
            B.S. Information Science<br />University of Maryland
          </UiMetaItem>
          <UiMetaItem label="Off the clock">
            <span class="text-balance">
              Football, music, movies, anime and games
            </span>
          </UiMetaItem>
        </dl>
      </div>
    </div>
  </section>
</template>
