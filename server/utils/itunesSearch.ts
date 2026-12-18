interface ItunesTrack {
  trackId: number;
  trackName: string;
  artistName: string;
  previewUrl?: string;
}

// Same rule as Deezer: title and primary artist both match, never a near miss.
// Throws when iTunes can't be reached, so callers don't keep that as "no match".
export async function findItunesTrack(title: string, artist: string) {
  const found = await $fetch<{ results?: ItunesTrack[] }>(
    "https://itunes.apple.com/search",
    {
      query: { term: `${artist} ${title}`, entity: "song", limit: 10 },
      headers: apiHeaders,
      timeout: 4000,
      // iTunes labels its JSON as JavaScript
      parseResponse: JSON.parse,
    },
  );

  const wanted = { title: matchKey(title), artist: matchKey(artist) };
  return found.results?.find(
    (track) =>
      matchKey(stripFeatures(track.trackName)) === wanted.title &&
      matchKey(primaryArtist(track.artistName)) === wanted.artist,
  );
}
