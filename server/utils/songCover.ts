// Album cover from Deezer (the album over the single), else the Cover Art
// Archive; null leaves the orange sleeve.
// Kept a day per song, so Deezer is asked once per song, not every 30s.
// A failed request throws and isn't kept, so the next one tries again.
export const songCover = defineCachedFunction(
  async (title: string, artist: string, releaseId?: string) => {
    const tracks = await findDeezerTracks(title, artist);
    const cover = tracks.length
      ? await deezerAlbumCover(tracks, artist)
      : undefined;
    if (cover) return cover;
    if (releaseId)
      return `https://coverartarchive.org/release/${releaseId}/front-250`;
    return null;
  },
  {
    // Renamed when covers switched to the album, so old single covers aren't reused
    name: "song-album-cover",
    maxAge: 60 * 60 * 24,
    getKey: (title: string, artist: string, _releaseId?: string) =>
      `${matchKey(artist)}-${matchKey(title)}`,
  },
);
