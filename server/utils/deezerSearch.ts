interface DeezerTrack {
  id: number;
  title: string;
  preview?: string;
  artist: { name: string };
  album: { id: number; cover_medium?: string };
}

interface DeezerAlbum {
  record_type?: "album" | "ep" | "single" | "compile";
  artist?: { name: string };
  cover_medium?: string;
}

// Every track whose title and primary artist both match, never a near miss.
// Throws when Deezer can't be reached, so callers don't keep that as "no match".
export async function findDeezerTracks(title: string, artist: string) {
  const found = await $fetch<{ data?: DeezerTrack[] }>(
    "https://api.deezer.com/search",
    {
      // Plain search: the artist:"" track:"" form misses some songs
      query: { q: `${artist} ${title}`, limit: 10 },
      headers: apiHeaders,
      timeout: 4000,
    },
  );

  const wanted = { title: matchKey(title), artist: matchKey(artist) };
  return (found.data ?? []).filter(
    (track) =>
      matchKey(stripFeatures(track.title)) === wanted.title &&
      matchKey(track.artist.name) === wanted.artist,
  );
}

export async function findDeezerTrack(title: string, artist: string) {
  const [track] = await findDeezerTracks(title, artist);
  return track;
}

// Lower is better: the artist's own album, then an EP, then anything else
function releaseRank(album: DeezerAlbum | undefined, artist: string) {
  const own = album?.artist && matchKey(album.artist.name) === matchKey(artist);
  if (own && album?.record_type === "album") return 0;
  if (own && album?.record_type === "ep") return 1;
  return 2;
}

// The cover of the album the song is on, rather than its single's
export async function deezerAlbumCover(tracks: DeezerTrack[], artist: string) {
  const albumIds = [...new Set(tracks.map((track) => track.album.id))].slice(
    0,
    5,
  );
  const albums = await Promise.all(
    albumIds.map((id) =>
      $fetch<DeezerAlbum>(`https://api.deezer.com/album/${id}`, {
        headers: apiHeaders,
        timeout: 4000,
      }).catch(() => undefined),
    ),
  );
  // Search order breaks ties, so the first good match wins
  let best: DeezerAlbum | undefined;
  let bestRank = Infinity;
  for (const album of albums) {
    const rank = releaseRank(album, artist);
    if (album?.cover_medium && rank < bestRank) {
      best = album;
      bestRank = rank;
    }
  }
  return best?.cover_medium ?? tracks[0]?.album.cover_medium;
}
