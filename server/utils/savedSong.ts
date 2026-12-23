import type { Listening } from "#shared/types/listening";

interface SavedSong extends Listening {
  // Only on songs sent by Pano: when the song ends
  endsAt?: number;
}

const key = "last-song";
// Not on every request, but often enough to know when a song was last on
const saveAgainAfterMs = 20_000;
// Pano sends the next song a few seconds after the last one ends
const sentGapMs = 15_000;
let saved = { song: "", at: 0 };

async function readSong(): Promise<SavedSong | null> {
  const text = await runCommand<string | null>(["GET", key]);
  return text ? JSON.parse(text) : null;
}

const writeSong = (song: SavedSong) =>
  runCommand(["SET", key, JSON.stringify(song)]);

const isSentSongOn = ({ endsAt = 0 }: SavedSong) =>
  Date.now() < endsAt + sentGapMs;

// A song found on ListenBrainz. While it plays, playedAt is when it was last seen on
export async function saveSong({ playedAt, ...song }: Listening) {
  const now = Date.now();
  const text = JSON.stringify(song);
  if (text === saved.song && now - saved.at < saveAgainAfterMs) return;

  // Pano is faster, so a song it sent wins while it's on
  const current = await readSong();
  if (current && isSentSongOn(current)) return;

  await writeSong({
    ...song,
    playedAt: song.state === "playing" ? now : playedAt,
  });
  saved = { song: text, at: now };
}

// A song sent by Pano; one older than the saved song is skipped
export async function saveSentSong(
  song: Listening,
  startedAt: number,
  endsAt: number,
) {
  const current = await readSong();
  if (current && (current.playedAt ?? 0) > startedAt) return;
  await writeSong({ ...song, playedAt: startedAt, endsAt });
}

// Still "playing" until it ends, or if it was on within the last playingForMs
export async function savedSong(
  playingForMs: number,
): Promise<Listening | null> {
  const found = await readSong();
  if (!found) return null;
  const { endsAt, ...song } = found;
  const on = endsAt
    ? isSentSongOn(found)
    : song.state === "playing" &&
      Date.now() - (song.playedAt ?? 0) < playingForMs;
  return { ...song, state: on ? "playing" : "last-played" };
}

// The song Pano sent, while it's on
export async function sentSongOn(): Promise<Listening | null> {
  const found = await readSong();
  if (!found || !isSentSongOn(found)) return null;
  const { endsAt: _, ...song } = found;
  return { ...song, state: "playing" };
}
