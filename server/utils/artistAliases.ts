// Names some apps send, mapped to the one artists are known by
const aliases: Record<string, string> = {
  sdc: "Show Dem Camp",
  santandave: "Dave",
  itoukanako: "Ito Kanako",
  幾田りら: "Lilas Ikuta",
  ꉈꀧꁄꍈꍈꀧꉈꉣꅔꎡꅔꁕꁄ: "MILLENNIUM PARADE",
};

export function knownArtistName(artist: string) {
  return aliases[matchKey(artist)] ?? artist;
}
