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

// Songs sent in English letters that only the Japanese store has
const japaneseNames: Record<string, { title: string; artist: string }> = {
  "kanoerana-tsukitohoshizora": {
    title: "月と星空 - 「トニカクカワイイ」ED",
    artist: "カノエラナ",
  },
};

async function searchItunes(
  query: string,
  title: string,
  artist: string,
  country?: string,
) {
  const found = await itunesApi<{ results?: ItunesTrack[] }>(
    "https://itunes.apple.com/search",
    { query: { term: query, entity: "song", limit: 10, country } },
  );

  return (found.results ?? []).filter((track) =>
    isSameSong(
      { title, artist },
      { title: track.trackName, artist: track.artistName },
    ),
  );
}

// Like Deezer: title and artist must match.
// Throws when iTunes is down, so callers don't cache that as "no match".
export async function findItunesTracks(title: string, artist: string) {
  const { original, english } = titleNames(title);
  const tracks = await searchItunes(`${artist} ${english[0]}`, title, artist);
  const japanese = japaneseNames[songKey(title, artist)] ?? {
    title: original,
    artist,
  };
  const query = `${japanese.artist} ${japanese.title}`;
  if (tracks.length || !isForeign(query)) return tracks;
  // The Japanese store lists songs by their original names
  return searchItunes(query, japanese.title, japanese.artist, "JP");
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
