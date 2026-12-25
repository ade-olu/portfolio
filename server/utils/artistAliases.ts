// Names some apps send, mapped to the one artists are known by
const aliases: Record<string, string> = {
  sdc: "Show Dem Camp",
  itoukanako: "Ito Kanako",
};

export function knownArtistName(artist: string) {
  return aliases[matchKey(artist)] ?? artist;
}
