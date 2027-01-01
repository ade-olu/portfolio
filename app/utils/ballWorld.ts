import Matter from "matter-js";
import { goalShapes, type NetBulge } from "./goalShape";

const { Bodies, Body, Composite, Engine, Events, Sleeping } = Matter;

// Sizes in Figma pixels, speeds in pixels per 60 Hz frame
const gravity = 0.278;
const highestKick = 190;
const squashMs = 90;
const bounce = 0.6;
const bounceInNet = 0.2;
// Softer touches on the goal frame don't count as a hit
const softestHit = 1;
// Nor do the last tiny bounces before the ball rolls
const softestBounce = 1.2;
// How fast the ball lands after the highest kick
const hardestBounce = Math.sqrt(2 * gravity * highestKick);
// The net gives this much before it stops the ball, then springs back
const netGive = 9;
const netSpring = 0.05;
const netDamping = 0.06;

export interface Point {
  x: number;
  y: number;
}

export interface BallStage {
  width: number;
  height: number;
  // Radius of the ball
  radius: number;
  // Center of the ball on its kick-off spot
  kickOffX: number;
  phone: boolean;
}

const desktop = {
  zone: 72,
  popHeight: [96, 120],
  popDrift: 1.4,
  goal: goalShapes.desktop,
} as const;

const phone = {
  zone: 60,
  popHeight: [80, 100],
  popDrift: 0.8,
  goal: goalShapes.phone,
} as const;

// Full power suits the run-up: 9 over a phone's 224px, 16 over a desktop's 547px
const fullPower = (runUp: number) =>
  clamp(9 + (7 * (runUp - 224)) / (547 - 224), 6, 16);

