export type GalleryId = "ui" | "illustrations" | "3d";

export interface GalleryScreen {
  src: string;
  alt: string;
}

export interface GalleryPiece {
  name: string;
  alt: string;
  src: string;
  // The whole page for the lightbox, when the tile shows only its top
  full?: string;
  // Tile shape (width / height); phones use phoneAspect when it differs
  aspect: number;
  phoneAspect?: number;
  // A screen on a colored panel (UI); without it the image fills the tile
  panel?: {
    color: string;
    // "flush" runs off the panel bottom, "whole" shows the screen with the inset all round
    fit: "flush" | "whole" | "phone";
  };
  // Several phone screens in one piece (LiveAccess); phones show the first two on the tile
  screens?: GalleryScreen[];
  // Where the piece sits on phones when the order differs from desktop
  phoneOrder?: number;
}

export interface Gallery {
  id: GalleryId;
  title: string;
  summary: string;
  pieces: GalleryPiece[];
  // Pieces per row: desktop from 744px, then phones
  rows: number[];
  phoneRows: number[];
}
