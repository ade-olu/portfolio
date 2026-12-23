import type { Listening } from "#shared/types/listening";

const key = "last-song";
// Not on every request, but often enough to know when a song was last on
const saveAgainAfterMs = 20_000;
let saved = { song: "", at: 0 };

// While a song plays, playedAt is when it was last seen on
export async function saveSong({ playedAt, ...song }: Listening) {
  const now = Date.now();
  const text = JSON.stringify(song);
  if (text === saved.song && now - saved.at < saveAgainAfterMs) return;

  const latest: Listening = {
    ...song,
    playedAt: song.state === "playing" ? now : playedAt,
  };
  await runCommand(["SET", key, JSON.stringify(latest)]);
  saved = { song: text, at: now };
}

// Still "playing" if it was on within the last playingForMs
export async function savedSong(
  playingForMs: number,
): Promise<Listening | null> {
  const text = await runCommand<string | null>(["GET", key]);
  if (!text) return null;
  const song: Listening = JSON.parse(text);
  const justOn = Date.now() - (song.playedAt ?? 0) < playingForMs;
  return song.state === "playing" && !justOn
    ? { ...song, state: "last-played" }
    : song;
}
