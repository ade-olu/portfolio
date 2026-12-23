import type { Listening } from "#shared/types/listening";

// The footer gives up after 3s
const answerWithinMs = 2500;
// About one song, for when ListenBrainz can't be reached
const playingForMs = 5 * 60_000;
// The gap between two songs
const gapMs = 60_000;

// Shared by every visitor for 5s; a failed lookup throws, so it isn't kept
const currentListen = defineCachedFunction(
  async (user: string) => (await latestListen(user)) ?? null,
  // No stale answers: after a quiet hour the old song would show first
  {
    name: "listen",
    maxAge: 5,
    swr: false,
    getKey: (user: string) => user,
  },
);

async function withCover(listen: Listen): Promise<Listening> {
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

// ListenBrainz logs songs late, so the one we last saw on can be newer
async function newerSavedSong({ playing, playedAt = 0 }: Listen) {
  if (playing) return null;
  const song = await savedSong(gapMs).catch(() => null);
  return song && (song.playedAt ?? 0) > playedAt ? song : null;
}

const wait = (ms: number) =>
  new Promise<null>((resolve) => setTimeout(() => resolve(null), ms));

// The saved song when ListenBrainz is down or slow, null when that fails too
export default defineEventHandler(async (event): Promise<Listening | null> => {
  const { listenbrainzUser } = useRuntimeConfig();
  if (!listenbrainzUser) return null;

  const outOfTime = wait(answerWithinMs);
  const lookup = currentListen(listenbrainzUser).catch((error) => {
    console.warn("ListenBrainz failed:", error?.cause ?? error);
    return null;
  });
  const newerSong = lookup.then((listen) => listen && newerSavedSong(listen));
  const fullLookup = lookup.then((listen) => listen && withCover(listen));
  // Slow lookups still finish, so the song and cover are ready for next time
  event.waitUntil(
    Promise.all([fullLookup, newerSong])
      .then(([song, newer]) => (song && !newer ? saveSong(song) : undefined))
      .catch(() => {}),
  );

  const listen = await Promise.race([lookup, outOfTime]);
  if (!listen) return savedSong(playingForMs).catch(() => null);

  const newer = await Promise.race([newerSong, outOfTime]);
  if (newer) return newer;

  const song = await Promise.race([fullLookup, outOfTime]);
  // A slow cover doesn't hold back the song; it comes with the next refresh
  return (
    song ?? {
      state: listen.playing ? "playing" : "last-played",
      title: listen.title,
      artist: listen.artist,
      playedAt: listen.playedAt,
    }
  );
});
