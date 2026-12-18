// Album cover from Deezer, else the Cover Art Archive; null leaves the orange sleeve.
// Kept a day per song, so Deezer is asked once per song, not every 30s.
// A failed request throws and isn't kept, so the next one tries again.
export const songCover = defineCachedFunction(
  async (title: string, artist: string, releaseId?: string, album?: string) => {
    const tracks = await findDeezerTracks(title, artist, album);
    const cover = tracks.length
      ? await deezerAlbumCover(tracks, artist)
      : undefined;
    if (cover) return cover;
    if (releaseId)
      return `https://coverartarchive.org/release/${releaseId}/front-250`;
    return null;
  },
  {
    // New name, so cached single covers aren't reused
    name: "song-album-cover",
    maxAge: 60 * 60 * 24,
    getKey: (
      title: string,
      artist: string,
      _releaseId?: string,
      _album?: string,
    ) => songKey(title, artist),
  },
);
