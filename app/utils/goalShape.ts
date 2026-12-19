// The goal in Figma pixels, from its top left corner
export const goalShapes = {
  desktop: {
    width: 96,
    height: 108,
    post: 6,
    tube: 3,
    roof: 40,
    mesh: 9,
    net: { left: 3, top: 2.75, right: 93.25, bottom: 105.75 },
  },
  phone: {
    width: 80,
    height: 90,
    post: 4,
    tube: 2,
    roof: 34,
    mesh: 8,
    net: { left: 2, top: 1, right: 78, bottom: 89 },
  },
} as const;

export type GoalShape = (typeof goalShapes)[keyof typeof goalShapes];

// How far the net is pushed out, and how high the ball hit it (0 = bar, 1 = floor)
export interface NetBulge {
  push: number;
  at: number;
}

export const stillNet: NetBulge = { push: 0, at: 0.5 };
