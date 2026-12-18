// Cover from Deezer, else the Cover Art Archive; null leaves the orange sleeve.
// Kept a day per song, so Deezer is asked once per song, not every 30s.
// A failed request throws and isn't kept, so the next one tries again.
export const songCover = defineCachedFunction(
  async (title: string, artist: string, releaseId?: string) => {
    const track = await findDeezerTrack(title, artist);
    if (track?.album.cover_medium) return track.album.cover_medium;
    if (releaseId)
      return `https://coverartarchive.org/release/${releaseId}/front-250`;
    return null;
  },
  {
    name: "song-cover",
    maxAge: 60 * 60 * 24,
    getKey: (title: string, artist: string, _releaseId?: string) =>
      `${matchKey(artist)}-${matchKey(title)}`,
  },
);
