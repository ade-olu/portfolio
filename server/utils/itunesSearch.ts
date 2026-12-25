interface ItunesTrack {
  trackId: number;
  trackName: string;
  artistName: string;
  collectionName?: string;
  // Only given when it isn't the song's artist
  collectionArtistName?: string;
  artworkUrl100?: string;
  previewUrl?: string;
}

// Like Deezer: title and artist must match.
// Throws when iTunes is down, so callers don't cache that as "no match".
export async function findItunesTracks(title: string, artist: string) {
  const name = titleNames(title).english[0];
  const found = await itunesApi<{ results?: ItunesTrack[] }>(
    "https://itunes.apple.com/search",
    {
      query: { term: `${artist} ${name}`, entity: "song", limit: 10 },
    },
  );

  return (found.results ?? []).filter((track) =>
    isSameSong(
      { title, artist },
      { title: track.trackName, artist: track.artistName },
    ),
  );
}

// iTunes only tells them apart at the end of the name
function releaseType(name = ""): Release["type"] {
  if (name.endsWith(" - Single")) return "single";
  if (name.endsWith(" - EP")) return "ep";
  return "album";
}

export async function itunesAlbumCover(title: string, artist: string) {
  const tracks = await findItunesTracks(title, artist);
  const releases = tracks.map((track) => ({
    type: releaseType(track.collectionName),
    artist: track.collectionArtistName ?? track.artistName,
    // iTunes links the 100px cover; bigger sizes work too
    cover: track.artworkUrl100?.replace("100x100", "250x250"),
  }));
  return bestCover(releases, artist);
}
