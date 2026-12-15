import type { TooltipColor } from "./tooltip";

// Center x, center y, width, height in Figma px
export type StickerBox = [cx: number, cy: number, w: number, h: number];

export type StickerArt =
  | { kind: "photo"; src: string; dark?: string }
  | { kind: "polaroid"; src: string; alt: string }
  | { kind: "crest" | "sparkle" | "pin" };

export interface StickerTip {
  label: string;
  color: TooltipColor;
  pointer: "up" | "down";
  // Tooltip center x, pointer tip y
  desktop: [x: number, y: number];
  mobile: [x: number, y: number];
}

export interface Sticker {
  name: string;
  art: StickerArt;
  // Clockwise degrees
  tilt: number;
  desktop: StickerBox;
  mobile: StickerBox;
  tip?: StickerTip;
}
