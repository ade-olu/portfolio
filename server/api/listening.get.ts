import type { Listening } from "#shared/types/listening";

// Shared by every visitor for 30s; null when nothing comes back
export default defineCachedEventHandler(
  async (): Promise<Listening | null> => {
    const { listenbrainzUser } = useRuntimeConfig();
    if (!listenbrainzUser) return null;

    const listen = await latestListen(listenbrainzUser).catch(() => undefined);
    if (!listen) return null;

    const [cover, previewId] = await Promise.all([
      songCover(
        listen.title,
        listen.artist,
        listen.releaseId,
        listen.album,
      ).catch(() => null),
      songPreviewId(listen.title, listen.artist, listen.album).catch(
        () => null,
      ),
    ]);

    return {
      state: listen.playing ? "playing" : "last-played",
      title: listen.title,
      artist: listen.artist,
      cover: cover ?? undefined,
      previewId: previewId ?? undefined,
    };
  },
  // No stale answers: after a quiet hour the old song would show first
  { name: "listening", maxAge: 30, swr: false },
);
