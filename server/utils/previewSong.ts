import type { PreviewTrack } from "#shared/types/song";
import { isSongId, songs } from "#shared/data/songs";

// "do-me-nice" (a hero song), "deezer-123" or "itunes-456" → the track ids
export function previewSong(id: string): PreviewTrack | undefined {
  if (isSongId(id)) return songs[id];
  const [, service, trackId] = id.match(/^(deezer|itunes)-(\d+)$/) ?? [];
  if (!trackId) return;
  return service === "deezer"
    ? { deezer: Number(trackId) }
    : { itunes: Number(trackId) };
}

// The id for /api/preview/<id>: Deezer first, iTunes if Deezer has no preview.
// Kept a day per song; the track id is kept, never the expiring mp3 link.
export const songPreviewId = defineCachedFunction(
  async (title: string, artist: string): Promise<string | null> => {
    let deezerDown = false;
    const deezer = await findDeezerTrack(title, artist).catch(() => {
      deezerDown = true;
    });
    if (deezer?.preview) return `deezer-${deezer.id}`;
    const itunes = await findItunesTrack(title, artist);
    if (itunes?.previewUrl) return `itunes-${itunes.trackId}`;
    // Not kept as "no preview" while Deezer was unreachable
    if (deezerDown) throw new Error("Deezer unreachable");
    return null;
  },
  {
    name: "song-preview-id",
    maxAge: 60 * 60 * 24,
    getKey: (title: string, artist: string) =>
      `${matchKey(artist)}-${matchKey(title)}`,
  },
);
