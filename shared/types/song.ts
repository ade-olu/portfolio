export interface Song {
  title: string;
  artist: string;
  // Track ids: Deezer first, iTunes as the fallback
  deezer?: number;
  itunes?: number;
}
