interface SongName {
  title: string;
  artist: string;
}

// Fan uploads that name the anime instead of the artist
const realNames: Record<string, SongName> = {
  [songKey(
    "いつ逢えたら / Itsu Aetara / When can we meet",
    "Kimi wa Houkago Insomnia Opening Full",
  )]: { title: "いつ逢えたら - Itsu Aetara", artist: "aiko" },
};

export function realSongName(sent: SongName): SongName {
  return realNames[songKey(sent.title, sent.artist)] ?? sent;
}
