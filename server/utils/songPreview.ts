import type { PreviewTrack } from "#shared/types/song";

async function deezer(id: number) {
  const track = await deezerApi<{ preview?: string }>(`/track/${id}`);
  return track.preview || undefined;
}

async function itunesStore(id: number, country?: string) {
  const found = await itunesApi<{ results?: { previewUrl?: string }[] }>(
    "https://itunes.apple.com/lookup",
    { query: { id, country } },
  );
  return found.results?.[0]?.previewUrl;
}

// Some songs are only in the Japanese store
async function itunes(id: number) {
  return (await itunesStore(id)) ?? itunesStore(id, "JP");
}

// Deezer first, iTunes if it fails
export async function songPreviewUrl(song: PreviewTrack) {
  if (song.deezer) {
    const url = await deezer(song.deezer).catch(() => undefined);
    if (url) return url;
  }
  if (song.itunes) return itunes(song.itunes).catch(() => undefined);
}
