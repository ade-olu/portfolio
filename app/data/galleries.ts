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
    pieces: [
      {
        name: "Snkrs",
        alt: "Snkrs landing page with a sneaker photo and the headline Find your style",
      },
      {
        name: "JustVibe landing",
        alt: "JustVibe landing page with the headline Find your perfect vibe above a cassette player",
      },
      {
        name: "JustVibe player",
        alt: "JustVibe music player with a cassette tape and playback controls",
      },
      {
        name: "Wallet app",
        alt: "Wallet app home screen with a naira balance and recent transactions",
      },
      {
        name: "TripVoyager",
        alt: "TripVoyager app home screen with categories and popular places",
      },
      {
        name: "Ear1",
        alt: "Ear1 landing page in dark mode with the headline Talk to anyone and two phones",
      },
      {
        name: "LiveAccess",
        alt: "Three LiveAccess screens: suggested events, event details and ticket selection",
      },
    ],
  },
  illustrations: {
    id: "illustrations",
    title: "Illustrations",
    summary: "Characters, scenes and icon sets I drew in vector.",
    pieces: [
      {
        name: "Astronaut",
        alt: "An astronaut standing on a red planet in space",
      },
      { name: "Desktop", alt: "A desk with a monitor, chair and drawers" },
      { name: "Standing", alt: "A man standing with his hands on his hips" },
      { name: "Coding", alt: "A man coding on a laptop at a desk" },
      { name: "Coding 2", alt: "A man typing on a laptop at a desk" },
      {
        name: "Deadpool",
        alt: "Deadpool standing with his swords on his back",
      },
      {
        name: "macOS icons",
        alt: "Safari, Photos, Find My and App Store icons redrawn",
      },
      { name: "One UI icons", alt: "Four app icons in the One UI style" },
      { name: "Naruto", alt: "A line drawing of Naruto" },
      { name: "Madara", alt: "Madara leaping forward with his fan" },
    ],
  },
  "3d": {
    id: "3d",
    title: "3D",
    summary: "Rooms and a house I modeled, lit and rendered in Blender.",
    pieces: [
      {
        name: "Living room",
        alt: "An isometric living room with a black sofa and a TV on the wall",
      },
      {
        name: "Home office",
        alt: "An isometric home office with a desk, laptop and sofa",
      },
      {
        name: "Kitchen",
        alt: "An isometric kitchen with a fridge, sink and stove",
      },
      {
        name: "House",
        alt: "A small house with a red roof on a blue background",
      },
      {
        name: "Lounge",
        alt: "An isometric lounge with a corner sofa and a TV",
      },
    ],
  },
};
