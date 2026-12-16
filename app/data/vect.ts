// Vect project page copy from Figma
const images = "/images/vect";

export const links = {
  live: "https://vectstudio.vercel.app",
  github: "https://github.com/ade-olu/vect",
};

// The landing page until the screen recording is ready
export const cover: CaseStudyScreen = {
  src: `${images}/cover.webp`,
  alt: "The Vect landing page: “A creative tool for everyone”, a Start Drawing button and a tablet with a pencil sketch of mountains",
};

// Figma designs: the landing page runs off the panel, the editor is shown whole
export const designs = {
  landing: {
    src: `${images}/figma-landing.webp`,
    full: `${images}/full/figma-landing.webp`,
    name: "Landing page design in Figma",
    alt: "The Vect landing page designed in Figma, with the headline, a Start Drawing button and a tablet showing a sketch",
  },
  editor: {
    src: `${images}/figma-editor.webp`,
    full: `${images}/full/figma-editor.webp`,
    name: "Editor design in Figma",
    alt: "The Vect editor designed in Figma: drawing tools on the left, a blank canvas in the middle and stroke, opacity, undo, redo, clear and save on the right",
  },
} satisfies Record<string, CaseStudyScreen>;

// The built editor, then two close-ups of its panels
export const build = {
  shapes: {
    src: `${images}/editor-shapes.webp`,
    full: `${images}/full/editor-shapes.webp`,
    name: "Editor with the shapes menu",
    alt: "The built Vect editor with the shapes menu open next to the toolbar: line, rectangle, circle and triangle",
  },
  colorPicker: {
    src: `${images}/color-picker.webp`,
    name: "Color picker",
    alt: "The Vect color picker with a color field, hue and opacity sliders, a HEX value and saved colors",
  },
  strokeSize: {
    src: `${images}/stroke-size.webp`,
    name: "Stroke size and the right toolbar",
    alt: "The Vect stroke size slider set to 1.5, beside the right toolbar with stroke, opacity, undo, redo, clear and save",
  },
} satisfies Record<string, CaseStudyScreen>;
