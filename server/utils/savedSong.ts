import type { Listening } from "#shared/types/listening";

const key = "last-song";
// Keeps the time of a song on repeat fresh
const saveAgainAfterMs = 5 * 60_000;
let saved = { song: "", at: 0 };

// Skips the write when this server just saved the same song
export async function saveSong({ state, playedAt, ...song }: Listening) {
  const now = Date.now();
  const text = JSON.stringify(song);
  if (text === saved.song && now - saved.at < saveAgainAfterMs) return;

  const lastPlayed: Listening = {
    ...song,
    state: "last-played",
    playedAt: state === "playing" ? now : playedAt,
  };
  await runCommand(["SET", key, JSON.stringify(lastPlayed)]);
  saved = { song: text, at: now };
}

export async function savedSong(): Promise<Listening | null> {
  const text = await runCommand<string | null>(["GET", key]);
  return text ? JSON.parse(text) : null;
}
