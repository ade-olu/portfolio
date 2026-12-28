# Portfolio

My personal site, which I designed in Figma and built with Nuxt. It has my
projects, case studies and design galleries, and a ball you can kick around in
the footer.

**Live:** [tobiadegbaju.com](https://tobiadegbaju.com)

<picture>
  <source
    media="(prefers-color-scheme: dark)"
    srcset=".github/home-dark.webp"
  />
  <img
    src=".github/home-light.webp"
    alt="The home page, with the headline I design and build products beside a collage of stickers"
  />
</picture>

## What's in it

- Case studies and projects, like FootySeasons, Work Design, TalkEase and Vect
- Galleries of my UI explorations, illustrations and 3D work
- A collage of stickers about me, with a vinyl that plays a song from one of my
  favorite albums
- A ball in the footer that you can kick or throw into the goal. It counts the
  kicks and goals from everyone who visits
- The song I'm listening to, or the score when Barça is playing
- A 404 page where you take a penalty to choose where to go next
- Light and dark mode, keyboard support and less motion for people who ask for
  it

## How I built it

I used Nuxt 4, Vue 3, TypeScript and Tailwind CSS 4, with the same color, type
and spacing names as my Figma file. Matter.js handles the physics of the footer
ball, and the sound effects are made in code with Web Audio, so there are no
audio files.

The song comes from ListenBrainz and the match from ESPN. Upstash Redis keeps
the kick and goal counts, and the site is hosted on Vercel.

## Running it

You'll need Node.js 24, but no API keys.

```bash
npm install        # install dependencies
npm run dev        # dev server at localhost:3000
npm run build      # production build
npm run preview    # serve the production build
npm run typecheck  # type check
npm run lint       # lint (npm run lint:fix to fix)
npm run format     # format with Prettier
```

## Folders

```
app/        Nuxt app: pages, components, composables, layouts, assets, data
server/     API routes and server utilities
shared/     types and data used by both app and server
public/     static files served as is
```
