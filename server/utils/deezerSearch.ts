interface DeezerTrack {
  id: number;
  title: string;
  preview?: string;
  artist: { name: string };
  album: { cover_medium?: string };
}

// Only a track whose title and primary artist both match, never a near miss.
// Throws when Deezer can't be reached, so callers don't keep that as "no match".
export async function findDeezerTrack(title: string, artist: string) {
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
  return found.data?.find(
    (track) =>
      matchKey(stripFeatures(track.title)) === wanted.title &&
      matchKey(track.artist.name) === wanted.artist,
  );
}
