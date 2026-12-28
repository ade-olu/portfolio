export const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

// Part of the way from one number to another: 0 is from, 1 is to
export const mix = (from: number, to: number, progress: number) =>
  from + (to - from) * progress;

export const randomBetween = (min: number, max: number) =>
  min + Math.random() * (max - min);

export const roundToTenth = (value: number) => Math.round(value * 10) / 10;
