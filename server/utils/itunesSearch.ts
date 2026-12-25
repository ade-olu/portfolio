interface ItunesTrack {
  trackId: number;
  trackName: string;
  artistName: string;
  previewUrl?: string;
}

// Like Deezer: title and artist must match.
// Throws when iTunes is down, so callers don't cache that as "no match".
export async function findItunesTrack(title: string, artist: string) {
  const found = await itunesApi<{ results?: ItunesTrack[] }>(
    "https://itunes.apple.com/search",
    {
      query: { term: `${artist} ${title}`, entity: "song", limit: 10 },
    },
  );

  return found.results?.find((track) =>
    isSameSong(
      { title, artist },
      { title: track.trackName, artist: track.artistName },
    ),
  );
}
