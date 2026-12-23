import type { Listening } from "#shared/types/listening";

// Adds the cover and preview; a failed lookup just leaves them out
export async function withCover(listen: Listen): Promise<Listening> {
  const { title, artist, releaseId, album, playing, playedAt } = listen;
  const [cover, previewId] = await Promise.all([
    songCover(title, artist, releaseId, album).catch(() => null),
    songPreviewId(title, artist, album).catch(() => null),
  ]);
  return {
    state: playing ? "playing" : "last-played",
    title,
    artist,
    cover: cover ?? undefined,
    previewId: previewId ?? undefined,
    playedAt,
  };
}
