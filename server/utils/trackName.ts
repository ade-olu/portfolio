// Deezer hides these in some titles
const zeroWidthSpaces = /[\u200b\u2060\ufeff]/g;

// "Calm Down (with Selena Gomez)" → "Calm Down", "Heroes - 2017 Remaster" → "Heroes"
function stripExtras(title: string) {
  return title
    .replace(zeroWidthSpaces, "")
    .replace(
      /\s*[([]\s*(?:feat\.|ft\.|(?:feat|ft|featuring|with)\s)[^)\]]*[)\]]/gi,
      "",
    )
    .replace(/\s+-\s+(?:feat\.?|ft\.?|featuring)\s.*$/i, "")
    .replace(/\s+feat\..*?(?=\s+[([-]|$)/i, "")
    .replace(/\s+[([](?:\d{4} )?remaster(?:ed)?(?: \d{4})?[)\]]/i, "")
    .replace(/\s+-\s+(?:\d{4} )?remaster(?:ed)?(?: \d{4})?$/i, "")
    .trim();
}

// "Opening theme to SAKAMOTO DAYS" or "My Hero Academia Opening Theme Song"
const themeNote =
  /\b(?:opening|ending) theme to .*$|^.*\b(?:opening|ending) theme(?: song)?$/i;

// "走れSAKAMOTO – Opening theme to SAKAMOTO DAYS" → "走れSAKAMOTO"
function stripThemeNotes(title: string) {
  const [name = "", ...rest] = title.split(/\s+[-–—]\s+/);
  const others = rest.map((part) => part.replace(themeNote, "").trim());
  return [name, ...others.filter(Boolean)].join(" - ");
}

// "Make my story（TV size） - Make my story (TV Size)" → "Make my story (TV Size)"
function dropRepeat(title: string) {
  const parts = title.split(" - ");
  const end = parts.length;
  const key = (from: number, to: number) =>
    matchKey(parts.slice(from, to).join());
  for (let first = 0; first < end; first++)
    for (let second = first + 1; second < end; second++)
      if (key(first, second) && key(first, second) === key(second, end))
        return parts.toSpliced(first, second - first).join(" - ");
  return title;
}

// YouTube Music sends "Hacking to the Gate syphonic ver."
function fixTypos(title: string) {
  return title.replace(/\bsyphonic\b/i, "symphonic");
}

// Just the song's name, without credits, notes or repeats
export function cleanTitle(title: string) {
  return fixTypos(dropRepeat(stripThemeNotes(stripExtras(title))));
}

// "Rema & Selena Gomez" → ["Rema", "Selena Gomez"]
function artistNames(artist: string) {
  return artist
    .split(
      /\s*,\s*|\s+&\s+|\s+x\s+|\s+(?:feat\.?|ft\.?|featuring|starring)\s+/i,
    )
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

// Has letters from another alphabet, or Japan's wide ones like "Ｗ●ＲＫ"
export function isForeign(text: string) {
  return /(?!\p{Script=Latin})\p{L}|[Ａ-Ｚａ-ｚ]/u.test(text);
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

// "A-Q & M.I Abaga" and "Skirt&PUNPEE" have both, and "Earth, Wind & Fire" has itself
export function hasArtist(credit: string, artist: string) {
  return [credit, ...artistNames(credit), ...credit.split("&")].some(
    (name) => matchKey(knownArtistName(name)) === matchKey(artist),
  );
}

// Same title and artist, ignoring features, case, accents and punctuation
export function isSameSong(
  wanted: { title: string; artist: string },
  found: { title: string; artist: string },
) {
  const names = [wanted.title, ...titleNames(wanted.title).english];
  const foundTitle = titleKey(cleanTitle(found.title));
  return (
    names.some((name) => titleKey(name) === foundTitle) &&
    hasArtist(found.artist, wanted.artist)
  );
}

// Cache key for per-song lookups
export function songKey(title: string, artist: string) {
  return `${matchKey(artist)}-${matchKey(title)}`;
}
