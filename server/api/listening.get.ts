import type { Listening } from "#shared/types/listening";

// Shared by every visitor for 30s; a failed lookup throws, so it isn't kept
const currentListening = defineCachedFunction(
  async (user: string): Promise<Listening | null> => {
    const listen = await latestListen(user);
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
  {
    name: "listening",
    maxAge: 30,
    swr: false,
    getKey: (user: string) => user,
  },
);

// null when ListenBrainz can't be reached, so the footer keeps what it shows
export default defineEventHandler((): Promise<Listening | null> | null => {
  const { listenbrainzUser } = useRuntimeConfig();
  if (!listenbrainzUser) return null;
  return currentListening(listenbrainzUser).catch(() => null);
});