// The footer ball, its floor, walls and goal frame
export function createBallWorld(stage: BallStage) {
  const { width, height, radius } = stage;
  const { zone, popHeight, popDrift, goal } = stage.phone ? phone : desktop;
  const goalX = width - goal.width;
  const barY = height - goal.height + 3;
  const power = fullPower(goalX + goal.post / 2 - stage.kickOffX);

  const engine = Engine.create({ enableSleeping: true });
  const solid = { isStatic: true, restitution: 0.6, friction: 0.02 };
  const frame = { ...solid, label: "frame" };
  const backTop = { x: goalX + goal.roof, y: barY };
  const backBottom = { x: goalX + goal.width - 3, y: height - 1 };
  const backSlope = {
    x: backBottom.x - backTop.x,
    y: backBottom.y - backTop.y,
  };

  const backLength = Math.hypot(backSlope.x, backSlope.y);
  const outward = { x: backSlope.y / backLength, y: -backSlope.x / backLength };
  const backMiddle = {
    x: (backTop.x + backBottom.x) / 2,
    y: (backTop.y + backBottom.y) / 2,
  };
  const back = Bodies.rectangle(
    backMiddle.x,
    backMiddle.y,
    backLength,
    goal.tube + 1,
    {
      ...frame,
      angle: Math.atan2(backSlope.y, backSlope.x),
      restitution: 0.2,
    },
  );

  const ball = Bodies.circle(stage.kickOffX, height - radius, radius, {
    restitution: bounce,
    friction: 0.03,
    frictionAir: 0.004,
    density: 0.002,
    sleepThreshold: 40,
  });

  Composite.add(engine.world, [
    // Floor, left wall, right wall, ceiling
    Bodies.rectangle(width / 2, height + 50, width + 400, 100, {
      ...solid,
      friction: 0.08,
    }),
    Bodies.rectangle(-50, height / 2, 100, height * 3, solid),
    Bodies.rectangle(width + 50, height / 2, 100, height * 3, solid),
    Bodies.rectangle(width / 2, -50, width + 400, 100, solid),
    // Crossbar, roof, and the slanted tube at the back
    Bodies.circle(goalX + goal.post / 2, barY, goal.tube + 2, frame),
    Bodies.rectangle(
      goalX + (goal.post / 2 + goal.roof) / 2,
      barY,
      goal.roof - goal.post / 2,
      goal.tube + 2,
      { ...frame, restitution: 0.4 },
    ),
    Bodies.circle(backTop.x, backTop.y, goal.tube + 1, frame),
    back,
    ball,
  ]);

  const onFloor = () => ball.position.y > height - radius - 1.5;

  // 1 right at contact, 0 when the ball is round again
  let squash = 0;
  let firstLanding = false;
  Events.on(engine, "collisionStart", () => {
    if (!firstLanding || ball.velocity.y < 2) return;
    if (ball.position.y < height - radius - 3) return;
    squash = 1;
    firstLanding = false;
  });

  let scored = false;

  // How hard the ball hit the goal frame in the latest step, 0 when it didn't
  let frameHit = 0;
  let framesSinceFrameHit = Infinity;
  // The same for the floor, walls and ceiling
  let bounceHit = 0;
  let framesSinceBounce = Infinity;
  Events.on(engine, "collisionStart", ({ pairs }) => {
    for (const { bodyA, bodyB, collision } of pairs) {
      const other = bodyA === ball ? bodyB : bodyA;
      // After a goal the back is a net, not a tube
      if (scored && other === back) continue;
      const { x, y } = collision.normal;
      const velocity = Body.getVelocity(ball);
      const speed = Math.abs(velocity.x * x + velocity.y * y);
      if (other.label === "frame") {
        if (speed < softestHit || framesSinceFrameHit < 8) continue;
        frameHit = clamp(speed / power, 0, 1);
        framesSinceFrameHit = 0;
      } else {
        if (speed < softestBounce || framesSinceBounce < 4) continue;
        bounceHit = clamp(speed / hardestBounce, 0, 1);
        framesSinceBounce = 0;
      }
    }
  });

  // Where the cursor holds the ball while dragging, and how fast it's moving it
  let held: Point | undefined;
  let heldSpeed = { x: 0, y: 0 };
  let net: NetBulge = { push: 0, at: 0.5 };
  let netSpeed = 0;
  let framesSinceHit = Infinity;

  // Past the front post, under the bar and in front of the back net
  function isInGoal() {
    const { x, y } = ball.position;
    const at = (y - barY) / backSlope.y;
    return (
      x > goalX + goal.post / 2 + radius / 4 &&
      y - radius * 0.6 > barY &&
      x < backTop.x + backSlope.x * at
    );
  }

  // From outside the back is a solid tube, from inside it's a net that gives
  function loosenNet(give: number) {
    Body.setPosition(back, {
      x: backMiddle.x + outward.x * give,
      y: backMiddle.y + outward.y * give,
    });
  }

  function catchBall() {
    const { position, velocity } = ball;
    // The mesh holds on to a ball that comes back off the net
    if (velocity.x < 0)
      Body.setVelocity(ball, { x: velocity.x * 0.92, y: velocity.y });
    const fromTop = { x: position.x - backTop.x, y: position.y - backTop.y };
    const gap = -(fromTop.x * outward.x + fromTop.y * outward.y) - radius;
    const speed = velocity.x * outward.x + velocity.y * outward.y;
    if (speed < 0.4 || gap > Math.max(2, speed)) return;
    if (framesSinceHit > 15) {
      const at =
        (fromTop.x * backSlope.x + fromTop.y * backSlope.y) / backLength ** 2;
      net.at = clamp(at, 0.15, 0.85);
      netSpeed += clamp(speed * 8, 10, 40) * Math.sqrt(netSpring);
      framesSinceHit = 0;
    }
    Body.setVelocity(ball, { x: velocity.x * 0.8, y: velocity.y * 0.9 });
  }

  function swingNet() {
    framesSinceHit++;
    netSpeed -= netSpring * net.push + netDamping * netSpeed;
    const push = net.push + netSpeed;
    const settled = Math.abs(push) < 0.05 && Math.abs(netSpeed) < 0.02;
    if (settled) netSpeed = 0;
    net = { push: settled ? 0 : push, at: net.at };
  }

  // Back on the kick-off spot
  function respawn() {
    scored = false;
    held = undefined;
    squash = 0;
    ball.restitution = bounce;
    loosenNet(0);
    Body.setPosition(ball, { x: stage.kickOffX, y: height - radius });
    Body.setVelocity(ball, { x: 0, y: 0 });
    Body.setAngularVelocity(ball, 0);
    Sleeping.set(ball, true);
  }

  // "pop" on the middle of the ball, "kick" around it, nothing farther out or after a goal
  function kickZone({ x, y }: Point) {
    if (scored) return;
    const dx = x - ball.position.x;
    const distance = Math.hypot(dx, y - ball.position.y);
    if (distance > radius + zone) return;
    return distance <= radius && Math.abs(dx) < radius * 0.35 ? "pop" : "kick";
  }

  function kickVelocity(point: Point) {
    if (kickZone(point) === "pop") {
      const [lowest, highest] = popHeight;
      return {
        x: randomBetween(0, popDrift),
        y: -Math.sqrt(2 * gravity * randomBetween(lowest, highest)),
      };
    }

    const dx = point.x - ball.position.x;
    const dy = point.y - ball.position.y;
    const middle = radius * 0.35;
    const reach = (Math.hypot(dx, dy) - middle) / (radius + zone - middle);
    const speed =
      power * (1 - 0.7 * clamp(reach, 0, 1)) * randomBetween(0.95, 1.05);
    // Low on the ball chips it, high drives it along the floor
    const degrees = 32 + 22 * clamp(dy / radius, -1, 1) + randomBetween(-3, 3);
    const angle = (degrees * Math.PI) / 180;
    return {
      x: (dx < 0 ? 1 : -1) * speed * Math.cos(angle),
      y: -Math.min(
        speed * Math.sin(angle),
        Math.sqrt(2 * gravity * highestKick),
      ),
    };
  }

  // False when the click is too far away to count
  function kick(point: Point) {
    if (!kickZone(point)) return false;
    const velocity = kickVelocity(point);
    if (onFloor()) squash = 1;
    firstLanding = true;
    Sleeping.set(ball, false);
    Body.setVelocity(ball, velocity);
    Body.setAngularVelocity(ball, (velocity.x / radius) * 0.25);
    return true;
  }

  // Starts or moves a drag, only as far as the front post: goals have to be thrown
  function hold({ x, y }: Point) {
    if (!held) heldSpeed = { x: 0, y: 0 };
    held = {
      x: clamp(x, radius, goalX - radius - goal.tube),
      y: clamp(y, radius, height - radius),
    };
    Sleeping.set(ball, false);
  }

  function followHand({ x, y }: Point) {
    const { position } = ball;
    const move = { x: (x - position.x) / 2, y: (y - position.y) / 2 };
    heldSpeed = {
      x: (heldSpeed.x + move.x) / 2,
      y: (heldSpeed.y + move.y) / 2,
    };
    Body.setPosition(ball, { x: position.x + move.x, y: position.y + move.y });
    Body.setVelocity(ball, { x: 0, y: 0 });
    Body.setAngularVelocity(ball, 0);
  }

  // Lets go with the speed of the hand. False when the ball wasn't held
  function release() {
    if (!held) return false;
    held = undefined;
    const speed = Math.hypot(heldSpeed.x, heldSpeed.y);
    const slowDown = Math.min(1, (power * 1.15) / Math.max(speed, 1));
    const velocity = { x: heldSpeed.x * slowDown, y: heldSpeed.y * slowDown };
    firstLanding = true;
    Body.setVelocity(ball, velocity);
    Body.setAngularVelocity(ball, (velocity.x / radius) * 0.25);
    return true;
  }

  function rollOnFloor() {
    const { x, y } = ball.velocity;
    // Grass slows the roll until it stops
    if (Math.abs(y) < 0.6)
      Body.setVelocity(ball, { x: Math.abs(x) < 0.05 ? 0 : x * 0.975, y });
    // Skids first, then friction brings it up to a true roll
    const skid = ball.velocity.x / radius - ball.angularVelocity;
    Body.setAngularVelocity(ball, ball.angularVelocity + skid * 0.08);
  }

  // One 60 Hz frame, in three smaller steps so fast shots can't pass the posts.
  // True on the frame the ball goes in
  function step() {
    frameHit = 0;
    framesSinceFrameHit++;
    bounceHit = 0;
    framesSinceBounce++;
    if (held) followHand(held);
    else {
      for (let i = 0; i < 3; i++) Engine.update(engine, frameMs / 3);
      if (onFloor()) rollOnFloor();
      // Faster spins would make the patches flicker
      Body.setAngularVelocity(ball, clamp(ball.angularVelocity, -0.3, 0.3));
    }
    squash = Math.max(0, squash - frameMs / squashMs);
    const isGoal = !scored && !held && isInGoal();
    if (isGoal) {
      scored = true;
      ball.restitution = bounceInNet;
      loosenNet(netGive);
    }
    if (scored) catchBall();
    swingNet();
    return isGoal;
  }

  // What gets drawn; the squash is 5% at its flattest
  const pose = () => ({
    x: ball.position.x,
    y: ball.position.y,
    angle: ball.angle,
    squash: Math.sin(squash * Math.PI) * 0.05,
    netPush: net.push,
  });

  return {
    ball,
    pose,
    kick,
    kickZone,
    isOnBall: ({ x, y }: Point) =>
      Math.hypot(x - ball.position.x, y - ball.position.y) <= radius,
    hold,
    release,
    step,
    respawn,
    // How fast the ball is moving compared to a full-power kick, from 0 to 1
    strength: () => clamp(ball.speed / power, 0, 1),
    frameHit: () => frameHit,
    bounceHit: () => bounceHit,
    netHitAt: () => net.at,
    isOffSpot: () => !scored && Math.abs(ball.position.x - stage.kickOffX) > 1,
    isStill: () => !held && ball.isSleeping && squash === 0 && net.push === 0,
  };
}
