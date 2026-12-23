const maxTextLength = 300;
// For songs sent without a length
const usualLengthMs = 4 * 60_000;
const maxLengthMs = 3 * 60 * 60_000;

export interface SentSong extends Listen {
  startedAt: number;
  endsAt: number;
}

const isText = (value: unknown): value is string =>
  typeof value === "string" &&
  value.trim() !== "" &&
  value.length <= maxTextLength;

function toSentSong(
  sent: Partial<ListenBrainzListen> | null,
  playing: boolean,
) {
  const track = sent?.track_metadata;
  if (!isText(track?.track_name) || !isText(track.artist_name)) return;
  const now = Date.now();
  // The song playing now comes without a time
  const startedAt = playing ? now : Number(sent?.listened_at) * 1000;
  if (!(startedAt > 0 && startedAt <= now + 60_000)) return;

  const length = Number(track.additional_info?.duration_ms) || usualLengthMs;
  const endsAt = startedAt + Math.min(Math.max(length, 0), maxLengthMs);
  const { track_name, artist_name, release_name } = track;
  const song = toListen(
    {
      listened_at: startedAt / 1000,
      track_metadata: {
        track_name,
        artist_name,
        release_name: isText(release_name) ? release_name : undefined,
      },
    },
    endsAt > now,
  );
  return { ...song, startedAt, endsAt };
}

// Pano sends one song, or a batch when it was offline
export function newestSentSong(body: unknown): SentSong | undefined {
  const { listen_type, payload } = (body ?? {}) as {
    listen_type?: string;
    payload?: Partial<ListenBrainzListen>[];
  };
  if (!Array.isArray(payload)) return;
  return payload
    .map((sent) => toSentSong(sent, listen_type === "playing_now"))
    .filter((song) => song !== undefined)
    .sort((a, b) => b.startedAt - a.startedAt)[0];
}
