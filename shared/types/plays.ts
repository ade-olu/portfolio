// One visitor's go at the footer game, kept for the private log
export interface Play {
  // When the first kick came in
  at: number;
  city?: string;
  // Two letters, like "NG"
  country?: string;
  device?: string;
  // The ?from= tag on the link they opened
  from?: string;
  kicks: number;
  goals: number;
}
