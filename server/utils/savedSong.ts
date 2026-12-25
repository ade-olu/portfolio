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

const toListening = ({ endsAt: _, ...song }: SavedSong, on: boolean) =>
  ({ ...song, state: on ? "playing" : "last-played" }) satisfies Listening;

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

// Looks again for a cover or preview that wasn't found when the song was saved
export async function completeSong(song: Listening): Promise<Listening> {
  if (song.cover && song.previewId) return song;
  const { title, artist, state } = song;
  const found = await withCover({
    title,
    artist,
    playing: state === "playing",
  });
  const cover = song.cover ?? found.cover;
  const previewId = song.previewId ?? found.previewId;
  if (cover === song.cover && previewId === song.previewId) return song;

  // Another song may have come in since
  const current = await readSong();
  if (current?.title === title && current.artist === artist)
    await writeSong({ ...current, cover, previewId });
  return { ...song, cover, previewId };
}

// Still "playing" until it ends, or if it was on within the last playingForMs
export async function savedSong(
  playingForMs: number,
): Promise<Listening | null> {
  const found = await readSong();
  if (!found) return null;
  const { endsAt, state, playedAt = 0 } = found;
  const on = endsAt
    ? isSentSongOn(found)
    : state === "playing" && Date.now() - playedAt < playingForMs;
  return toListening(found, on);
}

// The song Pano sent, while it's on
export async function sentSongOn(): Promise<Listening | null> {
  const found = await readSong();
  return found && isSentSongOn(found) ? toListening(found, true) : null;
}
