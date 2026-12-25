// Album cover from Deezer, iTunes or the Cover Art Archive; null leaves the orange sleeve.
// Kept a day per song, so Deezer is asked once per song, not every 30s.
// If a request failed and nothing was found it throws, so the next one tries again.
export const songCover = defineCachedFunction(
  async (title: string, artist: string, releaseId?: string, album?: string) => {
    let failed = false;
    const onFail = () => {
      failed = true;
    };

    const cover =
      (await deezerAlbumCover(title, artist, album).catch(onFail)) ??
      (await itunesAlbumCover(title, artist).catch(onFail));
    if (cover) return cover;
    if (releaseId)
      return `https://coverartarchive.org/release/${releaseId}/front-250`;
    if (failed) throw new Error("Deezer or iTunes unreachable");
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
