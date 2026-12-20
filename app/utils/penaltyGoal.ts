// The goal on the 404 page, in Figma pixels of each scene
interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface PenaltyGoal {
  scene: { width: number; height: number };
  // Between the posts, and the smaller frame at the back
  front: Box;
  back: Box;
  columns: number;
  rows: number;
  // Threads around the sides and roof, as shares of the way to the back
  hoops: number[];
  // Cords the targets hang from: x, top, bottom
  cords: [number, number, number][];
}

// Where the ball hit, from 0 to 1 across and down the back net, and how hard each part is pulled
export interface NetHit {
  x: number;
  y: number;
  pull: number;
  sides: number;
}

// Each target hangs from two cords
const pair = (
  x: number,
  apart: number,
  top: number,
  bottom: number,
): PenaltyGoal["cords"] => [
  [x - apart, top, bottom],
  [x + apart, top, bottom],
];

export const penaltyGoals: Record<"desktop" | "phone", PenaltyGoal> = {
  desktop: {
    scene: { width: 1280, height: 560 },
    front: { x: 256, y: 112, width: 768, height: 312 },
    back: { x: 312, y: 152, width: 656, height: 244 },
    columns: 41,
    rows: 15,
    hoops: [0.25, 0.5, 0.75],
    cords: [
      ...pair(376, 20, 112, 142),
      ...pair(904, 20, 112, 142),
      ...pair(376, 20, 258, 286),
      ...pair(640, 20, 112, 286),
      ...pair(904, 20, 258, 286),
    ],
  },
  phone: {
    scene: { width: 392, height: 560 },
    front: { x: 12, y: 128, width: 368, height: 240 },
    back: { x: 36, y: 150, width: 320, height: 202 },
    columns: 27,
    rows: 17,
    hoops: [1 / 3, 2 / 3],
    cords: [
      ...pair(88, 12, 128, 164),
      ...pair(304, 12, 128, 164),
      ...pair(88, 12, 242, 268),
      ...pair(196, 12, 128, 268),
      ...pair(304, 12, 242, 268),
    ],
  },
};
