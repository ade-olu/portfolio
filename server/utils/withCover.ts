import type { Listening } from "#shared/types/listening";

export const withoutCover = (listen: Listen): Listening => ({
  state: listen.playing ? "playing" : "last-played",
  title: listen.title,
  artist: listen.artist,
  playedAt: listen.playedAt,
});

// Adds the cover and preview; a failed lookup just leaves them out
export async function withCover(listen: Listen): Promise<Listening> {
  const { title, artist, releaseId, album } = listen;
  const [cover, previewId] = await Promise.all([
    songCover(title, artist, releaseId, album).catch(() => null),
    songPreviewId(title, artist, album).catch(() => null),
  ]);
  return {
    ...withoutCover(listen),
    cover: cover ?? undefined,
    previewId: previewId ?? undefined,
  };
}
