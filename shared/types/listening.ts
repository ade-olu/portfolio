// The footer music line, from /api/listening
export interface Listening {
  state: "playing" | "last-played";
  title: string;
  artist: string;
  cover?: string;
  // For /api/preview/<id>; missing when no 30s preview matched
  previewId?: string;
}
