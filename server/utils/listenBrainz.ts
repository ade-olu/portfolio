export interface ListenBrainzListen {
  // In seconds; missing on the song playing now
  listened_at?: number;
  track_metadata: {
    track_name: string;
    artist_name: string;
    release_name?: string;
    additional_info?: { duration_ms?: number; duration?: number };
    mbid_mapping?: {
      release_mbid?: string;
      artists?: { artist_credit_name: string }[];
    };
  };
}

export interface Listen {
  playing: boolean;
  title: string;
  artist: string;
  releaseId?: string;
  album?: string;
  playedAt?: number;
}

const api = "https://api.listenbrainz.org/1/user";

async function firstListen(url: string) {
  const found = await musicApi<{ payload: { listens: ListenBrainzListen[] } }>(
    url,
    // New connections often fail; it blocks anyone who retries too much
    { timeout: 10_000, retry: 2, retryDelay: 500 },
  );
  return found.payload.listens[0];
}

export function toListen(
  { track_metadata: track, listened_at: listenedAt }: ListenBrainzListen,
  playing: boolean,
) {
  // MusicBrainz's credit names the main artist better than splitting the text
  const credited = track.mbid_mapping?.artists?.[0]?.artist_credit_name;
  return {
    playing,
    ...realSongName({
      title: cleanTitle(track.track_name),
      artist: knownArtistName(credited ?? primaryArtist(track.artist_name)),
    }),
    releaseId: track.mbid_mapping?.release_mbid,
    album: track.release_name,
    playedAt: playing ? undefined : listenedAt && listenedAt * 1000,
  };
}

// Apps save a song about halfway through, so the last one can still be on.
// Covers "playing now" running out early, like after a pause.
function isStillOn({ track_metadata, listened_at = 0 }: ListenBrainzListen) {
  const { duration_ms, duration = 0 } = track_metadata.additional_info ?? {};
  return listened_at * 1000 + (duration_ms ?? duration * 1000) > Date.now();
}

// The song playing now, else the last one played; public data, no key
export async function latestListen(user: string): Promise<Listen | undefined> {
  const name = encodeURIComponent(user);
  const now = await firstListen(`${api}/${name}/playing-now`);
  if (now) return toListen(now, true);
  const last = await firstListen(`${api}/${name}/listens?count=1`);
  return last && toListen(last, isStillOn(last));
}
