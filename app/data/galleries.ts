// Tab order on every gallery page
export const galleryIds: GalleryId[] = ["ui", "illustrations", "3d"];

export function isGalleryId(id: unknown): id is GalleryId {
  return galleryIds.includes(id as GalleryId);
}

export const galleries: Record<GalleryId, Gallery> = {
  ui: {
    id: "ui",
    title: "UI explorations",
    summary: "Concept screens I designed to try out ideas.",
    rows: [2, 2, 2, 1],
    phoneRows: [1, 1, 1, 1, 1, 1, 1],
    pieces: [
      {
        name: "Snkrs",
        alt: "Snkrs landing page with a sneaker photo and the headline Find your style",
        src: "/images/galleries/ui/snkrs.webp",
        full: "/images/galleries/ui/full/snkrs.webp",
        aspect: 632 / 474,
        panel: { color: "bg-gallery-snkrs", fit: "flush" },
      },
      {
        name: "JustVibe landing",
        alt: "JustVibe landing page with the headline Find your perfect vibe above a cassette player",
        src: "/images/galleries/ui/justvibe-landing.webp",
        aspect: 632 / 474,
        panel: { color: "bg-gallery-justvibe", fit: "whole" },
      },
      {
        name: "JustVibe player",
        alt: "JustVibe music player with a cassette tape and playback controls",
        src: "/images/galleries/ui/justvibe-player.webp",
        full: "/images/galleries/ui/full/justvibe-player.webp",
        aspect: 762 / 571,
        phoneAspect: 392 / 294,
        panel: { color: "bg-gallery-justvibe", fit: "flush" },
      },
      {
        name: "Wallet app",
        alt: "Wallet app home screen with a naira balance and recent transactions",
        src: "/images/galleries/ui/wallet-app.webp",
        aspect: 502 / 571,
        phoneAspect: 392 / 446,
        panel: { color: "bg-gallery-wallet", fit: "phone" },
      },
      {
        name: "TripVoyager",
        alt: "TripVoyager app home screen with categories and popular places",
        src: "/images/galleries/ui/tripvoyager.webp",
        aspect: 502 / 571,
        phoneAspect: 392 / 446,
        panel: { color: "bg-gallery-tripvoyager", fit: "phone" },
        phoneOrder: 5,
      },
      {
        name: "Ear1",
        alt: "Ear1 landing page in dark mode with the headline Talk to anyone and two phones",
        src: "/images/galleries/ui/ear1.webp",
        full: "/images/galleries/ui/full/ear1.webp",
        aspect: 762 / 571,
        phoneAspect: 392 / 294,
        panel: { color: "bg-gallery-ear1", fit: "flush" },
        phoneOrder: 4,
      },
      {
        name: "LiveAccess",
        alt: "Three LiveAccess screens: suggested events, event details and ticket selection",
        src: "/images/galleries/ui/liveaccess-home.webp",
        aspect: 1280 / 571,
        phoneAspect: 392 / 428,
        panel: { color: "bg-gallery-liveaccess", fit: "phone" },
        screens: [
          {
            src: "/images/galleries/ui/liveaccess-home.webp",
            alt: "LiveAccess home screen with categories and suggested events",
          },
          {
            src: "/images/galleries/ui/liveaccess-details.webp",
            alt: "LiveAccess event details for the Burna Boy I Told Them Tour",
          },
          {
            src: "/images/galleries/ui/liveaccess-ticket.webp",
            alt: "LiveAccess ticket selection with a seat map and price",
          },
        ],
      },
    ],
  },
  illustrations: {
    id: "illustrations",
    title: "Illustrations",
    summary: "Characters, scenes and icon sets I drew in vector.",
    rows: [2, 3, 2, 3],
    phoneRows: [1, 2, 1, 2, 1, 2, 1],
    pieces: [
      {
        name: "Astronaut",
        alt: "An astronaut standing on a red planet in space",
        src: "/images/galleries/illustrations/astronaut.webp",
        aspect: 5 / 4,
      },
      {
        name: "Desktop",
        alt: "A desk with a monitor, chair and drawers",
        src: "/images/galleries/illustrations/desktop.webp",
        aspect: 5 / 4,
      },
      {
        name: "Standing",
        alt: "A man standing with his hands on his hips",
        src: "/images/galleries/illustrations/standing.webp",
        aspect: 5 / 4,
      },
      {
        name: "Coding",
        alt: "A man coding on a laptop at a desk",
        src: "/images/galleries/illustrations/coding.webp",
        aspect: 5 / 4,
      },
      {
        name: "Coding 2",
        alt: "A man typing on a laptop at a desk",
        src: "/images/galleries/illustrations/coding-2.webp",
        aspect: 5 / 4,
      },
      {
        name: "Deadpool",
        alt: "Deadpool standing with his swords on his back",
        src: "/images/galleries/illustrations/deadpool.webp",
        aspect: 5 / 4,
      },
      {
        name: "macOS icons",
        alt: "Safari, Photos, Find My and App Store icons redrawn",
        src: "/images/galleries/illustrations/macos-icons.webp",
        aspect: 5 / 4,
      },
      {
        name: "One UI icons",
        alt: "Four app icons in the One UI style",
        src: "/images/galleries/illustrations/one-ui-icons.webp",
        aspect: 5 / 4,
      },
      {
        name: "Naruto",
        alt: "A line drawing of Naruto",
        src: "/images/galleries/illustrations/naruto.webp",
        aspect: 5 / 4,
      },
      {
        name: "Madara",
        alt: "Madara leaping forward with his fan",
        src: "/images/galleries/illustrations/madara.webp",
        aspect: 5 / 4,
      },
    ],
  },
  "3d": {
    id: "3d",
    title: "3D",
    summary: "Rooms and a house I modeled, lit and rendered in Blender.",
    rows: [2, 3],
    phoneRows: [1, 1, 1, 1, 1],
    pieces: [
      {
        name: "Living room",
        alt: "An isometric living room with a black sofa and a TV on the wall",
        src: "/images/galleries/3d/living-room.webp",
        aspect: 4 / 3,
      },
      {
        name: "Home office",
        alt: "An isometric home office with a desk, laptop and sofa",
        src: "/images/galleries/3d/home-office.webp",
        aspect: 4 / 3,
      },
      {
        name: "Kitchen",
        alt: "An isometric kitchen with a fridge, sink and stove",
        src: "/images/galleries/3d/kitchen.webp",
        aspect: 4 / 3,
      },
      {
        name: "House",
        alt: "A small house with a red roof on a blue background",
        src: "/images/galleries/3d/house.webp",
        aspect: 4 / 3,
      },
      {
        name: "Lounge",
        alt: "An isometric lounge with a corner sofa and a TV",
        src: "/images/galleries/3d/lounge.webp",
        aspect: 4 / 3,
      },
    ],
  },
};
