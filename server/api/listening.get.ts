import type { Listening } from "#shared/types/listening";

// The footer gives up after 3s
const answerWithinMs = 2500;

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
      playedAt: listen.playedAt,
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

const wait = (ms: number) =>
  new Promise<null>((resolve) => setTimeout(() => resolve(null), ms));

// The saved song when ListenBrainz is down or slow, null when that fails too
export default defineEventHandler(async (event): Promise<Listening | null> => {
  const { listenbrainzUser } = useRuntimeConfig();
  if (!listenbrainzUser) return null;

  const lookup = currentListening(listenbrainzUser).catch(() => null);
  // A slow lookup still finishes, so its song is ready for the next visitor
  event.waitUntil(
    lookup.then((song) => song && saveSong(song)).catch(() => {}),
  );

  const song = await Promise.race([lookup, wait(answerWithinMs)]);
  return song ?? savedSong().catch(() => null);
});
