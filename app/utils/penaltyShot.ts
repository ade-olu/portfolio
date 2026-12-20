// The shot on the 404 page, seen from behind the ball. Gravity, spin, squash and
// the net spring match the footer ball (ballWorld.ts); speeds are per 60 Hz frame
const footerBall = 48;
const gravity = 0.278;
const squashFrames = 5.4;
const netSpring = 0.05;
const netDamping = 0.06;
// How fast the back net drags the sides and roof along
const sidesFollow = 0.12;
const sidesDamping = 0.14;

const flightFrames = 34;
// Air slows the ball a little on the way
const drag = 0.985;
const mostSpin = 0.3;
// What's left of the speed after the target and after each landing
const offTarget = { back: -0.24, side: -0.45, up: 0.2 };
const bounce = 0.5;
const rollSlowdown = 0.975;

export interface ShotSetup {
  // Ball size on screen before the kick
  size: number;
  // Screen distance from the ball to the target; up is negative
  targetX: number;
  targetY: number;
  // Screen distance from the ball to the ground under the target
  groundY: number;
}

const mix = (from: number, to: number, progress: number) =>
  from + (to - from) * progress;

// Depth runs from 0 at the spot to 1 at the target, where the ball looks half as big
const sizeAt = (depth: number) => 1 / (1 + depth);

export function createPenaltyShot(setup: ShotSetup) {
  const { size, targetX, targetY, groundY } = setup;
  const radius = size / 2;
  const fall = gravity * (size / footerBall);
  // The ground climbs toward the horizon as it gets farther away
  const horizon = groundY / (1 - sizeAt(1));
  const target = {
    side: targetX / sizeAt(1),
    height: (groundY - targetY) / sizeAt(1),
  };
  // Curls out, then back in to the target; down the middle it goes a little right
  const curl = target.side * 0.14 || size * 0.6;
  const lift = target.height / flightFrames + (fall * flightFrames) / 2;

  let frames = 0;
  let hasHit = false;
  let place = { side: 0, height: 0, depth: 0 };
  let speed = { side: 0, height: 0, depth: 0 };
  let angle = 0;
  let spin = Math.sign(target.side || 1) * mostSpin;
  // 1 right at contact, 0 when the ball is round again
  let squash = 1;
  let net = 0;
  let netSpeed = 0;
  let sides = 0;
  let sidesSpeed = 0;

  function fly() {
    frames++;
    const way = (1 - drag ** frames) / (1 - drag ** flightFrames);
    const next = {
      side: target.side * way + curl * 4 * way * (1 - way),
      height: lift * frames - (fall * frames ** 2) / 2,
      depth: way,
    };
    speed = {
      side: next.side - place.side,
      height: next.height - place.height,
      depth: next.depth - place.depth,
    };
    place = next;
    if (frames < flightFrames) return false;

    hasHit = true;
    speed = {
      side: speed.side * offTarget.side,
      height: speed.height * offTarget.up,
      depth: speed.depth * offTarget.back,
    };
    spin *= -0.4;
    netSpeed = 0.6 * Math.sqrt(netSpring);
    return true;
  }

  // Off the target: drops, bounces and rolls back over the grass
  function drop() {
    speed.height -= fall;
    place = {
      side: place.side + speed.side,
      height: place.height + speed.height,
      depth: place.depth + speed.depth,
    };
    if (place.height > 0) return;

    place.height = 0;
    const landing = -speed.height;
    if (landing > fall * 4) {
      if (landing > fall * 12) squash = 1;
      speed.height = landing * bounce;
    } else {
      speed.height = 0;
      speed.side *= rollSlowdown;
      speed.depth *= rollSlowdown;
    }
    // Skids first, then friction brings it up to a true roll
    spin += (speed.side / radius - spin) * (speed.height ? 0.5 : 0.08);
  }

  // One 60 Hz frame. True on the frame the ball hits the target
  function step() {
    squash = Math.max(0, squash - 1 / squashFrames);
    const isHit = !hasHit && fly();
    if (hasHit && !isHit) drop();
    angle += Math.max(-mostSpin, Math.min(mostSpin, spin));
    netSpeed -= netSpring * net + netDamping * netSpeed;
    net += netSpeed;
    sidesSpeed += sidesFollow * (net - sides) - sidesDamping * sidesSpeed;
    sides += sidesSpeed;
    return isHit;
  }

  // What gets drawn, as screen distances from where the ball started
  function pose() {
    const scale = sizeAt(place.depth);
    const ground = mix(horizon, 0, scale);
    return {
      x: place.side * scale,
      y: ground - place.height * scale,
      ground,
      scale,
      // How high it is, in balls
      height: place.height / size,
      angle,
      squash: Math.sin(squash * Math.PI) * 0.05,
      net,
      sides,
    };
  }

  const isStill = () =>
    hasHit &&
    place.height === 0 &&
    Math.hypot(speed.side / size, speed.height / size, speed.depth) < 0.0005 &&
    Math.abs(net) < 0.005 &&
    Math.abs(netSpeed) < 0.002 &&
    Math.abs(sides) < 0.005;

  return { step, pose, isStill };
}
