import type { Song } from "../types/song";

// Songs with a preview, by the id in /api/preview/<id>
export const songs = {
  "do-me-nice": {
    title: "Do Me Nice",
    artist: "Show Dem Camp",
    deezer: 3143388121,
    itunes: 1491006166,
  },
} satisfies Record<string, Song>;

export type SongId = keyof typeof songs;

export function isSongId(id: string): id is SongId {
  return Object.hasOwn(songs, id);
}
