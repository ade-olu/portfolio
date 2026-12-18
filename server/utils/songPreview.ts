import type { PreviewTrack } from "#shared/types/song";

// Give up on a source after 4s
const timeout = 4000;

async function deezer(id: number) {
  const track = await $fetch<{ preview?: string }>(
    `https://api.deezer.com/track/${id}`,
    { headers: apiHeaders, timeout },
  );
  return track.preview || undefined;
}

async function itunes(id: number) {
  const found = await $fetch<{ results?: { previewUrl?: string }[] }>(
    "https://itunes.apple.com/lookup",
    // iTunes labels its JSON as JavaScript
    { query: { id }, headers: apiHeaders, timeout, parseResponse: JSON.parse },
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
