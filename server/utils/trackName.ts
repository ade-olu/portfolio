// Deezer hides these in some titles
const zeroWidthSpaces = /[\u200b\u2060\ufeff]/g;

// "Calm Down (with Selena Gomez)" → "Calm Down"
export function stripFeatures(title: string) {
  return title
    .replace(zeroWidthSpaces, "")
    .replace(/\s*[([]\s*(?:feat\.?|ft\.?|featuring|with)\s[^)\]]*[)\]]/gi, "")
    .replace(/\s+-\s+(?:feat\.?|ft\.?|featuring)\s.*$/i, "")
    .trim();
}

// "Rema & Selena Gomez" → ["Rema", "Selena Gomez"]
function artistNames(artist: string) {
  return artist
    .split(/\s*,\s*|\s+&\s+|\s+x\s+|\s+(?:feat\.?|ft\.?|featuring)\s+/i)
    .map((name) => name.trim());
}

// "Rema & Selena Gomez" → "Rema"
export function primaryArtist(artist: string) {
  return artistNames(artist)[0] ?? artist;
}

// Lowercase, no accents or punctuation, for comparing names across services
export function matchKey(text: string) {
  return text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
}

// "A-Q & M.I Abaga" has "M.I. Abaga", and "Earth, Wind & Fire" has itself
export function hasArtist(credit: string, artist: string) {
  return [credit, ...artistNames(credit)].some(
    (name) => matchKey(name) === matchKey(artist),
  );
}

// Same title and artist, ignoring features, case, accents and punctuation
export function isSameSong(
  wanted: { title: string; artist: string },
  found: { title: string; artist: string },
) {
  return (
    matchKey(stripFeatures(found.title)) === matchKey(wanted.title) &&
    hasArtist(found.artist, wanted.artist)
  );
}

// Cache key for per-song lookups
export function songKey(title: string, artist: string) {
  return `${matchKey(artist)}-${matchKey(title)}`;
}
