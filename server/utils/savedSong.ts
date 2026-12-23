import type { Listening } from "#shared/types/listening";

interface SavedSong extends Listening {
  savedAt?: number;
}

const key = "last-song";
// Keeps the time of a song on repeat fresh
const saveAgainAfterMs = 2 * 60_000;
// About one song; after that it may have stopped
const countsAsPlayingMs = 5 * 60_000;
let saved = { song: "", at: 0 };

// Skips the write when this server just saved the same song
export async function saveSong({ playedAt, ...song }: Listening) {
  const now = Date.now();
  const text = JSON.stringify(song);
  if (text === saved.song && now - saved.at < saveAgainAfterMs) return;

  const latest: SavedSong = {
    ...song,
    playedAt: song.state === "playing" ? now : playedAt,
    savedAt: now,
  };
  await runCommand(["SET", key, JSON.stringify(latest)]);
  saved = { song: text, at: now };
}

// Still "playing" if it was a few minutes ago
export async function savedSong(): Promise<Listening | null> {
  const text = await runCommand<string | null>(["GET", key]);
  if (!text) return null;
  const { savedAt = 0, ...song }: SavedSong = JSON.parse(text);
  const justPlaying =
    song.state === "playing" && Date.now() - savedAt < countsAsPlayingMs;
  return { ...song, state: justPlaying ? "playing" : "last-played" };
}
