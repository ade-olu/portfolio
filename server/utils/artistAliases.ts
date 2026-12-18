// Short names some apps send, mapped to the name artists are known by
const aliases: Record<string, string> = {
  sdc: "Show Dem Camp",
};

export function knownArtistName(artist: string) {
  return aliases[matchKey(artist)] ?? artist;
}
