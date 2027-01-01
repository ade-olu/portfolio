// The footer game's totals, shared by every visitor
export interface KickCounts {
  kicks: number;
  goals: number;
}

// What the footer sends: the new kicks, and which play they belong to
export interface KickBatch extends KickCounts {
  play: string;
  from?: string;
}
