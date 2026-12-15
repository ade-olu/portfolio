import type { SongId } from "../data/songs";
import type { HoverSound } from "./sound";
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
  // Tooltip center x, edge y of the lifted sticker under the tooltip
  desktop: [x: number, y: number];
  mobile: [x: number, y: number];
}

export interface Sticker {
  name: string;
  // Hash link, e.g. the ball to the footer game
  href?: string;
  art: StickerArt;
  // Plays on hover/focus
  sound?: HoverSound;
  // Click plays this song's preview
  song?: SongId;
  // Clockwise degrees
  tilt: number;
  desktop: StickerBox;
  mobile: StickerBox;
  tip?: StickerTip;
}
