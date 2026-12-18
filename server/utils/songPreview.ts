import type { PreviewTrack } from "#shared/types/song";

async function deezer(id: number) {
  const track = await musicApi<{ preview?: string }>(
    `https://api.deezer.com/track/${id}`,
  );
  return track.preview || undefined;
}

async function itunes(id: number) {
  const found = await itunesApi<{ results?: { previewUrl?: string }[] }>(
    "https://itunes.apple.com/lookup",
    { query: { id } },
  );
  return found.results?.[0]?.previewUrl;
}

// Deezer first, iTunes if it fails
export async function songPreviewUrl(song: PreviewTrack) {
  if (song.deezer) {
    const url = await deezer(song.deezer).catch(() => undefined);
    if (url) return url;
  }
  if (song.itunes) return itunes(song.itunes).catch(() => undefined);
}
