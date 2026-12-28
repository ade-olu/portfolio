// One 60 Hz physics step
export const frameMs = 1000 / 60;

// Turns uneven screen frames into steady physics steps
export function createPhysicsClock() {
  let lastTime = 0;
  let unplayedMs = 0;

  // Runs the steps that are due. Returns how far it is to the next one, from 0 to 1
  function advance(time: number, step: () => void) {
    // A slow frame catches up, a long pause doesn't
    unplayedMs += Math.min(64, time - (lastTime || time));
    lastTime = time;
    for (; unplayedMs >= frameMs; unplayedMs -= frameMs) step();
    return unplayedMs / frameMs;
  }

  function reset() {
    lastTime = 0;
    unplayedMs = 0;
  }

  return { advance, reset };
}

// Screen frames rarely line up with physics steps, so draw part of the way between two
export function blendPoses<Pose extends Record<string, number>>(
  from: Pose,
  to: Pose,
  progress: number,
) {
  const values = Object.entries(to).map(([key, value]) => [
    key,
    mix(from[key] ?? value, value, progress),
  ]);
  return Object.fromEntries(values) as Pose;
}
