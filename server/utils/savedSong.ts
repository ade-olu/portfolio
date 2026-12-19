import type { Listening } from "#shared/types/listening";

const key = "last-song";
let lastSaved = "";

// Skips the write when this server already saved the same song
export async function saveSong(song: Listening) {
  const text = JSON.stringify({ ...song, state: "last-played" });
  if (text === lastSaved) return;
  await runCommand(["SET", key, text]);
  lastSaved = text;
}

export async function savedSong(): Promise<Listening | null> {
  const text = await runCommand<string | null>(["GET", key]);
  return text ? JSON.parse(text) : null;
}
