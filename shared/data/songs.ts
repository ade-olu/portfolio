import type { Song } from "../types/song";

// Songs with a preview, by the id in /api/preview/<id>
export const songs = {
  "rx-64": {
    title: "RX-64 (The Jungle)",
    artist: "Cruel Santino",
    deezer: 674404812,
    // Fallback only, its clip is the intro
    itunes: 1462393325,
  },
} satisfies Record<string, Song>;

export type SongId = keyof typeof songs;

export function isSongId(id: string): id is SongId {
  return Object.hasOwn(songs, id);
}
