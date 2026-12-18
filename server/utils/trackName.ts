// "Calm Down (with Selena Gomez)" → "Calm Down"
export function stripFeatures(title: string) {
  return title
    .replace(/\s*[([]\s*(?:feat\.?|ft\.?|featuring|with)\s[^)\]]*[)\]]/gi, "")
    .replace(/\s+-\s+(?:feat\.?|ft\.?|featuring)\s.*$/i, "")
    .trim();
}

// "Rema & Selena Gomez" → "Rema"
export function primaryArtist(artist: string) {
  const [first] = artist.split(
    /\s*,\s*|\s+&\s+|\s+x\s+|\s+(?:feat\.?|ft\.?|featuring)\s+/i,
  );
  return (first ?? artist).trim();
}

// Lowercase, no accents or punctuation, for comparing names across services
export function matchKey(text: string) {
  return text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
}
