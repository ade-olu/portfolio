# Portfolio

The personal site of Oluwatobiloba Adegbaju, a product designer and web
developer based in Maryland, USA. It holds projects, case studies, design
galleries and a footer you can play football in.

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

## Features

- **Projects and case studies:** FootySeasons, Work Design, TalkEase, Vect and
  more, with screenshots that open in a lightbox you can zoom and pan.
- **Galleries:** UI explorations, illustrations and 3D work.
- **Sticker collage:** Stickers lift on hover, and the vinyl plays a preview of
  a song.
- **Footer ball:** Kick or throw it into the goal. Kicks and goals are counted
  across every visitor.
- **Live footer:** The song I'm playing, or the Barça match when one is on.
- **404 page:** Take a penalty, and the target you hit opens its page.
- **Light and dark:** Follows your system until you pick one.
- **Accessible:** Works with a keyboard and screen readers, and respects reduced
  motion.

## Tech Stack

- **Nuxt 4 + Vue 3:** Pages, server rendering and API routes
- **TypeScript:** Strict, in the app and on the server
- **Tailwind CSS 4:** Styling, with tokens named after the Figma variables
- **Matter.js:** Physics for the footer ball
- **Web Audio:** Sound effects made in code, with no audio files
- **Upstash Redis:** Kick and goal counts, and the last song played
- **Vercel:** Hosting

## Live Data

| Source                                                          | Used for                                 |
| --------------------------------------------------------------- | ---------------------------------------- |
| [Pano Scrobbler](https://github.com/kawaiiDango/pano-scrobbler) | The song playing now, sent from my phone |
| [ListenBrainz](https://listenbrainz.org)                        | The song when Pano has nothing           |
| [Deezer](https://www.deezer.com) and iTunes                     | Album covers and 30-second previews      |
| ESPN                                                            | Barça match scores                       |

## Getting Started

Needs Node.js 24.

```bash
npm install        # install dependencies
npm run dev        # dev server at localhost:3000
npm run build      # production build
npm run preview    # serve the production build
npm run typecheck  # type check
npm run lint       # lint (npm run lint:fix to fix)
npm run format     # format with Prettier
```

The site runs without any keys. These turn on the live parts of the footer:

| Variable                                  | Turns on                        |
| ----------------------------------------- | ------------------------------- |
| `NUXT_LISTENBRAINZ_USER`                  | The music line                  |
| `NUXT_PANO_TOKEN`                         | Songs sent by Pano Scrobbler    |
| `KV_REST_API_URL` and `KV_REST_API_TOKEN` | Saved kick counts and last song |

## Project Structure

```
app/        Nuxt app: pages, components, composables, layouts, assets, data
server/     API routes and server utilities
shared/     types and data used by both app and server
public/     static files served as is
```
