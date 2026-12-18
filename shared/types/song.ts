export interface Song {
  title: string;
  artist: string;
  // Track ids: Deezer first, iTunes as the fallback
  deezer?: number;
  itunes?: number;
}

// Just the ids a preview needs
export type PreviewTrack = Pick<Song, "deezer" | "itunes">;
