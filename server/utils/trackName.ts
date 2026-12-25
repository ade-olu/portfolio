// Deezer hides these in some titles
const zeroWidthSpaces = /[\u200b\u2060\ufeff]/g;

// "Calm Down (with Selena Gomez)" → "Calm Down"
export function stripFeatures(title: string) {
  return title
    .replace(zeroWidthSpaces, "")
    .replace(/\s*[([]\s*(?:feat\.?|ft\.?|featuring|with)\s[^)\]]*[)\]]/gi, "")
    .replace(/\s+-\s+(?:feat\.?|ft\.?|featuring)\s.*$/i, "")
    .replace(/\s+feat\..*?(?=\s+[([-]|$)/i, "")
    .trim();
}

// YouTube Music sends "Hacking to the Gate syphonic ver."
export function fixTypos(title: string) {
  return title.replace(/\bsyphonic\b/i, "symphonic");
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
    .normalize("NFC")
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, "");
}

// "TV Size Ver." is the same as "TV Size Version"
function titleKey(title: string) {
  return matchKey(title.replace(/\bver\b/gi, "version"));
}

// Has letters from another alphabet, like Japanese
export function isForeign(text: string) {
  return /(?!\p{Script=Latin})\p{L}/u.test(text);
}

// Some titles start with the original name: "けっかおーらい - Kekka Orai", "01 - ZERO ICHI"
export function titleNames(title: string) {
  const [first = "", ...rest] = title.split(" - ");
  if (!rest.length || !(isForeign(first) || /^\d+$/.test(first)))
    return { original: title, english: [title] };
  // The English name can come twice, so each ending counts
  const english = rest.map((_, index) => rest.slice(index).join(" - "));
  return { original: first, english };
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
  const names = [wanted.title, ...titleNames(wanted.title).english];
  const foundTitle = titleKey(stripFeatures(found.title));
  return (
    names.some((name) => titleKey(name) === foundTitle) &&
    hasArtist(found.artist, wanted.artist)
  );
}

// Cache key for per-song lookups
export function songKey(title: string, artist: string) {
  return `${matchKey(artist)}-${matchKey(title)}`;
}
