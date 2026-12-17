export type GalleryId = "ui" | "illustrations" | "3d";

export interface GalleryPiece {
  name: string;
  alt: string;
}

export interface Gallery {
  id: GalleryId;
  title: string;
  summary: string;
  pieces: GalleryPiece[];
}
