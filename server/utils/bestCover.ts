// An album, EP or single a song came out on
export interface Release {
  type?: "album" | "ep" | "single" | "compile";
  artist?: string;
  cover?: string;
}

// Lower is better: the artist's own album, then an EP, then anything else
function releaseRank(release: Release, artist: string) {
  const own = release.artist && hasArtist(release.artist, artist);
  if (own && release.type === "album") return 0;
  if (own && release.type === "ep") return 1;
  return 2;
}

// Album cover over the single's; ties go to the search order
export function bestCover(releases: Release[], artist: string) {
  const [best] = releases
    .filter((release) => release.cover)
    .sort((a, b) => releaseRank(a, artist) - releaseRank(b, artist));
  return best?.cover;
}
