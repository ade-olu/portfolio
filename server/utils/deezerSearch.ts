interface DeezerTrack {
  id: number;
  title: string;
  preview?: string;
  artist: { name: string };
  album: { id: number; cover_medium?: string };
}

interface DeezerAlbum {
  record_type?: Release["type"];
  artist?: { name: string };
  cover_medium?: string;
}

async function searchDeezer(query: string, title: string, artist: string) {
  const found = await deezerApi<{ data: DeezerTrack[] }>("/search", {
    // Plain search: the artist:"" track:"" form misses some songs
    query: { q: query, limit: 10 },
  });

  return found.data.filter((track) =>
    isSameSong(
      { title, artist },
      { title: track.title, artist: track.artist.name },
    ),
  );
}

// Tracks whose title and primary artist both match.
// Throws when Deezer is down, so callers don't cache that as "no match".
export async function findDeezerTracks(
  title: string,
  artist: string,
  album?: string,
) {
  const name = titleNames(title).english[0];
  const tracks = await searchDeezer(`${artist} ${name}`, title, artist);
  if (tracks.length || !album) return tracks;
  // The album name narrows it when the title alone is too common, like "Ruger" by Ruger
  return searchDeezer(`${artist} ${name} ${album}`, title, artist);
}

export async function findDeezerTrack(
  title: string,
  artist: string,
  album?: string,
) {
  const [track] = await findDeezerTracks(title, artist, album);
  return track;
}

export async function deezerAlbumCover(
  title: string,
  artist: string,
  album?: string,
) {
  const tracks = await findDeezerTracks(title, artist, album);
  const albumIds = [...new Set(tracks.map((track) => track.album.id))].slice(
    0,
    5,
  );
  const albums = await Promise.all(
    albumIds.map((id) =>
      deezerApi<DeezerAlbum>(`/album/${id}`).catch(() => undefined),
    ),
  );
  const releases = albums.map((found) => ({
    type: found?.record_type,
    artist: found?.artist?.name,
    cover: found?.cover_medium,
  }));
  return bestCover(releases, artist) ?? tracks[0]?.album.cover_medium;
}
